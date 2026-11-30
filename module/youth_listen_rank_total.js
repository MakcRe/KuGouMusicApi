/**
 * 概念版「我的 → 听歌排行」听歌总数与顶部封面（RecentPlayRankProtocol）
 *
 * POST listenservice.kugou.com/v3/get_listen_total
 * 与 youth_listen_rank.js 共用同一套概念版协议（appid=3116 / clientver=11621 /
 * plat=1070 / signatureConceptAndroidParams 签名 / p 使用概念版 RSA 公钥加密），
 * 仅上游路径不同。响应：
 *   {"data":{"listen_total":<总听歌次数>,"cover":"url1,url2,url3"},"status":1,"error_code":0}
 *
 * @param {string} [params.userid] - 用户 ID（默认取 cookie.userid）
 * @param {string} [params.token] - 登录令牌（默认取 cookie.token）
 * @param {string} [params.mid] - 设备 mid（默认取 cookie.KUGOU_API_MID / cookie.mid）
 * @param {string} [params.dfid] - 设备指纹（默认取 cookie.dfid）
 * @param {Object} params.cookie - 登录态（token/userid）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { buildRequestOptions } = require('./youth_listen_rank');

module.exports = (params, useAxios) => {
  const options = buildRequestOptions(params, '/v3/get_listen_total', 1);
  if (!options) {
    return Promise.reject({
      status: 502,
      body: { status: 0, error_code: 1, error: '缺少 userid / token：概念版听歌排行需要登录态。' },
    });
  }
  return useAxios(options);
};
