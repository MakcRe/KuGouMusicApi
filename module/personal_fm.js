const crypto = require('crypto');
const { signParamsKey, appid, clientver } = require('../util');

// u_info 出自 App libj.so 的 _t（cc::func13 -> f12）：AES-256-CBC/PKCS7 加密 {"token": token} 后转 hex
// key 由 libj.so 静态表 XOR 还原，iv 为另一段静态表；两者均按 UTF-8 取字节，不要按 hex 解码
const U_INFO_KEY = '269b560a2955ee7c8aeeeefaafe136da';
const U_INFO_IV = '6a74a4b145d6a017';

const buildUInfo = (token) => {
  if (!token) return '';
  const cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(U_INFO_KEY, 'utf8'), Buffer.from(U_INFO_IV, 'utf8'));
  return Buffer.concat([cipher.update(JSON.stringify({ token }), 'utf8'), cipher.final()]).toString('hex');
};

// 查询串里的数组/对象是 JSON 字符串，JSON 请求体里则直接是数组/对象，这里统一还原
const parseJSONParam = (value) => {
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

// 查询串参数都是字符串，这里统一转成有限数字；非法值按未传处理，避免 NaN 被 JSON 序列化成 null
const toFiniteNumber = (value) => {
  if (value === undefined || value === null || value === '') return undefined;
  const num = Number(value);
  return Number.isFinite(num) ? num : undefined;
};

module.exports = (params, useAxios) => {
  const userid = params?.cookie?.userid || params?.userid || 0;
  const token = params?.cookie?.token || params?.token || 0;
  // vip_type 显式传入优先，其次取 cookie；空串/null 视为未传
  const hasVipTypeParam = params?.vip_type !== undefined && params?.vip_type !== null && params?.vip_type !== '';
  const vip_type = hasVipTypeParam ? params.vip_type : (params?.cookie?.vip_type ?? params?.vipType ?? 0);
  const platform = params?.platform || 'ios';
  const dateTime = Date.now();

  const hashLikeList = parseJSONParam(params?.hash_like_list);
  const clientPlaylist = parseJSONParam(params?.client_playlist);
  const fixPlaylist = parseJSONParam(params?.fix_playlist);
  const recommendSource = parseJSONParam(params?.recommend_source);
  const blackSingerid = parseJSONParam(params?.black_singerid);
  const vipFlags = toFiniteNumber(params?.vip_flags);
  const playlistVer = toFiniteNumber(params?.playlist_ver);
  const newSyncPoint = toFiniteNumber(params?.new_sync_point);
  // u_info 仅 Android App 需要自动生成；显式传入优先，空串视为未传
  const uInfo = params?.u_info || (platform === 'android' ? buildUInfo(token) : '');

  const dataMap = {
    appid,
    clienttime: dateTime,
    mid: params?.cookie?.KUGOU_API_MID,
    action: params?.action || 'play',
    recommend_source_locked: params?.recommend_source_locked ?? 0,
    song_pool_id: Number(params?.song_pool_id || 0),
    callerid: params?.callerid ?? 0,
    m_type: toFiniteNumber(params?.m_type) ?? 1,
    platform,
    area_code: params?.area_code ?? 1,
    remain_songcnt: Number(params?.remain_songcnt || 0),
    clientver,
    is_overplay: params?.is_overplay ? 1 : 0,
    mode: params?.mode || 'normal',
    fakem: 'ca981cfc583a4c37f28d2d49000013c16a0a',
    key: signParamsKey(dateTime),
  };

  if (userid) {
    dataMap['userid'] = userid;
    dataMap['kguid'] = userid;
  }
  if (token) dataMap['token'] = token;
  if (hasVipTypeParam || vip_type) dataMap['vip_type'] = vip_type;

  if (params?.hash) dataMap['hash'] = params.hash;
  if (params?.songid) dataMap['songid'] = params.songid;
  if (params?.playtime) dataMap['playtime'] = params.playtime;
  if (params?.cur_mark) dataMap['cur_mark'] = params.cur_mark;

  // App 端同步态/会员字段：除自动生成的 u_info 外，仅在调用方显式传入时上报，保持既有请求体不变
  if (params?.uuid) dataMap['uuid'] = params.uuid;
  if (uInfo) dataMap['u_info'] = uInfo;
  if (vipFlags !== undefined) dataMap['vip_flags'] = vipFlags;
  if (playlistVer !== undefined) dataMap['playlist_ver'] = playlistVer;
  if (params?.mark_list !== undefined) dataMap['mark_list'] = params.mark_list;
  if (hashLikeList !== undefined) {
    dataMap['hash_like_list'] = Array.isArray(hashLikeList) ? hashLikeList.join('-') : hashLikeList;
  }
  if (params?.active_swtich || params?.active_switch) {
    dataMap['active_swtich'] = params.active_swtich || params.active_switch;
  }
  // App 首次拉取时会带上一次响应里的 sync_point
  if (dataMap.action === 'login' && newSyncPoint > 0) dataMap['new_sync_point'] = newSyncPoint;
  // 电台频道场景
  if (toFiniteNumber(params?.is_channel) === 1) dataMap['is_channel'] = 1;
  // App 端本地播放队列快照，空数组不上报
  if (Array.isArray(clientPlaylist) && clientPlaylist.length > 0) dataMap['client_playlist'] = clientPlaylist;
  if (Array.isArray(fixPlaylist)) dataMap['fix_playlist'] = fixPlaylist;
  if (Array.isArray(recommendSource)) dataMap['recommend_source'] = recommendSource;
  if (Array.isArray(blackSingerid)) dataMap['black_singerid'] = blackSingerid;

  return useAxios({
    url: '/v2/personal_recommend',
    data: dataMap,
    method: 'post',
    encryptType: 'android',
    cookie: params?.cookie || {},
    headers: { 'x-router': 'persnfm.service.kugou.com' },
  });
};
