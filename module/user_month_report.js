// 听歌报告数据（月度/年度报告 H5 数据源，activity.kugou.com 报告页同款）
// 抓包还原：GET https://gateway.kugou.com/lstatistics2/v1/month_report
//   ?month=202611&userid=xxx&token=xxx（其余为公共参数 + android signature）
// 年度报告页（activity.kugou.com）逐月调用该接口（month=yyyyMM）汇总年度数据。
// 需要登录（token）。
module.exports = (params, useAxios) => {
  const month = String(params?.month || '').replace(/[^0-9]/g, '');
  if (!/^\d{6}$/.test(month)) {
    return Promise.reject({ status: 400, body: { status: 0, msg: 'month 参数必须为 yyyyMM（如 202611）' }, cookie: [] });
  }

  return useAxios({
    url: '/lstatistics2/v1/month_report',
    method: 'GET',
    // token/userid 以 URL 参数传递（与官方报告 H5 抓包一致），cookie 兜底
    params: { month },
    encryptType: 'android',
    cookie: params?.cookie || {},
  });
};
