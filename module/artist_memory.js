// 歌手记忆（听歌足迹）
// 对应抓包：GET https://gateway.kugou.com/lstatistics2/v1/singer_memory
// 需登录态，返回当前账号对指定歌手的听歌统计与歌曲列表
module.exports = (params, useAxios) => {
  const paramsMap = {
    singer_id: params?.singer_id || params?.id,
    page_size: Number(params?.page_size ?? params?.pagesize) || 50,
  };

  return useAxios({
    url: '/lstatistics2/v1/singer_memory',
    method: 'GET',
    params: paramsMap,
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
