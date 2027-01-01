const { cryptoAesEncrypt, cryptoRSAEncrypt, qq_appid, qq_lite_appid, wx_appid, wx_lite_appid, isLite } = require('../util');

// ============================================================
// 微信 / QQ 第三方验证（参考酷狗安卓客户端与 H5 安全验证页协议）
//
// v_type 含义（与 issue #206 文档、官方 H5 verify 页一致）：
//   16 登录验证-绑定QQ     24 复验已绑定的QQ    35 风控-绑定QQ
//   18 登录验证-绑定微信    25 复验已绑定的微信   37 风控-绑定微信
//   23 腾讯滑块验证码       32 手机短信验证码     22 活体 34 人脸 38 登录 51 申诉
//
// verify_data 凭证串格式（H5 kg-verify-third-open-plat 组件）：
//   QQ : qq_openid=<openid>;qq_token=<access_token>[;qq_clientid=<third_appid>]
//   微信: wechat_openid=<openid>;wechat_token=<access_token>[;wechat_appid=<third_appid>;wechat_code=<third_code>]
//
// 请求体（H5 apiService.verify_user_info）：
//   明文字段: eventid / userid / platid / v_type / openid / third_appid /
//             verify_data / verifykey / extinfo / sessionid / wasm / i / sid / edt
//   加密字段: pk = RSA({clienttime, key})
//             params = AES({access_token, third_code?, token?, ...})
// ============================================================

// 判定第三方验证类型：返回 'qq' | 'wx' | null
const thirdPlatOf = (v_type) => {
  if ([16, 24, 35].includes(v_type)) return 'qq';
  if ([18, 25, 37].includes(v_type)) return 'wx';
  return null;
};

// 拼装 verify_data 凭证串（与官方 H5 verify 页逐字段一致）
const buildVerifyData = (plat, openid, access_token, third_appid, third_code) => {
  if (plat === 'qq') {
    let str = `qq_openid=${openid};qq_token=${access_token}`;
    if (third_appid) str += `;qq_clientid=${third_appid}`;
    return str;
  }
  let str = `wechat_openid=${openid};wechat_token=${access_token}`;
  // 官方 H5 仅在携带 third_code 时才追加 wechat_appid + wechat_code
  if (third_code) str += `;wechat_appid=${third_appid};wechat_code=${third_code}`;
  return str;
};

// 验证验证码数据
module.exports = (params, useAxios) => {
  const clienttime = Date.now();
  const v_type = Number(params?.v_type || 23);
  const userid = Number(params?.userid || params?.cookie?.userid || '0');
  const thirdPlat = thirdPlatOf(v_type);
  //
  let dataMap = {
    eventid: params?.eventid,
    userid,
    platid: params?.platid || 2,
    v_type,
    wasm: 1,
    i: '',
    sid: decodeURIComponent(params?.sid || ''),
    edt: decodeURIComponent(params?.edt || ''),
  };

  if (v_type === 23) {
    const encrypt = cryptoAesEncrypt({});
    dataMap = {
      ...dataMap,
      verifycode: decodeURIComponent(params?.verifycode || ''),
      pk: cryptoRSAEncrypt({ key: encrypt.key }),
      params: encrypt.str,
    };
  }

  if (v_type === 32) {
    const encrypt = cryptoAesEncrypt({ code: params?.verifycode || '' });
    dataMap = {
      ...dataMap,
      code: decodeURIComponent(params?.verifycode || ''),
      pk: cryptoRSAEncrypt({ key: encrypt.key }),
      params: encrypt.str,
    };
  }

  // ===== 微信 / QQ 第三方验证（v_type 16/18/24/25/35/37） =====
  if (thirdPlat) {
    const openid = params?.openid || '';
    const access_token = params?.access_token || '';
    // third_appid 缺省取官方客户端内置的开放平台 appid
    // （正式版: QQ 205141 / 微信 wx79f2c4418704b4f8；概念版: QQ 101706348 / 微信 wx72b795aca60ad321）
    const third_appid = params?.third_appid || (thirdPlat === 'qq' ? (isLite ? qq_lite_appid : qq_appid) : isLite ? wx_lite_appid : wx_appid);
    const third_code = params?.third_code || '';
    // verify_data 凭证串：未传时按官方格式自动拼装
    const verify_data = decodeURIComponent(params?.verify_data || '') || buildVerifyData(thirdPlat, openid, access_token, third_appid, third_code);

    // 敏感字段放入 AES 加密信封（与 H5 apiService.verify_user_info 一致，仅有值时才放入）：
    // access_token / third_code / token 进信封，openid / third_appid / verify_data 保持明文
    const envelope = {};
    if (access_token) envelope.access_token = access_token;
    if (third_code) envelope.third_code = third_code;
    const kuGouToken = params?.token || params?.cookie?.token || '';
    if (kuGouToken) envelope.token = kuGouToken;
    // 验证会话 ID（get_verify_info 返回的 sessionid）
    const sessionid = params?.sessionid || '';

    const encrypt = cryptoAesEncrypt(envelope);
    dataMap = {
      ...dataMap,
      openid,
      third_appid,
      verify_data,
      pk: cryptoRSAEncrypt({ clienttime, key: encrypt.key }),
      params: encrypt.str,
    };
    if (sessionid) dataMap.sessionid = sessionid;
  }

  return useAxios({
    baseURL: 'https://verifyservice.kugou.com',
    url: '/v4/verify_user_info',
    encryptType: 'android',
    method: 'POST',
    data: dataMap,
    params: { clientver: 11510 },
    cookie: params?.cookie || {},
  });
};
