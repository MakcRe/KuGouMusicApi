/**
 * @fileoverview AI 免费听（概念版）协议公共构造
 *
 * 概念版「免费听」页面（AIFreeListenFragment → AIFreeListenPage）的四个只读接口共用同一套
 * 请求形态，本文件抽出公共部分，供 module/ai_free_*.js 与 module/ai_recommend_song.js 复用。
 *
 * 协议要点（真机抓包 + 实网复现）：
 * - 身份固定为概念版：appid=3116、clientver=11621、plat 不上送（query 只有 dfid/mid/uuid/
 *   appid/clientver/clienttime）；
 * - query signature = MD5(概念版盐 + 排序后的 k=v 参数串 + 请求体 + 概念版盐)，
 *   使用 signatureConceptAndroidParams —— 与 process.env.platform 无关，避免标准版部署时签名漂移；
 * - POST 的请求体必须参与签名；GET 的请求体为空串；
 * - 页面主列表（source=2）请求体为 {page,pagesize,source,userid,apiver}，发现页卡片
 *   （source=1）子请求只带 {page,pagesize,source}，不带 userid/apiver。
 *
 * @module _ai_free_listen_common
 * @requires ../util - 概念版身份常量与固定盐签名
 */

const { discoveryCards, signatureConceptAndroidParams } = require('../util');
const { CONCEPT_APPID, CONCEPT_CLIENTVER } = discoveryCards;

/** 各协议对应的客户端 User-Agent 后缀（抓包值，仅影响上游日志归属，不影响签名） */
const AI_FREE_UA = {
  config: 'FreeTabConfigProtocol',
  scenes: 'GetSceneRadioConfigProtocol',
  recommend: 'AIRecommendSong',
  copywriting: 'AICopywritingList',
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
 * @returns {Object} useAxios 配置
 */
const buildAiFreeRequest = (params, { path, method = 'GET', body, ua }) => {
  const cookie = params?.cookie || {};
  const clienttime = Math.floor(Date.now() / 1000);

  // 客户端 query 只带这 6 个参数（不含 plat/token/userid，登录态仅体现在 Cookie 与 body）
  const query = {
    dfid: `${params?.dfid || cookie.dfid || '-'}`,
    mid: `${params?.mid || cookie.KUGOU_API_MID || cookie.mid || '-'}`,
    uuid: '-',
    appid: CONCEPT_APPID,
    clientver: CONCEPT_CLIENTVER,
    clienttime,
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

module.exports = {
  AI_FREE_UA,
  buildAiFreeRequest,
  buildRecommendBody,
};
