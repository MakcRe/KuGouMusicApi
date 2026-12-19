// 歌手歌曲热词
// 对应抓包：POST https://miniyueku.kugou.com/v1/singer/word_freq
// 返回该歌手歌曲歌词中出现频次最高的热词及来源数量
module.exports = (params, useAxios) => {
  const paramsMap = {
    singer_id: params?.singer_id || params?.id,
  };

  return useAxios({
    baseURL: 'https://miniyueku.kugou.com',
    url: '/v1/singer/word_freq',
    method: 'POST',
    params: paramsMap,
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
