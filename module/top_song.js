/**
 * 新歌速递（5 个分类 Tab）
 *
 * 对应概念版 App「新歌速递」页面（NewSongPublishMainFragment / NewSongPublishFragment）：
 *   POST https://gateway.kugou.com/musicadservice/container/v1/newsong_publish
 *
 * Tab ↔ rank_id：
 *   全部 = 0，华语 = 21608，欧美 = 28，韩国 = 24045，日本 = 24047
 *
 * 客户端（5.3.21）请求体：
 *   { show_video: 1, filter_original_remarks: 1, user_id, page, pagesize: 100, rank_id, area_code }
 *
 * 分页边界（实测）：
 *   - `page=0` 被服务端归一为第 1 页；
 *   - `page * pagesize > total` 时服务端返回 `data:{}`（空对象，不是空数组），
 *     `error_code` 仍为 0，因此调用方需先判断 `Array.isArray(body.data)` 再遍历；
 *   - `pagesize` 无上限约束，超过 `total` 时按 `total` 截断。
 *
 * @param {Object} params
 * @param {'all'|'chinese'|'eu'|'korea'|'japan'|'全部'|'华语'|'欧美'|'韩国'|'日本'} [params.tab] - 分类 Tab，默认 all
 * @param {number|string} [params.type] - 直接指定 rank_id（兼容旧参数），0/21608/28/24045/24047
 * @param {number} [params.page] - 页码，默认 1
 * @param {number} [params.pagesize] - 每页条数，默认 100
 * @param {string} [params.area_code] - 地区码，默认 '1'
 * @param {number|string} [params.userid] - 用户 ID，默认取 cookie.userid
 * @param {Object} [params.cookie] - 登录态
 */

const TAB_RANK_ID = {
  all: 0,
  全部: 0,
  chinese: 21608,
  华语: 21608,
  eu: 28,
  欧美: 28,
  korea: 24045,
  韩国: 24045,
  japan: 24047,
  日本: 24047,
};

module.exports = (params, useAxios) => {
  // Tab 优先；其次兼容旧参数 type；默认「全部」（rank_id=0）
  const tab = params?.tab;
  const tabRankId = typeof tab === 'string' && Object.prototype.hasOwnProperty.call(TAB_RANK_ID, tab) ? TAB_RANK_ID[tab] : undefined;
  const rawType = params?.type;
  const typeRankId = rawType === undefined || rawType === null || rawType === '' ? undefined : Number(rawType);
  const rank_id = tabRankId ?? (Number.isFinite(typeRankId) ? typeRankId : 0);

  const rawUserId = params?.userid ?? params?.cookie?.userid;
  const user_id = rawUserId === undefined || rawUserId === null || rawUserId === '' ? 0 : rawUserId;

  const dataMap = {
    show_video: 1,
    filter_original_remarks: 1,
    user_id,
    page: Math.max(1, Number(params?.page) || 1),
    pagesize: Math.max(1, Number(params?.pagesize) || 100),
    rank_id,
    area_code: params?.area_code || '1',
  };

  return useAxios({
    url: '/musicadservice/container/v1/newsong_publish',
    encryptType: 'android',
    method: 'POST',
    data: dataMap,
    cookie: params?.cookie || {},
  });
};
