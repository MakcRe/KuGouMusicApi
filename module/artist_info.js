const { srcappid } = require('../util');

// 歌手详情（新版 mobiles 接口）
// 对应抓包：GET https://gateway.kugou.com/mobiles/api/v3/singer/info
// 额外返回月/年听众数、mix_intro 富文本简介、身份标签、作品统计等字段
module.exports = (params, useAxios) => {
  const paramsMap = {
    singerid: params?.singerid || params?.id,
    version: params?.version || 1,
    srcappid,
    // 抓包中 clienttime 为毫秒时间戳，覆盖请求库默认的秒级时间戳
    clienttime: Date.now(),
    with_listener_index: params?.with_listener_index ?? 1,
    with_long_intro: params?.with_long_intro ?? 1,
    with_res_tag: params?.with_res_tag ?? 0,
  };

  return useAxios({
    url: '/mobiles/api/v3/singer/info',
    method: 'GET',
    params: paramsMap,
    encryptType: 'web',
    cookie: params?.cookie || {},
  });
};
