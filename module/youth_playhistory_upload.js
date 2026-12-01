/**
 * 概念版「听歌历史云同步」上传（HistoryCloudUploadSongsProtocol）
 *
 * POST https://gateway.kugou.com/playhistory/youth/v1/upload_songs
 * 与旧版 /playhistory/upload（playhistory/v1/upload_songs）走不同网关与不同协议，
 * 本接口复现概念版 App 的上传链路，用于把本地听歌记录同步到云端。
 *
 * 协议要点（酷狗概念版 5.3.21 反编译还原）：
 * - body: { songs:[{mxid, ot, pc, op}], userid, token, type }
 *   - mxid: 专辑音乐 id（MixSongID）
 *   - ot:   操作时间，秒级时间戳
 *   - pc:   播放次数
 *   - op:   1=新增（默认），0=删除
 *   - type: 设备类型，1=概念版手机端（默认）
 * - query 固定概念版身份：appid=3116 / clientver=11621 / plat 不传，
 *   uuid=- / dfid / mid 透传；signature = 概念版盐 MD5(盐 + 排序后 k=v 参数串
 *   + JSON.stringify(body) + 盐)，即 signatureConceptAndroidParams，与
 *   /youth/listen/rank 同款签名（与 process.env.platform 无关）
 * - 客户端每批最多 100 首（kotlin.collections.p.U(list, 100)），本接口自动分批
 * - 响应 data 含 bp（下次同步断点）、uploaded_mix_ids、upload_result
 *
 * @param {number[]|Object[]} [params.songs] - 批量记录：数字按 mxid 处理，对象可含 mxid/ot/pc/op
 * @param {number} [params.mxid] - 单条记录的 mxid（与 songs 二选一，兼容 /playhistory/upload 用法）
 * @param {number} [params.ot] - 操作时间（秒级，默认当前时间）
 * @param {number} [params.pc] - 播放次数（默认 1）
 * @param {number} [params.op] - 操作类型：1=新增（默认），0=删除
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

const UA = `Android16-1070-${CONCEPT_CLIENTVER}-130-0-HistoryCloudUploadSongsProtocol`;
const MAX_PER_BATCH = 100;

const integer = (value) => /^(0|[1-9]\d*)$/.test(String(value)) && Number.isSafeInteger(Number(value));

const fail = (message) => Promise.reject({
  status: 502,
  body: { status: 0, error_code: 1, error: message },
});

/**
 * 规范化单条上传记录
 * @param {number|Object} item - mxid 或记录对象
 * @param {Object} defaults - 默认 ot/pc/op
 * @returns {{mxid: number, ot: number, pc: number, op: number}|null}
 */
function normalizeSong(item, defaults) {
  const raw = item && typeof item === 'object' ? item : { mxid: item };
  const mxid = raw.mxid ?? raw.mixsongid ?? raw.album_audio_id;
  if (!integer(mxid) || Number(mxid) <= 0) return null;
  const ot = raw.ot ?? defaults.ot;
  const pc = raw.pc ?? defaults.pc;
  if (!integer(ot) || !integer(pc) || Number(pc) < 0) return null;
  const op = raw.op ?? defaults.op;
  if (!integer(op) || ![0, 1].includes(Number(op))) return null;
  return { mxid: Number(mxid), ot: Number(ot), pc: Number(pc), op: Number(op) };
}

/**
 * 构造单批请求配置
 */
function buildOptions(params, songs, cookie, userid, token) {
  const now = Math.floor(Date.now() / 1000);
  const data = {
    songs,
    userid: Number(userid),
    token,
    type: Number(params?.type ?? 1),
  };
  const query = {
    dfid: `${params?.dfid || cookie?.dfid || '-'}`,
    appid: CONCEPT_APPID,
    mid: `${params?.mid || cookie?.KUGOU_API_MID || cookie?.mid || '-'}`,
    clientver: CONCEPT_CLIENTVER,
    clienttime: now,
    uuid: '-',
  };
  query.signature = signatureConceptAndroidParams(query, JSON.stringify(data));
  return {
    baseURL: 'https://gateway.kugou.com',
    url: '/playhistory/youth/v1/upload_songs',
    method: 'POST',
    data,
    params: query,
    clearDefaultParams: true,
    cookie,
    headers: {
      'User-Agent': UA,
      'Content-Type': 'application/json; charset=utf-8',
    },
  };
}

module.exports = (params = {}, useAxios) => (async () => {
  const cookie = params.cookie || {};
  const userid = `${params.userid || cookie.userid || ''}`;
  const token = `${params.token || cookie.token || ''}`;
  if (!userid || !token) return fail('缺少 userid / token：概念版听歌历史上传需要登录态。');
  if (!integer(userid) || Number(userid) <= 0) return fail('userid 必须是正整数。');

  const defaults = {
    ot: params.ot ?? Math.floor(Date.now() / 1000),
    pc: params.pc ?? 1,
    op: params.op ?? 1,
  };
  if (!integer(defaults.ot) || !integer(defaults.pc) || Number(defaults.pc) < 0 || ![0, 1].includes(Number(defaults.op))) {
    return fail('ot / pc / op 必须是非负整数，且 op 只能为 0 或 1。');
  }

  const input = Array.isArray(params.songs)
    ? params.songs
    : params.mxid != null
      ? [{ mxid: params.mxid }]
      : [];
  if (input.length === 0) return fail('缺少 songs 或 mxid：至少提供一条听歌记录。');

  const songs = input.map((item) => normalizeSong(item, defaults)).filter(Boolean);
  if (songs.length === 0) return fail('songs 为空或包含非法记录：mxid 必须为正整数。');
  if (!integer(params.type ?? 1)) return fail('type 必须是非负整数。');

  // 客户端每批最多 100 首，按批串行发送避免断点（bp）乱序。
  let last;
  const uploadedMixIds = [];
  const uploadResult = [];
  for (let offset = 0; offset < songs.length; offset += MAX_PER_BATCH) {
    last = await useAxios(buildOptions(params, songs.slice(offset, offset + MAX_PER_BATCH), cookie, userid, token));
    if (last.status !== 200 || Number(last.body?.status ?? 1) === 0) return last;
    const data = last.body?.data;
    if (Array.isArray(data?.uploaded_mix_ids)) uploadedMixIds.push(...data.uploaded_mix_ids);
    if (Array.isArray(data?.upload_result)) uploadResult.push(...data.upload_result);
  }

  if (last?.body?.data) {
    if (uploadedMixIds.length) last.body.data.uploaded_mix_ids = uploadedMixIds;
    if (uploadResult.length) last.body.data.upload_result = uploadResult;
  }
  return last;
})();
