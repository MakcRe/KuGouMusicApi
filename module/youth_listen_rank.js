/**
 * 概念版「我的 → 听歌排行」（RecentPlayRankProtocol）
 *
 * 对应概念版 App 听歌排行页的数据源（客户端使用 v3 协议，与旧 /user/listen 的 v2 不同）：
 *   POST listenservice.kugou.com/v3/get_list
 *   POST listenservice.kugou.com/v3/get_listen_total
 *
 * 协议要点（抓包还原，已本地构造验证）：
 * - query 固定概念版身份：appid=3116 / clientver=11621 / plat=1070，uuid=-，不带 token/userid
 * - query signature = 概念版盐 MD5(盐 + 排序后 k=v 参数串 + JSON.stringify(body) + 盐)，
 *   使用 signatureConceptAndroidParams（与 platform 环境变量无关）
 * - body: { userid, t_userid, p, area_code:"1", list_type, cover:2, concept:"1" }
 * - p = cryptoRSAEncrypt({ clienttime, token }, publicLiteRasKey).toUpperCase()
 *   （概念版 RSA 公钥；clienttime 与 query 同源，秒级）
 * - list_type: 0=最近一周榜，1=累计总榜；两者响应中都带 total_week / total_history
 * - 鉴权完全依赖 body.p；Query / Header 不需要 token/userid/Cookie
 *
 * 抓包特征：页面加载会并发请求 list_type=0 与 1，另发一次 get_listen_total 取听歌总数与三张封面。
 *
 * @param {number} [params.type] - 榜单类型：0=最近一周榜（默认），1=累计总榜
 * @param {string} [params.userid] - 用户 ID（默认取 cookie.userid）
 * @param {string} [params.token] - 登录令牌（默认取 cookie.token）
 * @param {string} [params.mid] - 设备 mid（默认取 cookie.KUGOU_API_MID / cookie.mid，可不传）
 * @param {string} [params.dfid] - 设备指纹（默认取 cookie.dfid，可不传）
 * @param {Object} params.cookie - 登录态（token/userid）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { discoveryCards, signatureConceptAndroidParams, cryptoRSAEncrypt, publicLiteRasKey } = require('../util');
const { CONCEPT_APPID, CONCEPT_CLIENTVER } = discoveryCards;

const UA = `Android16-1070-${CONCEPT_CLIENTVER}-130-0-RecentPlayRankProtocol`;

/**
 * 构造 listen 服务请求配置（列表与总数接口共用）
 * @param {Object} params - 请求参数（含 cookie）
 * @param {string} url - 上游路径
 * @param {number} listType - 榜单类型 0/1（总数接口固定为 1）
 * @returns {Object|null} useAxios 配置；缺少登录态时返回 null
 */
function buildRequestOptions(params, url, listType) {
  const cookie = params?.cookie || {};
  const userid = `${params?.userid || cookie?.userid || ''}`;
  const token = `${params?.token || cookie?.token || ''}`;
  if (!userid || !token) {
    return null;
  }

  const clienttime = Math.floor(Date.now() / 1000);
  const query = {
    dfid: `${params?.dfid || cookie?.dfid || '-'}`,
    appid: CONCEPT_APPID,
    mid: `${params?.mid || cookie?.KUGOU_API_MID || cookie?.mid || '-'}`,
    clientver: CONCEPT_CLIENTVER,
    plat: 1070,
    clienttime,
    uuid: '-',
  };
  const data = {
    userid: Number(userid),
    t_userid: Number(userid),
    p: cryptoRSAEncrypt({ clienttime, token }, publicLiteRasKey).toUpperCase(),
    area_code: '1',
    list_type: listType,
    cover: 2,
    concept: '1',
  };
  query.signature = signatureConceptAndroidParams(query, JSON.stringify(data));
  return {
    baseURL: 'https://listenservice.kugou.com',
    url,
    method: 'POST',
    data,
    params: query,
    clearDefaultParams: true,
    cookie,
    headers: {
      'User-Agent': UA,
      'Content-Type': 'application/json; charset=utf-8',
      'KG-RC': '1',
      'KG-Rec': '1',
      'KG-FAKE': `${data.userid}`,
    },
  };
}

/**
 * 概念版听歌排行列表
 */
function youthListenRank(params, useAxios) {
  const options = buildRequestOptions(params, '/v3/get_list', Number(params?.type ?? 0));
  if (!options) {
    return Promise.reject({
      status: 502,
      body: { status: 0, error_code: 1, error: '缺少 userid / token：概念版听歌排行需要登录态。' },
    });
  }
  return useAxios(options);
}

module.exports = youthListenRank;
module.exports.buildRequestOptions = buildRequestOptions;
