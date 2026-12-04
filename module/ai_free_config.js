/**
 * 概念版 - AI 免费听（页面配置）
 *
 * 对应页面 Tab/卡片配置，接口：
 *   GET https://gateway.kugou.com/concepts/v1/ai/free_tab_config
 *
 * 响应 `data`：
 *   - `aifreecard`：AI 免费听卡片/入口开关（1 开启、0 关闭），当前客户端该协议未消费该字段；
 *   - `homepage_default_tab`：首页默认 Tab，客户端写入本地偏好 `auto_to_free_listen_tab`，
 *     用于下次进入页面时自动定位。该值随账号/运营配置变化，实测见过 0 与 1。
 *
 * 无业务参数、无需登录；查询参数仅概念版网关身份与签名。
 *
 * @param {Object} params
 * @param {Object} [params.cookie] - 登录态（可不传，游客也能返回）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { AI_FREE_UA, buildAiFreeRequest } = require('./_ai_free_listen_common');

module.exports = (params, useAxios) =>
  useAxios(
    buildAiFreeRequest(params, {
      path: '/concepts/v1/ai/free_tab_config',
      method: 'GET',
      ua: AI_FREE_UA.config,
    }),
  );
