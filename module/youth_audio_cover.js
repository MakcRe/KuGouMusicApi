/**
 * 概念版专辑音乐封面（IntelligentFilterDataModel.a，智能分类卡片封面）
 *
 * GET https://expendablekmrcdn.kugou.com/v3/album_audio/cover
 * 概念版「我的收藏 → 智能分类」用它取卡片封面：album_audio_id 传入卡片首曲的 mixsongid。
 *
 * 协议要点（抓包还原，签名已比对真实请求）：
 * - query: album_audio_id / appid / clientver / isCdn=1 / signature（URL 上按此字典序，
 *   signature 在末尾：服务端按 URL 原始顺序校验，乱序返回 errcode=20006 sign error）；
 *   signature = signatureConceptAndroidParams(query, '')（无 body）
 * - clienttime / mid / uuid / dfid 不在 query 里，而是作为同名请求头发送
 * - 无需登录态
 * - 响应 data.album.cover 为专辑封面，地址含 {size} 占位（客户端卡片封面取 400、缩略图与
 *   取色取 100、详情页头部取 720）；为空时取第一个非空的 data.authors[].avatar；
 *   data.album_audio.img 实测恒为空
 * - 客户端优先使用本地库里已有的封面，没有才请求本接口；查不到封面时返回 status=1 且各字段
 *   为空（albumid=0 / cover="" / authors=[]），调用方需自行回退（客户端因此每次重绘都会重新请求）
 *
 * @param {number|string} params.album_audio_id - 专辑音乐 id（MixSongID）
 * @param {string} [params.mid] - 设备 mid（默认取 cookie.KUGOU_API_MID / cookie.mid，可不传）
 * @param {string} [params.dfid] - 设备指纹（默认取 cookie.dfid，可不传）
 * @param {string} [params.userid] - 用户 ID，仅用于请求头 KG-FAKE（默认取 cookie.userid，可不传）
 * @param {Object} [params.cookie]
 * @returns {Promise<{status: number, body: Object}>}
 */
const { favClassify, signatureConceptAndroidParams } = require('../util');
const { COVER_HOST, CONCEPT_APPID, CONCEPT_CLIENTVER, resolveIdentity, cdnHeaders, isPositiveInteger, rejectWith } = favClassify;

const COVER_URL = '/v3/album_audio/cover';

/**
 * 构造封面请求配置
 * @param {Object} params - 请求参数
 * @param {Object} [identity] - resolveIdentity 的返回值
 * @returns {Object} useAxios 配置
 */
function buildRequestOptions(params = {}, identity = resolveIdentity(params)) {
  const clienttime = Math.floor(Date.now() / 1000);
  // 仅 4 个参数参与签名：clienttime / mid / uuid / dfid 走请求头（客户端以 HeaderMap 传入）
  // key 必须按字典序书写且 signature 放最后：该 CDN 按 URL 原始顺序取 signature 之前的串校验，
  // 顺序不对会返回 errcode=20006 sign error（线上实测；签名值本身与顺序无关）
  const query = {
    album_audio_id: Number(params.album_audio_id),
    appid: CONCEPT_APPID,
    clientver: CONCEPT_CLIENTVER,
    isCdn: 1,
  };
  query.signature = signatureConceptAndroidParams(query, '');
  return {
    baseURL: COVER_HOST,
    url: COVER_URL,
    method: 'GET',
    params: query,
    clearDefaultParams: true, // query / 签名已自行构造，避免注入默认参数破坏签名
    cookie: identity.cookie,
    // 只发送模块声明的协议请求头：默认头会覆盖 clienttime，且会混入无关的 kg-* 头
    clearDefaultHeaders: true,
    headers: cdnHeaders(identity, clienttime, 'album_audio_cover', '20afee4'),
  };
}

/**
 * 概念版专辑音乐封面
 */
module.exports = (params = {}, useAxios) => {
  if (!isPositiveInteger(params.album_audio_id)) {
    return rejectWith('album_audio_id 必须是正整数。');
  }
  return useAxios(buildRequestOptions(params));
};
module.exports.buildRequestOptions = buildRequestOptions;
