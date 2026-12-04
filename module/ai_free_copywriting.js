/**
 * 概念版 - AI 免费听（写歌提示文案）
 *
 * 对应「做同款」弹窗的输入框提示语，接口：
 *   GET https://gateway.kugou.com/concepts/v1/ai/copywriting_list
 *
 * 响应 `data.copywriting_list` 为一组提示文案（实网 50 条），客户端 `AIMakeSameStyleDialog`
 * 随机取一条填入输入框；输入框非空时不覆盖，取不到时回退固定文案。
 * 协议层会把结果缓存在进程内，同一次进程生命周期只请求一次。
 *
 * 该接口**只在用户点开「做同款」弹窗时**由客户端发起，页面加载不会请求。
 *
 * @param {Object} params
 * @param {Object} [params.cookie] - 登录态（可不传）
 * @returns {Promise<{status: number, body: Object}>}
 */
const { AI_FREE_UA, buildAiFreeRequest } = require('./_ai_free_listen_common');

module.exports = (params, useAxios) =>
  useAxios(
    buildAiFreeRequest(params, {
      path: '/concepts/v1/ai/copywriting_list',
      method: 'GET',
      ua: AI_FREE_UA.copywriting,
    }),
  );
