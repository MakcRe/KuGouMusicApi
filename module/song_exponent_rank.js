const { srcappid } = require('../util');

// 酷狗音乐指数-榜单数据
// 对应抓包：POST https://gateway.kugou.com/ocean/v6/song/rank_data
// 返回歌曲在各榜单的历史上榜记录、最高排名等信息（Web 签名，请求体参与签名）
module.exports = (params, useAxios) => {
  const userid = params?.userid ?? params?.cookie?.userid;
  const paramsMap = {
    album_audio_id: params?.album_audio_id || params?.mixsongid,
    is_get_all: Number(params?.is_get_all ?? 1),
    srcappid,
  };

  if (userid) {
    paramsMap.userid = userid;
    paramsMap.user_id = userid;
  }

  return useAxios({
    url: '/ocean/v6/song/rank_data',
    method: 'POST',
    params: paramsMap,
    data: { stats_keys: params?.stats_keys || 'song_kg_rank_cn_style' },
    encryptType: 'web',
    cookie: params?.cookie || {},
  });
};
