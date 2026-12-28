const { cryptoAesEncrypt, cryptoRSAEncrypt } = require('../util');

// ============================================================
// 绑定第三方账号（QQ / 微信）—— 对应官方 H5 安全验证页 apiService.bindOpenplat
//
// 使用场景：
//   1. get_verify_info 返回 v_type=35（绑定QQ）/ 37（绑定微信）时，先调用本接口
//      完成绑定，再调用 /verify/user/info（不带凭证参数，仅 eventid + v_type）确认；
//   2. 官方 App 内通用的第三方账号绑定通道（updateservice.kugou.com）。
//
// partnerid：1 = QQ，36 = 微信（与登录接口 login_by_openplat 的 partnerid 一致，
//            对应 get_verify_info 返回的 partnerid_map: { qq: 1, wx: 36 }）
//
// 请求体（H5 原文逻辑）：
//   明文: { userid, plat, clienttime_ms, partnerid, third_appid?, third_code? }
//   信封: pk  = RSA({clienttime_ms, key})
//          params = AES({ token, openid?, access_token?, third_code? })
// ============================================================
module.exports = (params, useAxios) => {
  const clienttime_ms = Date.now();
  const partnerid = Number(params?.partnerid || 1); // 1=QQ 36=微信
  const plat = Number(params?.plat || 1); // 1=安卓 2=iOS
  const userid = Number(params?.userid || params?.cookie?.userid || '0');

  // third_appid / third_code：QQ 绑定只需 openid+access_token；
  // 微信绑定时 third_code 为小程序/开放平台授权 code（可选，官方有则传）
  const third_appid = params?.third_appid || '';
  const third_code = params?.third_code || '';
  const openid = params?.openid || '';
  const access_token = params?.access_token || '';

  // 敏感信息进 AES 信封：token（酷狗登录态）+ 第三方凭证
  const envelope = { token: params?.token || params?.cookie?.token || '' };
  if (openid) envelope.openid = openid;
  if (access_token) envelope.access_token = access_token;
  if (third_code) envelope.third_code = third_code;

  const encrypt = cryptoAesEncrypt(envelope);

  const dataMap = {
    userid,
    plat,
    clienttime_ms,
    partnerid,
    pk: cryptoRSAEncrypt({ clienttime_ms, key: encrypt.key }),
    params: encrypt.str,
  };
  if (third_appid) dataMap.third_appid = third_appid;
  if (third_code) dataMap.third_code = third_code;

  return useAxios({
    baseURL: 'https://updateservice.kugou.com',
    url: '/v1/bind_openplat_verify',
    encryptType: 'android',
    method: 'POST',
    data: dataMap,
    cookie: params?.cookie || {},
  });
};
