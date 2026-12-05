/**
 * 概念版 - AI 免费听（场景取歌）
 *
 * 对应 AI 免费听页面切换场景后拉取的歌曲队列，接口：
 *   POST https://gateway.kugou.com/concepts/v1/scene/concept_scene_song
 *
 * 客户端链路：`AIFreeListenPage` 选中场景 → 取 `scene_radio/config` 的 `tagid`
 * → `SceneSongModel.loadMoreSceneRadioSong()` → `GetSceneRadioRecommendProtocol.getRecommendSongs(tagId, 5, null)`
 * （UA 后缀与协议类同名；页面到 `loadMoreSceneRadioSong` 之间经播放服务，这一段按命名与默认参数推断，
 * 未逐行跟踪）。
 *
 * **场景标识用 `tagid`，不是 `scene_id`**：`scene_radio/config` 返回的 `scene_id` 是字符串
 * （如 `focus`），而本接口要的是数字 `tagid`（如 `112807`）。
 *
 * ⚠ **红心Radio / 小众Radio 不走本接口**（实测）：这两个场景的 `tagid` 是负值
 * （-1 / -2），直接请求本接口返回 `errcode=39950`「无效的场景tagid」。客户端同样如此：
 * `AIFreeListenPage.h0()` 对二者直接跳过场景预取（日志 `scenePrefetch skip legacy`），
 * 它们复用私人FM 接口，见 `ai_free_radio_song.js`（`mode=normal` / `small`）。
 * 本模块对 `tagid <= 0` 直接返回参数错误，不发上游请求。
 *
 * 与 `/concepts/v1/ai/recommend_song` 的差异（实测）：
 * - 本接口**没有 `page`**。`pagesize` 表示「本次要几首」，服务端按该值返回（实测 4/5/6 均生效）
 *   并按内部游标推进，响应 `data.is_end` 为 1 时表示已无更多；
 * - query 在免费听公共 6 参数之外**额外带 `tagid`、`userid` 与 `token`**（从抓包可见）；
 *   未登录时 `userid` 上送 `0`、`token` 为空串，服务端照常返回（游客结果，已实网验证）；
 * - 请求体为 `{recall_type:"song", pagesize, filter_list:[]}`，`recall_type` 固定 `song`。
 *   `filter_list` 是协议方法里可选的 `List<String>` 参数（默认 `null`），客户端从不填充，
 *   抓包始终为 `[]`；服务端对它的语义未验证；
 * - 客户端进入场景先要 6 首，之后列表滑到接近末尾时再要 5 首（协议方法 `getRecommendSongs`
 *   的默认 `pagesize`）——由卡片位置触发，没有定时器，与播了几首无关；
 * - `data` 只有 `list` 与 `is_end`（客户端另会解析可选的 `cur_mark`），没有 `card_info`。
 *
 * 响应 `data.list[]` 与 `recommend_song` 条目的嵌套部分一致、顶层键更多（逐键比对 44 键 vs 28 键），
 * 但不是严格的超集：
 * - 嵌套的 `album_info` / `audio_info` / `authors` 与 `recommend_song` 完全一致；
 * - 顶层多出 `hash` / `songid` / `singerinfo` / `singer_name` / `singer_avatar` / `cover` /
 *   `pay_type` / `privilege` / `timelength` / `rec_song_info` / `ticket_info` 等 18 个键
 *   （大多是 `audio_info` 内信息的平铺副本），缺少 `ai_song_type` 与 `backup_img`；
 * - `ticket_info{album_audio_id, ticket, open_time}` 是播放票据：客户端播放时把它带进
 *   `v5/url`（`ticket` + `open_time`，不带 `auth` / `module_id`）。`open_time` 整批共用，
 *   约为请求时间 + 7 天。
 *
 * 已验证可用的场景（`tagid`）：热门 88104、专注 112807、运动 112815、睡前 112806、
 * 出行 112816、宅家 112817、欢聚 112818。其中前 6 个有客户端抓包佐证，欢聚仅服务端
 * 复现通过。`tagid` 属运行时配置，以上只是实测快照，以 `/ai/free/scene` 的返回为准。
 *
 * @param {Object} params
 * @param {number|string} params.tagid - 场景标签 ID，取自 scene_radio/config 的 tagid（必填，正整数）
 * @param {number} [params.pagesize] - 本次请求数量，默认 5（协议默认值；客户端进场景首次请求 6）
 * @param {Object} [params.cookie] - 登录态（`userid` / `token` 并入 query）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { AI_FREE_UA, buildAiFreeRequest } = require('./_ai_free_listen_common');

/**
 * 构造场景取歌请求体
 *
 * `pagesize` 必须是 number；`recall_type` 固定 `song`；`filter_list` 固定空数组
 * （协议方法里可选的参数，客户端从不填充）。
 *
 * @param {Object} params - 模块入参
 * @param {number} [defaultPageSize=5] - 默认数量（协议默认值）
 * @returns {{recall_type: string, pagesize: number, filter_list: Array}} 请求体
 */
const buildSceneSongBody = (params, defaultPageSize = 5) => ({
  recall_type: 'song',
  pagesize: Number(params?.pagesize) || defaultPageSize,
  filter_list: [],
});

/** 参数错误：不发上游请求，直接返回 400（body 形态与网关的参数错误一致） */
const badRequest = (errmsg) =>
  Promise.resolve({
    status: 400,
    body: { status: 0, errcode: 400, errmsg },
  });

module.exports = (params, useAxios) => {
  const cookie = params?.cookie || {};
  const tagid = `${params?.tagid ?? ''}`.trim();
  const tagidNum = Number(tagid);

  // tagid 必填：缺失时直接返回参数错误，避免把 undefined 送上游
  if (tagid === '') {
    return badRequest('tagid is required (取 scene_radio/config 的 tagid 字段)');
  }
  // 客户端对 tagId <= 0 直接按无效参数处理；其中 -1 / -2 是红心Radio / 小众Radio，走私人FM 接口
  if (!Number.isInteger(tagidNum) || tagidNum <= 0) {
    return badRequest('tagid 必须是正整数（本接口用 tagid 而非 scene_id）；红心Radio / 小众Radio 请改用 /ai/free/radio/song');
  }

  // 与其它免费听接口不同：本接口 query 还带 tagid、userid 与 token（抓包确认），经 extraQuery 并入后参与签名
  return useAxios(
    buildAiFreeRequest(params, {
      path: '/concepts/v1/scene/concept_scene_song',
      method: 'POST',
      body: buildSceneSongBody(params),
      ua: AI_FREE_UA.sceneSong,
      extraQuery: {
        tagid,
        userid: `${params?.userid ?? cookie.userid ?? 0}`,
        token: `${params?.token || cookie.token || ''}`,
      },
    }),
  );
};

module.exports.buildSceneSongBody = buildSceneSongBody;
