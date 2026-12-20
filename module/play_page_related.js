const { srcappid } = require('../util');

// 播放页侧边栏关联数据（歌曲记忆/歌手记忆/勋章/等级/音效推荐等）
// 对应抓包：GET https://gateway.kugou.com/listeningc/play_page_left/v1/related_data
// 需登录态，实测该接口虽由 Android 客户端发出，但签名使用 Web 盐值（Android 盐会报 20006 invalid signature）；
// 抓包中 clienttime 为毫秒时间戳
module.exports = (params, useAxios) => {
  const paramsMap = {
    mixsongid: params?.mixsongid || params?.album_audio_id,
    singerid: params?.singerid || params?.singer_id,
    play_quality: Number(params?.play_quality ?? 1),
    quality_bit_index: Number(params?.quality_bit_index ?? 2),
    sound_eq_id: params?.sound_eq_id ?? 'A1',
    sound_eq_type: Number(params?.sound_eq_type ?? 1),
    plat: Number(params?.plat ?? 1),
    data_type: Number(params?.data_type ?? 0),
    data_ver: Number(params?.data_ver ?? 3),
    system_return_all: Number(params?.system_return_all ?? 1),
    immerse_package_version: Number(params?.immerse_package_version ?? 1),
    change_version3: Number(params?.change_version3 ?? 0),
    change_api_version2: Number(params?.change_api_version2 ?? 0),
    immerse_version1: Number(params?.immerse_version1 ?? 0),
    srcappid,
    // 抓包中 clienttime 为毫秒时间戳，覆盖请求库默认的秒级时间戳
    clienttime: Date.now(),
  };

  // 未传入的参数不能留在 params 中：签名阶段会把 undefined 计入，而 axios 发送时会丢弃，导致签名不一致
  Object.keys(paramsMap).forEach((key) => {
    if (paramsMap[key] === undefined || paramsMap[key] === null) delete paramsMap[key];
  });

  return useAxios({
    url: '/listeningc/play_page_left/v1/related_data',
    method: 'GET',
    params: paramsMap,
    encryptType: 'web',
    cookie: params?.cookie || {},
  });
};
