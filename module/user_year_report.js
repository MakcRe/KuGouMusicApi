// 年度听歌报告数据（activity.kugou.com 年度报告 H5 数据源，biz=v2026 即 2026 年度报告）
// 抓包还原：GET https://gateway.kugou.com/inventory2018/v1/user_year/get_data
//   ?userid=xxx&token=xxx&clienttoken=<同token>&kugouid=<同userid>&biz=v2026&key=
// 返回 year_data：365天听歌日历、歌手榜、5年歌手/风格趋势、歌词意象、周/小时画像、
// 城市、季节、创作者数据、听歌人群等约 100 个字段。需要登录（token）。
module.exports = (params, useAxios) => {
  const year = String(params?.year || params?.biz || '1970').replace(/[^0-9a-zA-Z]/g, '');
  const biz = /^v\d{4}$/.test(year) ? year : 'v' + year;

  const token = params?.token || params?.cookie?.token || '';
  const userid = String(params?.userid || params?.cookie?.userid || params?.cookie?.kugouid || '');
  if (!token || !userid) {
    return Promise.reject({ status: 400, body: { status: 0, msg: '需要登录（token）与 userid' }, cookie: [] });
  }

  return useAxios({
    url: '/inventory2018/v1/user_year/get_data',
    method: 'GET',
    params: {
      userid,
      token,
      clienttoken: token,
      kugouid: userid,
      biz,
      key: params?.key || '',
    },
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
