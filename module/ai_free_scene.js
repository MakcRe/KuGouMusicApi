/**
 * 概念版 - AI 免费听（场景列表）
 *
 * 对应页面场景选择面板的数据源，接口：
 *   GET https://gateway.kugou.com/concepts/v1/scene_radio/config
 *
 * 客户端链路：`SceneRadioRepository.q()` → `radio.protocol.f.d()`；面板再额外插入一个本地
 * 「默认」项（资源 `ai_free_scene_return_default`），因此截图上共 10 个入口 = 9 个服务端场景 + 1 个本地项。
 *
 * 响应 `data.scenes[]` 字段：
 *   - `scene_id`：场景 ID，用于切换场景与本地持久化（`confirmed_mode` / `playing_scene_id`）；
 *   - `scene_name`：场景显示名；
 *   - `icon_url` / `home_icon_url` / `home_icon_dark_url`：普通/首页/深色三种图标；
 *   - `tagid`：场景对应的电台标签 ID（`red_heart_radio` / `niche_radio` 为负值 -1/-2）；
 *   - `sort`：排序值。
 *
 * 无业务参数、无需登录。列表属运行时配置，`tagid` 与顺序可能随运营调整，不应在代码中硬编码。
 *
 * @param {Object} params
 * @param {Object} [params.cookie] - 登录态（可不传）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { AI_FREE_UA, buildAiFreeRequest } = require('./_ai_free_listen_common');

module.exports = (params, useAxios) =>
  useAxios(
    buildAiFreeRequest(params, {
      path: '/concepts/v1/scene_radio/config',
      method: 'GET',
      ua: AI_FREE_UA.scenes,
    }),
  );
