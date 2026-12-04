/**
 * 概念版 - 免费听（推荐歌曲，兼容入口）
 *
 * 保留旧路由 `/ai/recommend/song`，实现委托给 AI 免费听协议公共构造，行为与
 * `/ai/free/recommend` 一致，仅默认分页保持历史值 30 以兼容既有调用方。
 *
 * 新接入建议使用 `/ai/free/recommend`：默认 `pagesize=6`，与 App 页面主列表一致。
 *
 * @deprecated 使用 `/ai/free/recommend`（同一上游接口，默认值对齐客户端）
 * @param {Object} params
 * @param {number} [params.page] - 页码，默认 1
 * @param {number} [params.pagesize] - 每页数量，默认 30
 * @param {number} [params.source] - 推荐来源，默认 2；发现页卡片传 1
 * @param {number|string} [params.userid] - 用户 ID，默认取 cookie.userid
 * @param {Object} [params.cookie] - 登录态
 * @returns {Promise<{status: number, body: Object}>}
 */
const { AI_FREE_UA, buildAiFreeRequest, buildRecommendBody } = require('./_ai_free_listen_common');

module.exports = (params, useAxios) =>
  useAxios(
    buildAiFreeRequest(params, {
      path: '/concepts/v1/ai/recommend_song',
      method: 'POST',
      body: buildRecommendBody(params, 30),
      ua: AI_FREE_UA.recommend,
    }),
  );
