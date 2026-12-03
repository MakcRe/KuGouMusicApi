/**
 * 概念新歌速递（index_v3 推荐流）
 *
 * 对应概念版 App「概念新歌速递」页面（YoungNewSongFragment → NewSongTabFragment）：
 *   POST https://gateway.kugou.com/newsong/api/v1/recommend/index_v3
 *
 * 注意：
 * - 无 page/pagesize，每批 50 条；每次请求返回一批新的推荐结果
 * - 续拉靠 since_id 锚点、session 回传与客户端去重
 * - 请求体为去重历史 JSON 数组；无历史时为空串
 * - 签名使用概念版 appkey（signatureConceptAndroidParams）
 *
 * 续拉与去重（实测）：
 * - `since_id` 既可传上一批第一首 `songid`（客户端做法），也可直接传上一批响应的
 *   `data.session`（纯数字时间戳）；两种取值服务端均接受；
 * - 以 `since_id=<session>` 连续续拉 3 批，每批 50 条且两两交集为 0，无重复；
 * - `history` 去重历史确实生效：传入 `[{t:'p',h:[...],i:[<要排除的 songid>]}]`
 *   后，被指定的歌曲不再出现在结果中；
 * - 顶层字段固定 `data/errcode/status/error`，`data` 固定 `timestamp/info/session/retry`。
 *
 * @param {Object} params
 * @param {number} [params.refresh_type] - 0=自动刷新，1=手动/常规刷新，默认 1
 * @param {number|string} [params.since_id] - 续拉锚点：上一批第一首 songid 或上一批 data.session，默认 0
 * @param {string} [params.session] - 上一批响应里的 data.session
 * @param {number} [params.user_type] - 冷启动标记，默认 0
 * @param {number} [params.has_cache] - 客户端是否有本地缓存（0/1），默认 0
 * @param {number} [params.need_subscribed] - 首屏/自动刷新为 1，续拉为 0，默认 1
 * @param {string|number} [params.language_ids] - 语言/品类筛选
 * @param {string|number} [params.tag_ids] - 风格标签筛选（本页客户端不传）
 * @param {string|number} [params.area_code] - 地区码，默认 '1'
 * @param {Array|string} [params.history] - 去重历史数组或 JSON 字符串
 * @param {string} [params.dfid] - 设备指纹，默认取 cookie.dfid
 * @param {string} [params.mid] - 设备 mid，默认取 cookie.KUGOU_API_MID / cookie.mid
 * @param {number|string} [params.userid] - 用户 ID，默认取 cookie.userid
 * @param {string} [params.token] - 登录令牌，默认取 cookie.token
 * @param {string|number} [params.device_id] - 设备 ID（可选）
 * @param {string} [params.qimei36] - QIMEI36（可选）
 * @param {Object} [params.cookie] - 登录态
 */
const { discoveryCards, signatureConceptAndroidParams } = require('../util');
const { CONCEPT_APPID, CONCEPT_CLIENTVER } = discoveryCards;

const toInt = (value, fallback) => {
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
};

module.exports = (params, useAxios) => {
  const cookie = params?.cookie || {};
  const clienttime = Math.floor(Date.now() / 1000);
  const rawHistory = params?.history;
  const body = rawHistory === undefined || rawHistory === null ? '' : typeof rawHistory === 'string' ? rawHistory : JSON.stringify(rawHistory);

  const query = {
    dfid: `${params?.dfid || cookie.dfid || '-'}`,
    mid: `${params?.mid || cookie.KUGOU_API_MID || cookie.mid || '-'}`,
    uuid: '-',
    appid: CONCEPT_APPID,
    clientver: CONCEPT_CLIENTVER,
    clienttime,
    plat: '1070',
    version: CONCEPT_CLIENTVER,
    from: 'all_tab',
    apiver: 3,
    refresh_type: toInt(params?.refresh_type, 1),
    since_id: toInt(params?.since_id, 0),
    user_type: toInt(params?.user_type, 0),
    has_cache: toInt(params?.has_cache, 0),
    need_subscribed: toInt(params?.need_subscribed, 1),
    encoding: 1,
    area_code: `${params?.area_code || '1'}`,
  };

  const token = `${params?.token ?? cookie.token ?? ''}`;
  if (token) query.token = token;

  const userid = `${params?.userid ?? cookie.userid ?? ''}`;
  if (userid && userid !== '0') query.userid = userid;

  if (params?.session) query.session = `${params.session}`;
  if (params?.language_ids !== undefined && params?.language_ids !== null && params?.language_ids !== '') {
    query.language_ids = `${params.language_ids}`;
  }
  if (params?.tag_ids !== undefined && params?.tag_ids !== null && params?.tag_ids !== '') {
    query.tag_ids = `${params.tag_ids}`;
  }
  if (params?.device_id !== undefined && params?.device_id !== null && params?.device_id !== '') {
    query.device_id = `${params.device_id}`;
  }
  if (params?.qimei36) query.qimei36 = `${params.qimei36}`;

  query.signature = signatureConceptAndroidParams(query, body);

  return useAxios({
    url: '/newsong/api/v1/recommend/index_v3',
    method: 'POST',
    params: query,
    data: body,
    clearDefaultParams: true,
    cookie,
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
