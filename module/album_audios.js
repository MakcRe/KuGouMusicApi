// 专辑详情与歌曲列表（新版聚合接口）
// 对应抓包：GET https://gateway.kugou.com/openapi/v1/union/album/audios
// 一次返回专辑信息（含 album_tags、short_intro_v2、style_tag 等新字段）与歌曲列表
module.exports = (params, useAxios) => {
  const dataMap = {
    album_id: params?.album_id || params?.id,
    page: Number(params?.page) || 1,
    pagesize: Number(params?.pagesize) || 50,
    is_buy: Number(params?.is_buy ?? 0),
    area_code: params?.area_code || 1,
    show_album_info: Number(params?.show_album_info ?? 1),
    show_album_tags: Number(params?.show_album_tags ?? 1),
    show_short_intro_v2: Number(params?.show_short_intro_v2 ?? 1),
    show_dycover: Number(params?.show_dycover ?? 1),
    show_classical_author: Number(params?.show_classical_author ?? 1),
    show_album_audios_timelength: Number(params?.show_album_audios_timelength ?? 1),
    show_awards: Number(params?.show_awards ?? 1),
  };

  return useAxios({
    url: '/openapi/v1/union/album/audios',
    method: 'GET',
    params: dataMap,
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
