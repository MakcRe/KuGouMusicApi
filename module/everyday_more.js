// module/everyday_more.js → /everyday/more
module.exports = (params, useAxios) => {
  return useAxios({
    url: '/everyday/api/v1/more',
    encryptType: 'android',
    method: 'POST',
    data: { platform: params.platform || 'ios' },
    cookie: params?.cookie || {},
    headers: { 'x-router': 'everydayrec.service.kugou.com' },
  });
};