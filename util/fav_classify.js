/**
 * @fileoverview 酷狗概念版「我的收藏 → 智能分类」协议工具
 *
 * 参考来源：酷狗概念版 Android 5.3.21（com.kugou.android.lite，versionCode 11621）
 *   - com.kugou.android.mymusic.intelligentfilter.protocol.IntelligentFilterDataModel
 *       分类定义 get_version / 分类歌曲 get_songs / 卡片封面 album_audio/cover
 *   - ...intelligentfilter.util.IntelligentFilterInitDataHelper 与 util.a
 *       卡片的本地计算规则与 cid 分类（本地可算 / 服务端独有）
 *   - com.kugou.android.mymusic.localmusic.protocol.MultiTrackHashCompletionProtocol
 *       歌曲扩展信息 client_bg（语种、发行日期、曲风位图、IP 位图、歌手）
 * 并经真机抓包比对：请求结构、签名、调用顺序逐项一致。
 *
 * 签名统一使用概念版固定盐 signatureConceptAndroidParams(query, body)：
 *   - gateway POST（分类定义 / 分类歌曲）：query 只有 6 个公共参数（appid / clientver /
 *     clienttime / dfid / mid / uuid），登录态放 JSON body，
 *     signature = MD5(盐 + 按 key 升序的 k=v 串 + body 原文 + 盐)
 *   - CDN GET（卡片封面 / 歌曲扩展信息）：业务参数全部在 query、body 为空串；
 *     clienttime / mid / uuid / dfid 不进 query，而是作为同名请求头发送
 *
 * 客户端常量：
 *   - 分类歌曲每页 100 条，单张卡片最多循环 199 页
 *   - 扩展信息每批最多 50 个 id
 *   - cid 分两类：list_ver 与 count 恒为 0 的卡片由客户端本地算歌曲（LOCAL_CIDS），
 *     其余由服务端算、歌曲走 get_songs
 *
 * @module util/fav_classify
 * @requires ./helper - 概念版固定盐签名
 * @requires ./discovery_cards - 概念版固定身份（appid / clientver）
 */

const { signatureConceptAndroidParams } = require('./helper');
const { CONCEPT_APPID, CONCEPT_CLIENTVER } = require('./discovery_cards');

const GATEWAY_HOST = 'https://gateway.kugou.com';
const COVER_HOST = 'https://expendablekmrcdn.kugou.com';
const EXTEND_HOST = 'https://openapicdn.kugou.com';

/** 分类歌曲：客户端每页条数 */
const CLIENT_PAGE_SIZE = 100;

/** 分类歌曲：客户端单张卡片的翻页上限（循环条件为页码 < 200，首页计入） */
const CLIENT_MAX_PAGES = 199;

/** 歌曲扩展信息：客户端每批 id 数 */
const CLIENT_BATCH_SIZE = 50;

/** 歌曲扩展信息：智能分类链路的字段集 / source / 链路标识（KG-TID 请求头） */
const CLASSIFY_FIELDS = 'base,tagmap,extra,ipmap,authors.base';
const CLASSIFY_SOURCE = 6;
const CLASSIFY_TID = '700';

/**
 * 客户端本地计算歌曲的卡片 cid（util.a 中数组 a 与 b 的并集）。
 * 这些卡片由服务端下发定义（名称 + 成卡门槛），歌曲列表在客户端按扩展信息算出，
 * 不走 get_songs；cid 不在此集合内的卡片由服务端算，歌曲走 get_songs。
 * 抓包佐证：这些 cid 在 get_version 响应里的 list_ver 与 count 恒为 0。
 *
 * 各类型的本地判定依据：
 *   13 喜欢{n}周年（收藏时间）    15 歌手（按歌手聚合）    16 无本地规则
 *   17 发行年份早于 2000          21~25 语种（base.language 字符串相等）
 *   19/20/26/28~32 曲风位图（tagmap.genre0）    27/33 IP 位图（ipmap.attr0）
 *
 * @type {number[]}
 */
const LOCAL_CIDS = [13, 15, 16, 17, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33];

/**
 * 卡片是否由客户端本地计算歌曲
 * @param {number|string} cid - 卡片类型
 * @returns {boolean}
 */
const isLocalCard = (cid) => LOCAL_CIDS.includes(Number(cid));

/**
 * 客户端 User-Agent（与抓包一致：系统版本-平台-版本号-渠道-0-协议 tag）
 * @param {string} tag - 协议 tag（Retrofit 的 tag，同时出现在 UA 末尾）
 * @returns {string}
 */
const clientUa = (tag) => `Android16-1070-${CONCEPT_CLIENTVER}-130-0-${tag}`;

/**
 * 归一化登录态与设备标识（优先取显式参数，其次取 cookie）
 * @param {Object} [params] - 请求参数（含 cookie）
 * @returns {{cookie: Object, userid: string, token: string, mid: string, dfid: string}}
 */
const resolveIdentity = (params = {}) => {
  const cookie = params.cookie || {};
  return {
    cookie,
    userid: `${params.userid || cookie.userid || ''}`,
    token: `${params.token || cookie.token || ''}`,
    mid: `${params.mid || cookie.KUGOU_API_MID || cookie.mid || '-'}`,
    dfid: `${params.dfid || cookie.dfid || '-'}`,
  };
};

/**
 * gateway POST 的公共 query（未签名；与客户端 ParamGenerator.n 写入的 6 个参数一致）
 * @param {Object} identity - resolveIdentity 的返回值
 * @param {number} clienttime - 秒级时间戳
 * @returns {Object}
 */
const gatewayQuery = (identity, clienttime) => ({
  dfid: identity.dfid,
  appid: CONCEPT_APPID,
  mid: identity.mid,
  clientver: CONCEPT_CLIENTVER,
  clienttime,
  uuid: '-',
});

/**
 * gateway POST 请求头（KG-FAKE 为 userid，未登录时不带）。
 * 需配合 clearDefaultHeaders 使用：默认头里的 kg-thash 会按不区分大小写覆盖这里的 KG-THash。
 * 客户端还会带 KG-RF（随请求变化的设备校验值），本实现不发送。
 * @param {Object} identity - resolveIdentity 的返回值
 * @param {string} tag - 协议 tag
 * @param {string} thash - KG-THash（各接口的抓包值）
 * @returns {Object}
 */
const gatewayHeaders = (identity, tag, thash) => ({
  'User-Agent': clientUa(tag),
  'Content-Type': 'application/json;charset=utf-8',
  'KG-THash': thash,
  'KG-Rec': '1',
  'KG-RC': '1',
  ...(identity.userid ? { 'KG-FAKE': identity.userid } : {}),
  'KG-RFB': '0',
});

/**
 * CDN GET 请求头：clienttime / mid / uuid / dfid 作为请求头发送（客户端以 HeaderMap 传入）。
 * 需配合 clearDefaultHeaders 使用，否则 clienttime 等会被默认头覆盖。
 * @param {Object} identity - resolveIdentity 的返回值
 * @param {number} clienttime - 秒级时间戳
 * @param {string} tag - 协议 tag
 * @param {string} thash - KG-THash（各接口的抓包值）
 * @param {Object} [extra] - 追加的请求头（如扩展信息的 KG-TID）
 * @returns {Object}
 */
const cdnHeaders = (identity, clienttime, tag, thash, extra = {}) => ({
  'User-Agent': clientUa(tag),
  dfid: identity.dfid,
  mid: identity.mid,
  clienttime: String(clienttime),
  uuid: '-',
  'KG-THash': thash,
  'KG-Rec': '1',
  'KG-RC': '1',
  ...(identity.userid ? { 'KG-FAKE': identity.userid } : {}),
  'KG-RFB': '0',
  ...extra,
});

/**
 * JSON 串 → 客户端风格的 URL 编码（MultiTrackHashCompletionProtocol 的 u4.a）。
 * 抓包可见：空格 → %20、' → %27、( → %28（比 encodeURIComponent 更严格），十六进制大写。
 * 本项目只用它编码 id 列表的 JSON（仅含 [ { " : , } ] 与数字），其余字符无抓包佐证。
 * @param {string} text - 待编码文本
 * @returns {string}
 */
const clientUrlEncode = (text) => encodeURIComponent(text).replace(/[!'()*]/g, (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`);

/**
 * 是否为正整数
 * @param {*} value
 * @returns {boolean}
 */
const isPositiveInteger = (value) => /^(0|[1-9]\d*)$/.test(String(value)) && Number.isSafeInteger(Number(value)) && Number(value) > 0;

/**
 * 是否为非负整数
 * @param {*} value
 * @returns {boolean}
 */
const isNonNegativeInteger = (value) => /^(0|[1-9]\d*)$/.test(String(value)) && Number.isSafeInteger(Number(value));

/**
 * 参数校验失败 / 缺少登录态时的统一 reject（与项目其他模块的失败形态一致）
 * @param {string} message - 错误说明
 * @returns {Promise<never>}
 */
const rejectWith = (message) => Promise.reject({ status: 502, body: { status: 0, error_code: 1, error: message } });

/**
 * 数组按固定长度分批
 * @param {Array} list
 * @param {number} size
 * @returns {Array<Array>}
 */
const chunk = (list, size) => {
  const result = [];
  for (let i = 0; i < list.length; i += size) {
    result.push(list.slice(i, i + size));
  }
  return result;
};

module.exports = {
  GATEWAY_HOST,
  COVER_HOST,
  EXTEND_HOST,
  CONCEPT_APPID,
  CONCEPT_CLIENTVER,
  CLIENT_PAGE_SIZE,
  CLIENT_MAX_PAGES,
  CLIENT_BATCH_SIZE,
  CLASSIFY_FIELDS,
  CLASSIFY_SOURCE,
  CLASSIFY_TID,
  LOCAL_CIDS,
  isLocalCard,
  clientUa,
  resolveIdentity,
  gatewayQuery,
  gatewayHeaders,
  cdnHeaders,
  clientUrlEncode,
  isPositiveInteger,
  isNonNegativeInteger,
  rejectWith,
  chunk,
};
