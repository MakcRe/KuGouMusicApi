// module/user_month_report_combined.js
// 路由：/user/month/report/combined
// 组合：月度听歌报告 + 月度推荐歌单
const monthReport = require('./user_month_report');
const recommendSheet = require('./user_month_recommend_sheet');

// 兼容提取子模块 useAxios 返回的酷狗响应体
function getBody(res) {
  if (!res) return null;
  if (res.body && typeof res.body === 'object') return res.body;
  if (res.errcode !== undefined || res.err_code !== undefined) return res;
  if (res.data && typeof res.data === 'object') return res.data;
  return res;
}

module.exports = async (params, useAxios) => {
  let month = String(params?.month || '').replace(/[^0-9]/g, '');
  let ym = String(params?.ym || '').replace(/[^0-9]/g, '');

  // 互相推导，避免只传一个参数导致子模块 400
  if (/^\d{6}$/.test(month) && !/^\d{4}$/.test(ym)) {
    ym = month.slice(-4);
  } else if (/^\d{4}$/.test(ym) && !/^\d{6}$/.test(month)) {
    month = '20' + ym;
  }

  if (!/^\d{6}$/.test(month) || !/^\d{4}$/.test(ym)) {
    return {
      status: 200,
      body: {
        status: 0,
        errcode: 400,
        errmsg: '参数错误：month 需为 yyyyMM（如 202610），或 ym 需为 yyMM（如 2610）',
        data: null,
      },
      cookie: [],
    };
  }

  const subParams = { ...params, month, ym };

  try {
    const [reportRes, recommendRes] = await Promise.all([
      monthReport(subParams, useAxios),
      recommendSheet(subParams, useAxios),
    ]);

    const reportBody = getBody(reportRes);
    const recommendBody = getBody(recommendRes);

    // 月度报告：errcode === 0
    if (!reportBody || reportBody.errcode !== 0) {
      return {
        status: 200,
        body: {
          status: 0,
          errcode: reportBody?.errcode ?? -1,
          errmsg: reportBody?.errmsg || 'month_report failed',
          data: null,
        },
        cookie: reportRes?.cookie || [],
      };
    }

    // 月度推荐歌单：err_code === 0
    if (!recommendBody || recommendBody.err_code !== 0) {
      return {
        status: 200,
        body: {
          status: 0,
          errcode: recommendBody?.err_code ?? -1,
          errmsg: recommendBody?.err_msg || 'recommend_sheet failed',
          data: null,
        },
        cookie: recommendRes?.cookie || reportRes?.cookie || [],
      };
    }

    const reportData = reportBody.data || {};
    const recommendData = recommendBody.data || {};
    const recommendList = Array.isArray(recommendData.list)
      ? recommendData.list
      : [];

    return {
      status: 200,
      body: {
        status: 1,
        errcode: 0,
        errmsg: '',
        data: {
          // 平铺月度报告字段：兼容 data.user_info / data.rank_style 等直接访问
          ...reportData,
          // 完整月度报告对象
          month_report: reportData,
          // 推荐歌曲
          recommend_songs: recommendList,
          // 推荐人群类型（如 white_collar）
          recommend_type: recommendData.type || 'white_collar',
          // 完整推荐歌单对象
          recommend_sheet: recommendData,
        },
      },
      cookie: recommendRes?.cookie || reportRes?.cookie || [],
    };
  } catch (err) {
    // 子模块参数校验 reject（{ status: 400, body, cookie }）
    if (err && typeof err === 'object' && err.body) {
      return {
        status: 200,
        body: err.body,
        cookie: err.cookie || [],
      };
    }

    return {
      status: 200,
      body: {
        status: 0,
        errcode: -1,
        errmsg: err?.message || 'request failed',
        data: null,
      },
      cookie: [],
    };
  }
};