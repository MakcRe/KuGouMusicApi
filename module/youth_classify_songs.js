/**
 * 概念版「我的收藏 → 智能分类」分类歌曲（IntelligentFilterDataModel.b）
 *
 * POST https://gateway.kugou.com/recentcollect/classification_youth/v1/get_songs
 * 返回某张分类卡片的歌曲 id 列表（分页），对应点击智能分类卡片进入的歌曲列表页。
 *
 * 协议要点（抓包还原，签名已比对真实请求）：
 * - query / 签名与 /youth/classify/version 相同（6 个公共参数，body 原文参与签名）
 * - 请求头: UA Android16-1070-11621-130-0-get_songs、KG-THash=4d254e0，其余与分类定义相同
 * - body: { userId, token, cid, name, offset, pagesize }（注意这里是首字母大写的 userId）
 *   cid / name 取分类定义里的 cid / name；歌手卡片为 cid=14 + 歌手名
 * - 分页：首页 offset=0，之后把上一页返回的 data.offset 作为下一页的 offset，
 *   data.has_more 为 1 时继续；客户端每页 100 条，单张卡片最多 199 页
 * - 任一页 status != 1 或 data.downgrade != 0 时，客户端按整张卡片加载失败处理
 * - 响应只有 mixsongid / scid，不含歌名、歌手、封面；歌曲详情可用 /youth/audio/extend 补全
 *   （客户端是从本地「我的收藏」库按 mixsongid 解析歌曲详情的）
 * - 客户端按卡片的 list_ver 缓存歌曲 id 列表，版本一致时不重复请求本接口
 * - 客户端只对服务端计算的卡片调用本接口；本地计算的卡片
 *   （util.fav_classify.isLocalCard 为 true）不调用，服务端是否支持未实测
 * - data.name2 为副标题（抓包中歌手卡片与 name 不同，如「近一个月爱听-<歌手名>」）
 *
 * @param {number|string} params.cid - 卡片类型（分类定义里的 cid）
 * @param {string} params.name - 卡片名称（分类定义里的 name）
 * @param {number|string} [params.offset] - 偏移，默认 0
 * @param {number|string} [params.pagesize] - 每页条数，默认 100（与客户端一致）
 * @param {boolean|string} [params.all] - 是否按客户端行为拉取全部分页（循环到 has_more=0），默认 false；
 *   开启后响应的 data.songs 为合并后的完整列表，并追加 data.pages（实际页数）；
 *   任一页失败则整体失败，错误体的 data 带已获取的 songs / pages
 * @param {string} [params.userid] - 用户 ID（默认取 cookie.userid）
 * @param {string} [params.token] - 登录令牌（默认取 cookie.token）
 * @param {string} [params.mid] - 设备 mid（默认取 cookie.KUGOU_API_MID / cookie.mid）
 * @param {string} [params.dfid] - 设备指纹（默认取 cookie.dfid）
 * @param {Object} params.cookie - 登录态（token/userid）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { favClassify, signatureConceptAndroidParams } = require('../util');
const {
  GATEWAY_HOST,
  CLIENT_PAGE_SIZE,
  CLIENT_MAX_PAGES,
  resolveIdentity,
  gatewayQuery,
  gatewayHeaders,
  isPositiveInteger,
  isNonNegativeInteger,
  rejectWith,
} = favClassify;

const SONGS_URL = '/recentcollect/classification_youth/v1/get_songs';

/**
 * 构造 get_songs 单页请求配置
 * @param {Object} params - 请求参数（cid / name / pagesize 已归一化）
 * @param {Object} [identity] - resolveIdentity 的返回值
 * @param {number} [offset] - 本页偏移，默认取 params.offset 或 0
 * @returns {Object} useAxios 配置
 */
function buildRequestOptions(params = {}, identity = resolveIdentity(params), offset = params.offset ?? 0) {
  const clienttime = Math.floor(Date.now() / 1000);
  // key 顺序与客户端 JSONObject.put 一致：userId → token → cid → name → offset → pagesize
  const data = {
    userId: Number(identity.userid),
    token: identity.token,
    cid: Number(params.cid),
    name: `${params.name}`,
    offset: Number(offset),
    pagesize: Number(params.pagesize ?? CLIENT_PAGE_SIZE),
  };
  const query = gatewayQuery(identity, clienttime);
  query.signature = signatureConceptAndroidParams(query, JSON.stringify(data));
  return {
    baseURL: GATEWAY_HOST,
    url: SONGS_URL,
    method: 'POST',
    data,
    params: query,
    clearDefaultParams: true, // query / 签名已自行构造，避免注入默认参数破坏签名
    cookie: identity.cookie,
    // 只发送客户端实际携带的协议请求头：默认头里的 kg-thash 会覆盖上面的 KG-THash，
    // 且会多带 kg-rf / mid 等客户端没有的头
    clearDefaultHeaders: true,
    headers: gatewayHeaders(identity, 'get_songs', '4d254e0'),
  };
}

/**
 * 取上游错误里可读的说明文字
 * @param {*} error - useAxios reject 出来的值
 * @returns {string}
 */
const errorText = (error) => {
  const detail = error?.body && (error.body.errmsg || error.body.error || error.body.msg);
  if (typeof detail === 'string' && detail !== '') {
    return detail;
  }
  if (detail && typeof detail.message === 'string') {
    return detail.message;
  }
  return typeof error === 'string' ? error : error?.message || '上游请求失败';
};

/**
 * 自动翻页失败：与客户端一致按整张卡片失败处理，并带回已获取的页数据便于排查
 * @param {number} pages - 已成功的页数
 * @param {Array} songs - 已获取的歌曲
 * @param {string} message - 错误说明
 * @param {*} [error] - 上游错误（有则沿用其错误码）
 * @returns {Object}
 */
const pageFailure = (pages, songs, message, error) => ({
  status: 502,
  body: {
    status: 0,
    error_code: Number(error?.body?.error_code ?? error?.body?.errcode) || 1,
    error: message,
    data: { songs, pages },
  },
});

/**
 * 按客户端行为拉取全部分页并合并
 * @param {Object} params - 已校验的请求参数
 * @param {Object} identity - resolveIdentity 的返回值
 * @param {Function} useAxios - 请求工厂
 * @returns {Promise<{status: number, body: Object}>}
 */
async function fetchAllPages(params, identity, useAxios) {
  const songs = [];
  let pages = 0;
  let offset = Number(params.offset ?? 0);
  let last;
  while (pages < CLIENT_MAX_PAGES) {
    let response;
    try {
      response = await useAxios(buildRequestOptions(params, identity, offset));
    } catch (error) {
      throw pageFailure(pages, songs, `第 ${pages + 1} 页请求失败（${errorText(error)}），整张卡片加载失败。`, error);
    }
    const body = response?.body || {};
    const data = body.data;
    if (body.status !== 1 || !data || Number(data.downgrade || 0) !== 0) {
      // 与客户端一致：任一页异常即整张卡片失败
      throw pageFailure(
        pages,
        songs,
        `第 ${pages + 1} 页返回异常（status=${body.status}，errcode=${body.errcode ?? body.error_code}），整张卡片加载失败。`
      );
    }
    pages += 1;
    if (Array.isArray(data.songs)) {
      songs.push(...data.songs);
    }
    last = response;
    if (Number(data.has_more) !== 1) {
      break;
    }
    // 还有下一页时 offset 必须是更大的非负整数，否则无法翻页（客户端此时会原地重复请求到页数上限）
    const next = Number(data.offset);
    if (!isNonNegativeInteger(next) || next <= offset) {
      throw pageFailure(pages, songs, `第 ${pages} 页 has_more=1 但 data.offset=${JSON.stringify(data.offset)}，无法翻页，整张卡片加载失败。`);
    }
    offset = next;
  }
  return { ...last, body: { ...last.body, data: { ...last.body.data, songs, pages } } };
}

/**
 * 概念版智能分类歌曲
 */
module.exports = async (params = {}, useAxios) => {
  const identity = resolveIdentity(params);
  if (!identity.userid || !identity.token) {
    return rejectWith('缺少 userid / token：概念版智能分类需要登录态。');
  }
  if (!isPositiveInteger(identity.userid)) {
    return rejectWith('userid 必须是正整数。');
  }
  if (!isPositiveInteger(params.cid)) {
    return rejectWith('cid 必须是正整数（取分类定义里的 cid）。');
  }
  if (params.name == null || `${params.name}` === '') {
    return rejectWith('缺少 name（取分类定义里的卡片名称）。');
  }
  const offset = params.offset ?? 0;
  const pagesize = params.pagesize ?? CLIENT_PAGE_SIZE;
  if (!isNonNegativeInteger(offset)) {
    return rejectWith('offset 必须是非负整数。');
  }
  if (!isPositiveInteger(pagesize)) {
    return rejectWith('pagesize 必须是正整数。');
  }
  const normalized = { ...params, cid: Number(params.cid), name: `${params.name}`, offset: Number(offset), pagesize: Number(pagesize) };
  const all = params.all === true || params.all === 1 || params.all === '1' || params.all === 'true';
  return all ? fetchAllPages(normalized, identity, useAxios) : useAxios(buildRequestOptions(normalized, identity));
};
module.exports.buildRequestOptions = buildRequestOptions;
