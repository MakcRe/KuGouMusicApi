// KTV 模式背景视频（批量获取歌曲 MV/背景视频播放信息）
// 对应抓包：POST https://gateway.kugou.com/openapi/v1/batch/audio_mv_play
// 需登录态（请求体携带 userid/token），Android 盐值签名，请求体参与签名
module.exports = (params, useAxios) => {
  const rawIds = params?.album_audio_id ?? params?.album_audio_ids ?? params?.mixsongid ?? '';
  const ids = Array.isArray(rawIds) ? rawIds : String(rawIds).split(',');
  const quality = Number(params?.quality ?? 2);
  const videoId = Number(params?.video_id ?? 0);

  const resource = ids
    .map((id) => String(id).trim())
    .filter(Boolean)
    .map((id) => ({
      album_audio_id: Number.isNaN(Number(id)) ? id : Number(id),
      quality,
      video_id: videoId,
    }));

  const dataMap = {
    userid: Number(params?.userid ?? params?.cookie?.userid) || 0,
    token: params?.token ?? params?.cookie?.token ?? '',
    data: resource,
  };

  return useAxios({
    url: '/openapi/v1/batch/audio_mv_play',
    method: 'POST',
    data: dataMap,
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
