/**
 * 概念版「我的收藏 → 智能分类」分类定义（IntelligentFilterDataModel.c）
 *
 * POST https://gateway.kugou.com/recentcollect/classification_youth/v1/get_version
 * 返回当前账号的智能分类卡片定义（cid / 名称 / 歌曲数 / 成卡门槛 / 列表版本）与分组信息，
 * 对应 App「我的收藏 → 单曲」列表头部的智能分类卡片与「更多」页。
 *
 * 协议要点（抓包还原，签名已比对真实请求）：
 * - query 只有 6 个公共参数：appid=3116 / clientver=11621 / clienttime / dfid / mid / uuid=-，
 *   不带 token / userid；signature = signatureConceptAndroidParams(query, JSON.stringify(body))
 * - body: { userid, token, total_ver }（注意本接口是全小写的 userid），登录态在 body 里
 * - 请求头: UA Android16-1070-11621-130-0-get_version、KG-THash=1cd1f27、KG-Rec / KG-RC=1、
 *   KG-FAKE=userid、KG-RFB=0（只发送这些协议头，不带默认的 kg-* 头）
 * - total_ver 为本地缓存的 data.total_ver，首次为 0
 * - 成功判定：status == 1 且 data 非空且 data.downgrade == 0；
 *   没有分类数据的账号同样返回 status=1，但 list / list2 为空、is_show_catagory 为 "0"
 * - 客户端按 data.next_sync_time（秒）控制同步间隔，未到期不重复请求
 * - data.min_card_count 为入口展示门槛（卡片数不足则不展示）
 * - list 中 list_ver 与 count 恒为 0 的卡片由客户端本地计算歌曲，其余卡片的歌曲走
 *   /youth/classify/songs（见 util.fav_classify.isLocalCard）
 *
 * @param {number|string} [params.total_ver] - 本地已缓存的分类版本号（上次响应的 data.total_ver），默认 0
 * @param {string} [params.userid] - 用户 ID（默认取 cookie.userid）
 * @param {string} [params.token] - 登录令牌（默认取 cookie.token）
 * @param {string} [params.mid] - 设备 mid（默认取 cookie.KUGOU_API_MID / cookie.mid）
 * @param {string} [params.dfid] - 设备指纹（默认取 cookie.dfid）
 * @param {Object} params.cookie - 登录态（token/userid）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { favClassify, signatureConceptAndroidParams } = require('../util');
const { GATEWAY_HOST, resolveIdentity, gatewayQuery, gatewayHeaders, isPositiveInteger, isNonNegativeInteger, rejectWith } = favClassify;

const VERSION_URL = '/recentcollect/classification_youth/v1/get_version';

/**
 * 构造 get_version 请求配置
 * @param {Object} params - 请求参数（total_ver 已归一化）
 * @param {Object} [identity] - resolveIdentity 的返回值
 * @returns {Object} useAxios 配置
 */
function buildRequestOptions(params = {}, identity = resolveIdentity(params)) {
  const clienttime = Math.floor(Date.now() / 1000);
  // key 顺序与客户端 JSONObject.put 一致：userid → token → total_ver（签名覆盖 body 原文）
  const data = {
    userid: Number(identity.userid),
    token: identity.token,
    total_ver: Number(params.total_ver ?? 0),
  };
  const query = gatewayQuery(identity, clienttime);
  query.signature = signatureConceptAndroidParams(query, JSON.stringify(data));
  return {
    baseURL: GATEWAY_HOST,
    url: VERSION_URL,
    method: 'POST',
    data,
    params: query,
    clearDefaultParams: true, // query / 签名已自行构造，避免注入默认参数破坏签名
    cookie: identity.cookie,
    // 只发送客户端实际携带的协议请求头：默认头里的 kg-thash 会覆盖上面的 KG-THash，
    // 且会多带 kg-rf / mid 等客户端没有的头
    clearDefaultHeaders: true,
    headers: gatewayHeaders(identity, 'get_version', '1cd1f27'),
  };
}

/**
 * 概念版智能分类定义
 */
module.exports = (params = {}, useAxios) => {
  const identity = resolveIdentity(params);
  if (!identity.userid || !identity.token) {
    return rejectWith('缺少 userid / token：概念版智能分类需要登录态。');
  }
  if (!isPositiveInteger(identity.userid)) {
    return rejectWith('userid 必须是正整数。');
  }
  const totalVer = params.total_ver ?? 0;
  if (!isNonNegativeInteger(totalVer)) {
    return rejectWith('total_ver 必须是非负整数。');
  }
  return useAxios(buildRequestOptions({ ...params, total_ver: totalVer }, identity));
};
module.exports.buildRequestOptions = buildRequestOptions;
