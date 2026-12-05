/**
 * 概念版 - AI 免费听（红心Radio / 小众Radio 取歌）
 *
 * 场景面板里的「红心Radio」「小众Radio」在 scene_radio/config 中 tagid 为负值（-1 / -2），
 * 不走 concept_scene_song（返回 39950），而是复用酷狗「私人FM」接口：
 *   POST https://gateway.kugou.com/persnfm.service/v2/personal_recommend
 *
 * 两种场景的区别只在请求体的 `mode`（两者均抓包确认）：
 *   - 红心Radio → `mode=normal`；
 *   - 小众Radio → `mode=small`。
 *
 * 取歌是一个有会话的流程（抓包实测；客户端代码里这两个场景不走列表的 scenePrefetch，
 * 日志 `scenePrefetch skip legacy`）：
 *   - 进入场景先发 `action=login`，返回首批歌曲（实测 5 首）；
 *   - 之后每次切歌发 `action=play`，带上上一首的 `hash`/`songid`/`playtime` 与本地剩余数
 *     `remain_songcnt`，服务端只在剩余不足时才在响应里补歌（实测剩余 4 会补 5 首、5 与 8 不补）；
 *   - 红心 → 小众 切换时（抓包实测）客户端不重新 `login`，只是后续 `play` 的 `mode` 改变，
 *     已排队的旧歌曲先播完，新模式的歌曲从下一次补歌开始出现。
 *
 * 与 ai_free_scene_song 的差异：
 * - 身份仍是概念版（appid=3116、clientver=11621），query 为免费听公共 6 参数；
 * - 客户端把请求体 gzip 后以 octet-stream 发送，并带 `u_info` 与 `KG-*` 头；实测均非必需：
 *   明文 JSON + 请求体内的 `token` 即可，签名算法与其它免费听接口相同；
 * - 响应 `data.song_list[]` 是私人FM 的完整歌曲对象（`hash`/`songname`/`singerinfo[]`/
 *   `album_id`/`relate_goods[]`…），每首带 `tracker_info{auth,module_id,open_time}`
 *   （`auth` 每首不同，`open_time` 同一批次相同），即免费听的播放票据
 *   （概念版身份下 `module_id=52`，与 App 播放请求一致；标准版身份为 11）；
 * - 没有 `page`/`is_end`，是否补歌由服务端按 `remain_songcnt` 决定。
 *
 * 不带 `token` 时服务端仍会返回歌曲，但那是未登录的通用推荐（`pay_type`/`privilege` 为 0），
 * 不是个性化结果。
 *
 * @param {Object} params
 * @param {'normal'|'small'} [params.mode] - normal=红心Radio（默认），small=小众Radio
 * @param {'login'|'play'} [params.action] - 默认 login
 * @param {number} [params.remain_songcnt] - 本地剩余未播放数，默认 0
 * @param {string} [params.hash] - action=play 时上一首的 hash（实测传歌曲主 hash 小写即可）
 * @param {string|number} [params.songid] - action=play 时上一首的 songid
 * @param {number} [params.playtime] - action=play 时上一首的播放秒数
 * @param {boolean} [params.is_overplay] - 为真时上送 is_overplay=1，否则不上送该字段
 * @param {string} [params.cur_mark] - 上一批响应的 data.cur_mark
 * @param {number} [params.vipType] - VIP 类型，默认取 cookie.vip_type
 * @param {number} [params.song_pool_id] - 歌曲池 ID，默认 0
 * @param {Object} [params.cookie] - 登录态（userid / token）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { AI_FREE_UA, buildAiFreeRequest, buildRadioBody } = require('./_ai_free_listen_common');

module.exports = (params, useAxios) => {
  // 请求体的 key 由 clienttime 派生，必须与 query 用同一个时间戳
  const clienttime = Math.floor(Date.now() / 1000);
  return useAxios(
    buildAiFreeRequest(params, {
      path: '/persnfm.service/v2/personal_recommend',
      method: 'POST',
      body: buildRadioBody(params, clienttime),
      ua: AI_FREE_UA.radio,
      clienttime,
    }),
  );
};
