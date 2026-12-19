// 歌手记忆-歌曲详细列表（分页）
// 对应抓包：GET https://gateway.kugou.com/lstatistics2/v1/singer_memory/listened
// 需登录态，返回指定歌手的歌曲列表及当前账号的 listened 标记
module.exports = (params, useAxios) => {
  const paramsMap = {
    singer_id: params?.singer_id || params?.id,
    page: Number(params?.page) || 1,
    page_size: Number(params?.page_size ?? params?.pagesize) || 50,
  };

  return useAxios({
    url: '/lstatistics2/v1/singer_memory/listened',
    method: 'GET',
    params: paramsMap,
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
