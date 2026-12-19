const { srcappid } = require('../util');

// 酷狗音乐指数-历史趋势
// 对应抓包：GET https://gateway.kugou.com/count/v1/audio/exponent
// 返回歌曲指数按天变化的历史趋势数据（Web 签名）
module.exports = (params, useAxios) => {
  const userid = params?.userid ?? params?.cookie?.userid;
  const paramsMap = {
    mixsongid: params?.mixsongid || params?.album_audio_id,
    lastday: Number(params?.lastday) || 30,
    srcappid,
  };

  if (userid) {
    paramsMap.userid = userid;
    paramsMap.user_id = userid;
  }

  return useAxios({
    url: '/count/v1/audio/exponent',
    method: 'GET',
    params: paramsMap,
    encryptType: 'web',
    cookie: params?.cookie || {},
  });
};
