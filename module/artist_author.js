const { srcappid } = require('../util');

// 歌手主页详情（含合作歌手、星座、外号、短简介等）
// 对应抓包：POST https://gateway.kugou.com/kmrservicep2/v2/author
// KGFelxoWebFragment 使用 Web 盐值签名，请求体会参与签名；
// 同一接口由 SingerDetailFragment 发出，使用 Android 盐值签名同样支持。
module.exports = (params, useAxios) => {
  const rawIds = params?.id ?? params?.author_id ?? '';
  const authorIds = Array.isArray(rawIds) ? rawIds : String(rawIds).split(',');
  const data = {
    data: authorIds.map((id) => ({ author_id: String(id) })),
    query: params?.query || 'authorPage',
  };

  const userid = params?.userid ?? params?.cookie?.userid;
  const paramsMap = { srcappid };
  if (userid) paramsMap.userid = userid;

  return useAxios({
    url: '/kmrservicep2/v2/author',
    method: 'POST',
    params: paramsMap,
    data,
    encryptType: 'web',
    cookie: params?.cookie || {},
  });
};
