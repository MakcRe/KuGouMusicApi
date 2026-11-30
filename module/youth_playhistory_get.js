/**
 * 概念版「听歌历史云同步」拉取（HistoryFetchProtocol）
 *
 * GET https://gateway.kugou.com/playhistory/youth/v1/get_songs
 * 与旧版 /user/history（playhistory/v1/get_songs）走不同网关与不同协议，
 * 本接口复现概念版 App 的云端听歌历史拉取链路。
 *
 * 协议要点（抓包还原，已比对真实签名）：
 * - query 固定概念版身份：appid=3116 / clientver=11621 / type=1，uuid=-，
 *   userid/token/bp/mid/dfid 透传；signature = 概念版盐 MD5(盐 + 排序后 k=v 参数串
 *   + 空 body + 盐)，即 signatureConceptAndroidParams(query, '')
 * - bp 为上次同步断点（形如 ot:ot2:mxid）；不传则从最新记录开始拉取
 * - 响应 data 含 bp（下次同步断点）、has_more、songs[]
 *
 * @param {string} [params.bp] - 上次同步断点，首次可留空
 * @param {number} [params.type] - 设备类型：1=概念版手机端（默认）
 * @param {string} [params.userid] - 用户 ID（默认取 cookie.userid）
 * @param {string} [params.token] - 登录令牌（默认取 cookie.token）
 * @param {string} [params.mid] - 设备 mid（默认取 cookie.KUGOU_API_MID / cookie.mid）
 * @param {string} [params.dfid] - 设备指纹（默认取 cookie.dfid）
 * @param {Object} params.cookie - 登录态（token/userid）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { discoveryCards, signatureConceptAndroidParams } = require('../util');
const { CONCEPT_APPID, CONCEPT_CLIENTVER } = discoveryCards;

const UA = `Android16-1070-${CONCEPT_CLIENTVER}-130-0-HistoryFetchProtocol`;

const integer = (value) => /^(0|[1-9]\d*)$/.test(String(value)) && Number.isSafeInteger(Number(value));

const fail = (message) => Promise.reject({
  status: 502,
  body: { status: 0, error_code: 1, error: message },
});

module.exports = (params = {}, useAxios) => (async () => {
  const cookie = params.cookie || {};
  const userid = `${params.userid || cookie.userid || ''}`;
  const token = `${params.token || cookie.token || ''}`;
  if (!userid || !token) return fail('缺少 userid / token：概念版听歌历史拉取需要登录态。');
  if (!integer(userid) || Number(userid) <= 0) return fail('userid 必须是正整数。');

  const type = params.type ?? 1;
  if (!integer(type)) return fail('type 必须是非负整数。');

  const query = {
    dfid: `${params.dfid || cookie.dfid || '-'}`,
    appid: CONCEPT_APPID,
    mid: `${params.mid || cookie.KUGOU_API_MID || cookie.mid || '-'}`,
    clientver: CONCEPT_CLIENTVER,
    type: Number(type),
    clienttime: Math.floor(Date.now() / 1000),
    userid: Number(userid),
    uuid: '-',
  };
  if (params.bp != null && params.bp !== '') query.bp = `${params.bp}`;
  query.token = token;
  query.signature = signatureConceptAndroidParams(query, '');

  return useAxios({
    baseURL: 'https://gateway.kugou.com',
    url: '/playhistory/youth/v1/get_songs',
    method: 'GET',
    params: query,
    clearDefaultParams: true,
    cookie,
    headers: { 'User-Agent': UA },
  });
})();
