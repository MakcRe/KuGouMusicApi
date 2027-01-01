// 听歌报告 · 月度推荐歌单（activity.kugou.com 报告页同款）
// 抓包还原：GET https://gateway.kugou.com/inventory2018/v1/user_monthly/get_recommend_song_sheet_v2
//   ?ym=2611&userid=xxx&token=xxx（其余为公共参数 + android signature）
// 返回该月推荐歌曲列表与听歌人群类型（如 type: "white_collar"）。需要登录（token）。
module.exports = (params, useAxios) => {
  const ym = String(params?.ym || params?.month || '').replace(/[^0-9]/g, '');
  if (!/^\d{4}$/.test(ym)) {
    return Promise.reject({ status: 400, body: { status: 0, msg: 'ym 参数必须为 yyMM（如 2611）' }, cookie: [] });
  }

  return useAxios({
    url: '/inventory2018/v1/user_monthly/get_recommend_song_sheet_v2',
    method: 'GET',
    // token/userid 以 URL 参数传递（与官方报告 H5 抓包一致），cookie 兜底
    params: { ym } ,
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
