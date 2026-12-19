// 歌手热词歌曲列表
// 对应抓包：POST https://miniyueku.kugou.com/v1/singer/word_song
// 返回包含指定热词的歌手歌曲列表（分页，pagesize 上限 100）
module.exports = (params, useAxios) => {
  const paramsMap = {
    singer_id: params?.singer_id || params?.id,
    word: params?.word || '',
    page: Number(params?.page) || 1,
    pagesize: Math.min(100, Number(params?.pagesize ?? params?.page_size) || 100),
  };

  return useAxios({
    baseURL: 'https://miniyueku.kugou.com',
    url: '/v1/singer/word_song',
    method: 'POST',
    params: paramsMap,
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
