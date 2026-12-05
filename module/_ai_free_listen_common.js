/**
 * @fileoverview AI 免费听（概念版）协议公共构造
 *
 * 概念版「免费听」页面（AIFreeListenFragment → AIFreeListenPage）的接口共用同一套请求形态，
 * 本文件抽出公共部分，供 module/ai_free_*.js 与 module/ai_recommend_song.js 复用：
 * - 只读接口（游客可调用）：free_tab_config、scene_radio/config、recommend_song、copywriting_list；
 * - 场景取歌 concept_scene_song：query 额外带 tagid/userid/token（见 extraQuery）；
 * - 红心Radio / 小众Radio 取歌 personal_recommend：带会话上报（login / play），见 buildRadioBody。
 *
 * 协议要点（真机抓包 + 实网复现）：
 * - 身份固定为概念版：appid=3116、clientver=11621、plat 不上送（query 公共参数为 dfid/mid/uuid/
 *   appid/clientver/clienttime；plat/token/userid 不在其中，登录态仅体现在 Cookie 与请求体。
 *   个别接口另有自己的 query 参数，由调用方经 extraQuery 传入）；
 * - query signature = MD5(概念版盐 + 排序后的 k=v 参数串 + 请求体 + 概念版盐)，
 *   使用 signatureConceptAndroidParams —— 与 process.env.platform 无关，避免标准版部署时签名漂移；
 * - POST 的请求体必须参与签名；GET 的请求体为空串；
 * - 页面主列表（source=2）请求体为 {page,pagesize,source,userid,apiver}，发现页卡片
 *   （source=1）子请求只带 {page,pagesize,source}，不带 userid/apiver；
 * - 红心Radio / 小众Radio 走私人FM 接口（见 buildRadioBody）：请求体自带 clienttime 与
 *   由其派生的 key，因此 clienttime 必须与 query 共用同一个值。
 *
 * @module _ai_free_listen_common
 * @requires ../util - 概念版身份常量、固定盐签名与 MD5（私人FM 请求体的 key）
 */

const { discoveryCards, signatureConceptAndroidParams, cryptoMd5 } = require('../util');
const { CONCEPT_APPID, CONCEPT_CLIENTVER, CONCEPT_PLATFORM, CONCEPT_AREA_CODE } = discoveryCards;

const CONCEPT_SALT = 'LnT6xpN3khm36zse0QzvmgTZ3waWdRSA'; // 概念版签名盐（与 signatureConceptAndroidParams 一致）

/** 私人FM 请求体的 fakem：客户端为设备派生值，实测固定值可用（与 personal_fm.js 取值一致） */
const RADIO_FAKEM = 'ca981cfc583a4c37f28d2d49000013c16a0a';

/** 各协议对应的客户端 User-Agent 后缀（抓包值，仅影响上游日志归属，不影响签名） */
const AI_FREE_UA = {
  config: 'FreeTabConfigProtocol',
  scenes: 'GetSceneRadioConfigProtocol',
  sceneSong: 'GetSceneRadioRecommendProtocol',
  recommend: 'AIRecommendSong',
  copywriting: 'AICopywritingList',
  radio: 'b',
};

/**
 * 构造 AI 免费听请求配置
 *
 * @param {Object} params - 模块入参（含 cookie）
 * @param {Object} options
 * @param {string} options.path - 网关相对路径，如 `/concepts/v1/ai/free_tab_config`
 * @param {'GET'|'POST'} [options.method='GET'] - 请求方法
 * @param {Object|string} [options.body] - POST 请求体；对象会被序列化，字符串原样发送（签名与发送用同一份）
 * @param {string} options.ua - User-Agent 后缀，见 {@link AI_FREE_UA}
 * @param {number} [options.clienttime] - 秒级时间戳；请求体需要引用同一时间戳时由调用方传入，默认取当前时间
 * @param {Object} [options.extraQuery] - 公共参数之外的 query（如场景取歌的 tagid/userid/token），签名前并入、一并参与签名
 * @returns {Object} useAxios 配置
 */
const buildAiFreeRequest = (params, { path, method = 'GET', body, ua, clienttime: givenClienttime, extraQuery }) => {
  const cookie = params?.cookie || {};
  const clienttime = givenClienttime || Math.floor(Date.now() / 1000);

  // 客户端 query 只带这 6 个参数（不含 plat/token/userid，登录态仅体现在 Cookie 与 body）；
  // 个别接口还有自己的 query 参数，由调用方经 extraQuery 传入，并入后再统一签名
  const query = {
    dfid: `${params?.dfid || cookie.dfid || '-'}`,
    mid: `${params?.mid || cookie.KUGOU_API_MID || cookie.mid || '-'}`,
    uuid: '-',
    appid: CONCEPT_APPID,
    clientver: CONCEPT_CLIENTVER,
    clienttime,
    ...extraQuery,
  };

  const payload = body === undefined || body === null ? '' : typeof body === 'string' ? body : JSON.stringify(body);
  query.signature = signatureConceptAndroidParams(query, payload);

  return {
    url: path,
    method,
    params: query,
    data: payload,
    clearDefaultParams: true,
    cookie,
    headers: {
      'User-Agent': `Android16-1070-${CONCEPT_CLIENTVER}-130-0-${ua}`,
      'Content-Type': 'application/json; charset=utf-8',
    },
  };
};

/**
 * 构造 recommend_song 请求体
 *
 * 与客户端行为保持一致：
 * - `source=2`（页面主列表）：`{page,pagesize,source,userid,apiver:2}`
 * - `source=1`（发现页卡片 3107 子请求）：`{page,pagesize,source}`，不带 userid/apiver
 *
 * `page`/`pagesize`/`source`/`userid`/`apiver` 必须是 number，字符串会触发 errcode=20010。
 *
 * @param {Object} params - 模块入参
 * @param {number} [defaultPageSize=6] - 默认每页数量（App 页面主列表为 6）
 * @returns {{page: number, pagesize: number, source: number, userid?: number, apiver?: number}} 请求体
 */
const buildRecommendBody = (params, defaultPageSize = 6) => {
  const cookie = params?.cookie || {};
  const source = Number(params?.source) === 1 ? 1 : 2;
  const page = Number(params?.page) || 1;
  const pagesize = Number(params?.pagesize) || defaultPageSize;

  if (source === 1) {
    return { page, pagesize, source };
  }

  return {
    page,
    pagesize,
    source,
    userid: Number(params?.userid ?? cookie.userid ?? 0),
    apiver: 2,
  };
};

/**
 * 构造红心Radio / 小众Radio（私人FM）请求体
 *
 * 字段类型照搬客户端实测值：`appid`/`clientver`/`clienttime` 为字符串，`userid` 为 number。
 * `clienttime` 必须与 query 的一致，`key` 由它派生：MD5(appid + 盐 + clientver + clienttime)。
 *
 * @param {Object} params - 模块入参
 * @param {number} clienttime - 与 query 共用的秒级时间戳
 * @returns {Object} 请求体
 */
const buildRadioBody = (params, clienttime) => {
  const cookie = params?.cookie || {};
  const body = {
    userid: Number(params?.userid ?? cookie.userid ?? 0),
    appid: CONCEPT_APPID,
    clienttime: `${clienttime}`,
    mid: `${params?.mid || cookie.KUGOU_API_MID || cookie.mid || '-'}`,
    action: `${params?.action || 'login'}`,
    recommend_source_locked: 0,
    song_pool_id: Number(params?.song_pool_id || 0),
    callerid: 0,
    m_type: 0,
    platform: CONCEPT_PLATFORM,
    area_code: CONCEPT_AREA_CODE,
    mode: `${params?.mode || 'normal'}`,
    playlist_ver: 2,
    vip_type: Number(params?.vipType ?? cookie.vip_type ?? 0),
    vip_flags: 0,
    remain_songcnt: Number(params?.remain_songcnt || 0),
    clientver: CONCEPT_CLIENTVER,
    key: cryptoMd5(`${CONCEPT_APPID}${CONCEPT_SALT}${CONCEPT_CLIENTVER}${clienttime}`),
    fakem: RADIO_FAKEM,
  };

  // 登录态写在请求体内（不在 query）
  const token = params?.token || cookie.token;
  if (token) body.token = token;
  // 以下为 action=play 的上报字段：上一首的播放记录
  if (params?.hash) body.hash = `${params.hash}`.toLowerCase();
  if (params?.songid) body.songid = `${params.songid}`;
  if (params?.playtime) body.playtime = Number(params.playtime);
  if (params?.cur_mark) body.cur_mark = `${params.cur_mark}`;
  if (params?.is_overplay) body.is_overplay = 1;
  return body;
};

module.exports = {
  AI_FREE_UA,
  buildAiFreeRequest,
  buildRadioBody,
  buildRecommendBody,
};
