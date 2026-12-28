// 微信 code 换取授权凭证（openid / access_token）
// 供「微信绑定验证」（verify_user_info v_type=18/25/37）等场景使用：
// 1. /login/wx/create 生成酷狗官方微信应用（wx_appid）的授权二维码
// 2. /login/wx/check 轮询扫码状态，405 时返回 wx_code
// 3. 本接口用 wx_code 换取 openid / access_token（与 login_openplat.js 的
//    assetsToken 同一换取通道，openid 与酷狗账号绑定的微信同源）
const axios = require('axios');
const { wx_appid, wx_secret, wx_lite_appid, wx_lite_secret, isLite } = require('../util');

const appid = isLite ? wx_lite_appid : wx_appid;
const secret = isLite ? wx_lite_secret : wx_secret;

module.exports = (params, useAxios) => {
  const answer = { status: 500, body: {}, cookie: [] };
  return new Promise(async (resolve, reject) => {
    try {
      const code = params?.code || '';
      if (!code) {
        answer.status = 502;
        answer.body = { status: 0, msg: '缺少 code（请先通过 /login/wx/create + /login/wx/check 获取 wx_code）' };
        reject(answer);
        return;
      }

      const resp = await axios({
        url: 'https://api.weixin.qq.com/sns/oauth2/access_token',
        method: 'POST',
        params: { secret, appid, code, grant_type: 'authorization_code' },
      });
      const d = resp.data || {};

      if (d.access_token && d.openid) {
        answer.status = 200;
        answer.body = {
          status: 1,
          data: {
            openid: d.openid,
            access_token: d.access_token,
            unionid: d.unionid || '',
            third_appid: appid,
            expires_in: d.expires_in || 7200,
          },
        };
        resolve(answer);
      } else {
        // 40163: code 已使用；40029: code 无效；42002/40125: 凭证问题
        answer.status = 502;
        answer.body = { status: 0, msg: d.errmsg || 'code 换取凭证失败', errcode: d.errcode, data: d };
        reject(answer);
      }
    } catch (error) {
      answer.status = 502;
      answer.body = { status: 0, msg: error };
      reject(answer);
    }
  });
};
