// 上传评论图片（需要登录）
// 流程对齐酷狗安卓客户端评论图片上传：
//   1. 使用 bucket=cmtimg 获取 BSS 上传授权；
//   2. 将图片直传 https://bssul.service.kugou.com/v3/upload；
//   3. 返回可直接写入评论 images 字段的图片地址。
// 图片支持通过 imgFile 传 base64/dataURL，或使用 Content-Type: application/octet-stream
// 直接把图片二进制作为请求体传入（服务端会放入 params.data）。
const axios = require('axios');
const { appid, clientver, cryptoMd5, signatureAndroidParams, resolveProxy } = require('../util');

const COMMENT_IMAGE_BUCKET = 'cmtimg';
// 评论图片桶的固定校验密钥（来自安卓客户端评论图片上传流程）
const COMMENT_IMAGE_VERIFY_KEY = '7915f8a960727876';
const AUTH_URL = 'https://gateway.kugou.com/bsstrackercdngz/v1/upload/auth';
const UPLOAD_URL = 'https://bssul.service.kugou.com/v3/upload';
const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const MAX_BASE64_CHARS = Math.ceil(MAX_IMAGE_BYTES / 3) * 4;
const MAX_BASE64_INPUT_CHARS = MAX_BASE64_CHARS + 1024 * 1024;
const BASE64_RE = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
const UPLOAD_UA = `Android15-AndroidPhone-${clientver}-201-0-UploadImageComment-wifi`;

const unixSeconds = () => Math.floor(Date.now() / 1000);

const firstValue = (...values) => values.find((value) => value !== undefined && value !== null && `${value}` !== '');

const fail = (status, msg, errorCode = 1) => {
  throw {
    status,
    body: {
      status: 0,
      error_code: errorCode,
      msg,
    },
    cookie: [],
    headers: {},
  };
};

const getIdentity = (params = {}) => {
  const cookie = params.cookie || {};
  const userid = firstValue(params.userid, cookie.userid, 0);
  const token = firstValue(params.token, cookie.token, '');
  const mid = firstValue(params.mid, cookie.KUGOU_API_MID, '');
  const dfid = firstValue(params.dfid, cookie.dfid, '-');
  const uuid = firstValue(params.uuid, cookie.uuid, '-');
  if (`${userid}` === '0' || !token) {
    fail(401, '请先登录后再上传图片', 401);
  }
  return { userid, token, mid, dfid, uuid };
};

const detectImage = (buffer) => {
  if (!buffer || buffer.length < 12) return null;
  const head = buffer.subarray(0, 12).toString('hex').toLowerCase();
  if (head.startsWith('ffd8ff')) return { ext: 'jpg', mime: 'image/jpeg' };
  if (head.startsWith('89504e47')) return { ext: 'png', mime: 'image/png' };
  if (head.startsWith('52494646') && buffer.subarray(8, 12).toString('latin1') === 'WEBP') {
    return { ext: 'webp', mime: 'image/webp' };
  }
  return null;
};

const decodeImage = (params) => {
  let buffer;
  if (Buffer.isBuffer(params.data)) {
    buffer = params.data;
  } else {
    const raw = typeof params.imgFile === 'string' ? params.imgFile : '';
    if (!raw || raw.length > MAX_BASE64_INPUT_CHARS) fail(400, '图片数据无效');
    const comma = raw.startsWith('data:') ? raw.indexOf(',') : -1;
    if (raw.startsWith('data:') && comma < 0) fail(400, '图片数据无效');
    const base64 = (comma >= 0 ? raw.slice(comma + 1) : raw).replace(/\s/g, '');
    if (!base64 || base64.length > MAX_BASE64_CHARS || base64.length % 4 !== 0 || !BASE64_RE.test(base64)) {
      fail(400, '图片数据无效');
    }
    buffer = Buffer.from(base64, 'base64');
  }
  if (!buffer || buffer.length === 0) fail(400, '图片数据无效');
  if (buffer.length > MAX_IMAGE_BYTES) fail(400, '图片不能超过 10MB');
  const image = detectImage(buffer);
  if (!image) fail(400, '仅支持 JPG、PNG、WebP 图片');
  return { buffer, ...image };
};

const rawRequest = (config) => {
  const proxyConfig = resolveProxy();
  return axios({
    ...config,
    responseType: 'arraybuffer',
    validateStatus: () => true,
    maxRedirects: 0,
    ...(proxyConfig ? { proxy: proxyConfig } : {}),
  });
};

const parseResponse = (response, defaultMessage) => {
  const bytes = Buffer.isBuffer(response.data)
    ? response.data
    : Buffer.from(response.data || '');
  if (response.status < 200 || response.status >= 300) {
    fail(502, `${defaultMessage}（HTTP ${response.status}）`, response.status);
  }
  let json;
  try {
    json = JSON.parse(bytes.toString('utf8'));
  } catch {
    fail(502, defaultMessage);
  }
  const errorCode = json.error_code === undefined || json.error_code === null ? 0 : Number(json.error_code);
  if (Number(json.status) !== 1 || (Number.isFinite(errorCode) && errorCode !== 0)) {
    fail(502, json.message || json.msg || json.error_msg || defaultMessage, errorCode);
  }
  return json;
};

const requestAuthorization = async (identity) => {
  const params = {
    bucket: COMMENT_IMAGE_BUCKET,
    filename: '',
    method: 'POST',
    loginType: '1',
    extranet: '1',
    buVerifyCode: cryptoMd5(`${appid}${COMMENT_IMAGE_BUCKET}${COMMENT_IMAGE_VERIFY_KEY}`),
    userid: identity.userid,
    token: identity.token,
    version: clientver,
    dfid: identity.dfid,
    mid: identity.mid,
    uuid: identity.uuid,
    appid,
    clientver,
    clienttime: String(unixSeconds()),
  };
  params.signature = signatureAndroidParams(params, '');
  const response = await rawRequest({
    method: 'GET',
    url: AUTH_URL,
    params,
    headers: {
      'User-Agent': UPLOAD_UA,
      'KG-RC': '1',
      'KG-Rec': '1',
    },
  });
  const json = parseResponse(response, '获取图片上传授权失败');
  const authorization = json.data && json.data.authorization;
  if (!authorization) fail(502, '获取图片上传授权失败');
  return authorization;
};

const uploadImage = async (identity, image, authorization) => {
  const params = {
    bucket: COMMENT_IMAGE_BUCKET,
    extendname: image.ext,
    authorization,
    use_ext: '1',
    body_empty: '1',
    userid: identity.userid,
    token: identity.token,
    dfid: identity.dfid,
    mid: identity.mid,
    uuid: identity.uuid,
    appid,
    clientver,
    clienttime: String(unixSeconds()),
  };
  params.signature = signatureAndroidParams(params, '');
  const response = await rawRequest({
    method: 'POST',
    url: UPLOAD_URL,
    params,
    headers: {
      Authorization: authorization,
      'Content-Type': 'image/*',
      'Content-Length': String(image.buffer.length),
      'User-Agent': UPLOAD_UA,
      'KG-RC': '1',
      'KG-Rec': '1',
    },
    data: image.buffer,
  });
  const json = parseResponse(response, '图片上传失败');
  const data = json.data || {};
  const bucket = data['x-bss-bucket'];
  const filename = data['x-bss-filename'];
  if (!bucket || !filename) fail(502, '图片上传失败');
  return {
    url: `https://${bucket}bssdl.kugou.com/${filename}`,
    ext: image.ext,
    mime: image.mime,
  };
};

module.exports = async (params = {}) => {
  const identity = getIdentity(params);
  const image = decodeImage(params);
  const authorization = await requestAuthorization(identity);
  const uploaded = await uploadImage(identity, image, authorization);
  return {
    status: 200,
    body: {
      status: 1,
      err_code: 0,
      data: uploaded,
    },
    cookie: [],
    headers: {},
  };
};
