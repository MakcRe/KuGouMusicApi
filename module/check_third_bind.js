// ============================================================
// 查询第三方账号绑定状态 —— 对应官方 H5 安全验证页 apiService.checkThirdBind
//
// 使用场景：
//   绑定第三方（/bind/openplat/verify）返回 error_code=30710（第三方账号已绑定
//   其他酷狗账号）时，调用本接口查询冲突账号信息（时长、歌曲数等），用于提示用户。
//
// 请求体（H5 原文逻辑，明文无信封）：
//   { plat, access_token, openid, userid, token, partnerid, type: 2,
//     third_appid?, third_code? }
// partnerid：1 = QQ，36 = 微信
// ============================================================
module.exports = (params, useAxios) => {
  const partnerid = Number(params?.partnerid || 1); // 1=QQ 36=微信
  const plat = Number(params?.plat || 1); // 1=安卓 2=iOS
  const userid = Number(params?.userid || params?.cookie?.userid || '0');

  const dataMap = {
    plat,
    access_token: params?.access_token || '-',
    openid: params?.openid || '-',
    userid,
    token: params?.token || params?.cookie?.token || '',
    partnerid,
    type: 2,
  };
  if (params?.third_appid) dataMap.third_appid = params.third_appid;
  if (params?.third_code) dataMap.third_code = params.third_code;

  return useAxios({
    baseURL: 'https://userinfoservice.kugou.com',
    url: '/v2/check_third_bind',
    encryptType: 'android',
    method: 'POST',
    data: dataMap,
    cookie: params?.cookie || {},
  });
};
