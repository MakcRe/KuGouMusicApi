/**
 * 概念版 - AI 免费听（推荐歌曲）
 *
 * 对应 AI 免费听页面主列表与发现页 3107「AI 免费听」卡片，接口：
 *   POST https://gateway.kugou.com/concepts/v1/ai/recommend_song
 *
 * `source` 取值（实测）：
 *   - `2` 页面主列表（默认）；请求体带 `userid` 与 `apiver=2`；
 *   - `1` 发现页卡片 3107 的子请求；请求体只有 `{page,pagesize,source}`；
 *   - `0`/`3` 返回 errcode=20010 参数错误。
 *
 * 响应 `data`：
 *   - `card_info`：`{card_title, card_id:3107}`；`card_title` 随来源变化——`source=2` 为「免费听」，
 *     `source=1` 为「AI免费听」（多次请求稳定复现）；
 *   - `list[]`：推荐歌曲，按 `ai_song_type` 分三类（1 普通歌曲 / 2 AI 翻唱 / 3 AI 歌曲）。
 *
 * **列表不含播放地址**，只有 `audio_info` 等元数据；播放地址在点播时另取：
 * 普通歌曲走 `/song/url`（服务端 gateway `v5/url`），AI 歌曲走上游 AI tracker 接口。
 * 列表项的 `trans_param.hash_offset.end_ms=60000` 是 60 秒试听切片元数据，不是播放地址。
 *
 * 其他实测行为：
 * - `pagesize` 服务端单次上限 30（传 31/40/50 静默截断为 30），`>=100` 报 20010；
 * - `page` 最小 1，`page=0` 报 20010；翻页返回不同歌曲；
 * - 无需登录（`userid=0` 可正常返回）；
 * - 请求体中的数值字段必须是 number（HTTP query 传字符串会被服务端判定为参数错误）。
 *
 * @param {Object} params
 * @param {number} [params.page] - 页码，默认 1
 * @param {number} [params.pagesize] - 每页数量，默认 6（App 页面主列表值；服务端上限 30）
 * @param {number} [params.source] - 推荐来源，默认 2；发现页卡片传 1
 * @param {number|string} [params.userid] - 用户 ID，默认取 cookie.userid（游客 0）；仅 source=2 生效
 * @param {Object} [params.cookie] - 登录态
 * @returns {Promise<{status: number, body: Object}>}
 */
const { AI_FREE_UA, buildAiFreeRequest, buildRecommendBody } = require('./_ai_free_listen_common');

module.exports = (params, useAxios) =>
  useAxios(
    buildAiFreeRequest(params, {
      path: '/concepts/v1/ai/recommend_song',
      method: 'POST',
      body: buildRecommendBody(params),
      ua: AI_FREE_UA.recommend,
    }),
  );
