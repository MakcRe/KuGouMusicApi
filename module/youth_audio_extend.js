/**
 * 概念版歌曲扩展信息（MultiTrackHashCompletionProtocol，智能分类的本地计算素材）
 *
 * GET https://openapicdn.kugou.com/v1/audio/client_bg
 * 概念版「我的收藏 → 智能分类」在算卡片前，用它批量补全收藏歌曲的语种、发行日期、
 * 曲风位图、IP 位图与歌手（客户端按 50 个一批，请求头 KG-TID=700，source=6）。
 *
 * 协议要点（抓包还原，签名已比对真实请求）：
 * - query: appid / clientver / fields / source / show_privilege / data / signature；
 *   data 为 URL 编码后的 JSON 数组 [{"entity_id":"<mixsongid>"}]，签名与发送都用编码后的串
 *   （客户端 @QueryMap(encoded=true)）；signature = signatureConceptAndroidParams(query, '')（无 body）
 * - clienttime / mid / uuid / dfid 不在 query 里，而是作为同名请求头发送
 * - 无需登录态
 * - 响应 data[] 与请求 id 顺序对应，每项含 __status / base / tagmap / extra / ipmap /
 *   authors / album_info / class / copyright（取决于 fields）
 * - 智能分类链路固定 source=6、KG-TID=700、fields=base,tagmap,extra,ipmap,authors.base
 *   （KG-THash 随链路而异：700 → 588a841，收藏列表补全 324 → 37c215e）；
 *   客户端把结果缓存 30 天（配置项默认值，另加 0–1 天随机），未过期不重复请求，
 *   同一 id 失败满 3 次后不再重试
 *
 * @param {Array<number|string>|string} params.ids - 歌曲 id 列表（mixsongid，数组或逗号分隔串）。
 *   超过 50 个自动分批串行请求，响应 data 合并为完整列表并追加 batches { total, failed }；
 *   单批请求失败或没有 data 时跳过该批（客户端在返回条数与请求条数不一致时也会整批丢弃，
 *   本实现保留已返回的部分），全部批次失败才报错
 * @param {string} [params.fields] - 返回字段集，默认 base,tagmap,extra,ipmap,authors.base；
 *   字段名只允许字母 / 数字 / _ / . / *，逗号分隔（会原样拼进 URL）
 * @param {number} [params.source] - 来源，默认 6（智能分类链路的实测值）
 * @param {number} [params.show_privilege] - 是否返回版权信息，默认 1
 * @param {number|string} [params.tid] - 链路标识（请求头 KG-TID），默认 700
 * @param {string} [params.mid] - 设备 mid（默认取 cookie.KUGOU_API_MID / cookie.mid，可不传）
 * @param {string} [params.dfid] - 设备指纹（默认取 cookie.dfid，可不传）
 * @param {string} [params.userid] - 用户 ID，仅用于请求头 KG-FAKE（默认取 cookie.userid，可不传）
 * @param {Object} [params.cookie]
 * @returns {Promise<{status: number, body: Object}>}
 */
const { favClassify, signatureConceptAndroidParams } = require('../util');
const {
  EXTEND_HOST,
  CONCEPT_APPID,
  CONCEPT_CLIENTVER,
  CLIENT_BATCH_SIZE,
  CLASSIFY_FIELDS,
  CLASSIFY_SOURCE,
  CLASSIFY_TID,
  resolveIdentity,
  cdnHeaders,
  clientUrlEncode,
  isPositiveInteger,
  isNonNegativeInteger,
  rejectWith,
  chunk,
} = favClassify;

const EXTEND_URL = '/v1/audio/client_bg';

/** KG-THash 随链路（KG-TID）而异，取抓包值：700=智能分类，324=收藏列表补全 */
const THASH_BY_TID = { 700: '588a841', 324: '37c215e' };

/**
 * 归一化 id 列表（数组或逗号分隔串）
 * @param {Array<number|string>|string} raw
 * @returns {string[]}
 */
const normalizeIds = (raw) => (Array.isArray(raw) ? raw : `${raw ?? ''}`.split(',')).map((id) => `${id}`.trim()).filter((id) => id !== '');

/**
 * 构造单批扩展信息请求配置
 * @param {Array<number|string>} ids - 本批歌曲 id（不超过 50 个）
 * @param {Object} options - 已归一化的 { fields, source, show_privilege, tid }
 * @param {Object} [identity] - resolveIdentity 的返回值
 * @returns {Object} useAxios 配置
 */
function buildRequestOptions(ids, options, identity = resolveIdentity({})) {
  const clienttime = Math.floor(Date.now() / 1000);
  const query = {
    appid: CONCEPT_APPID,
    clientver: CONCEPT_CLIENTVER,
    fields: options.fields,
    source: options.source,
    show_privilege: options.show_privilege,
    // entity_id 与客户端一致按字符串传递；仅 id 列表的 JSON 需要 URL 编码，
    // fields 等保持原样（抓包中逗号未编码）
    data: clientUrlEncode(JSON.stringify(ids.map((id) => ({ entity_id: `${id}`.trim() })))),
  };
  query.signature = signatureConceptAndroidParams(query, '');
  return {
    baseURL: EXTEND_HOST,
    url: EXTEND_URL,
    method: 'GET',
    // openapicdn 域名：createRequest 会把 params 原样拼进 URL（不再编码），因此 data 必须预先编码
    params: query,
    clearDefaultParams: true, // query / 签名已自行构造，避免注入默认参数破坏签名
    cookie: identity.cookie,
    // 只发送模块声明的协议请求头：默认头会覆盖 clienttime，且会混入无关的 kg-* 头
    clearDefaultHeaders: true,
    headers: cdnHeaders(identity, clienttime, 'multitrack_hash_completion', THASH_BY_TID[options.tid] || THASH_BY_TID[CLASSIFY_TID], {
      'KG-TID': `${options.tid}`,
    }),
  };
}

/**
 * 概念版歌曲扩展信息
 */
module.exports = async (params = {}, useAxios) => {
  const ids = normalizeIds(params.ids);
  if (!ids.length) {
    return rejectWith('ids 不能为空（mixsongid 数组或逗号分隔串）。');
  }
  if (!ids.every(isPositiveInteger)) {
    return rejectWith('ids 必须都是正整数。');
  }
  const source = params.source ?? CLASSIFY_SOURCE;
  const showPrivilege = params.show_privilege ?? 1;
  if (!isNonNegativeInteger(source)) {
    return rejectWith('source 必须是非负整数。');
  }
  if (!isNonNegativeInteger(showPrivilege)) {
    return rejectWith('show_privilege 必须是非负整数。');
  }
  const fields = `${params.fields ?? CLASSIFY_FIELDS}`;
  // fields 会被 createRequest 原样拼进 openapicdn 的 URL（不再编码），因此限定为安全字符
  if (!/^[A-Za-z0-9_.*]+(,[A-Za-z0-9_.*]+)*$/.test(fields)) {
    return rejectWith('fields 只能是逗号分隔的字段名（字母 / 数字 / _ / . / *），如 base,tagmap。');
  }
  const tid = params.tid ?? CLASSIFY_TID;
  if (!isNonNegativeInteger(tid)) {
    return rejectWith('tid 必须是非负整数。');
  }
  const options = { fields, source: Number(source), show_privilege: Number(showPrivilege), tid };
  const identity = resolveIdentity(params);
  const batches = chunk(ids, CLIENT_BATCH_SIZE);
  const data = [];
  let failed = 0;
  let lastOk;
  let lastError;
  for (const batch of batches) {
    try {
      const response = await useAxios(buildRequestOptions(batch, options, identity));
      const batchData = response?.body?.data;
      if (!Array.isArray(batchData)) {
        throw { status: 502, body: { status: 0, error_code: 1, error: '歌曲扩展信息响应没有 data。', upstream: response?.body } };
      }
      data.push(...batchData);
      lastOk = response;
    } catch (error) {
      // 与客户端一致：单批失败跳过，其余批次照常合并
      failed += 1;
      lastError = error;
    }
  }
  if (!lastOk) {
    throw lastError || { status: 502, body: { status: 0, error_code: 1, error: '歌曲扩展信息请求失败。' } };
  }
  const body = batches.length > 1 ? { ...lastOk.body, data, batches: { total: batches.length, failed } } : { ...lastOk.body, data };
  return { ...lastOk, body };
};
module.exports.buildRequestOptions = buildRequestOptions;
