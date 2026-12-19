// 酷狗音乐指数-基础数据
// 对应抓包：GET https://gateway.kugou.com/count/v1/rank_audio/exponent
// 返回歌曲指数、指数排名、累计听众等基础数据
module.exports = (params, useAxios) => {
  const paramsMap = {
    mixsongid: params?.mixsongid || params?.album_audio_id,
    scid: params?.scid ?? 0,
  };

  return useAxios({
    url: '/count/v1/rank_audio/exponent',
    method: 'GET',
    params: paramsMap,
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
