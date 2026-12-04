const { signParamsKey, appid, clientver } = require('../util');

// 查询串里的数组/对象是 JSON 字符串，JSON 请求体里则直接是数组/对象，这里统一还原
const parseJSONParam = (value) => {
  if (typeof value !== 'string') return value;
  try {
    return JSON.parse(value);
  } catch {
    return value;
  }
};

module.exports = (params, useAxios) => {
  const userid = params?.cookie?.userid || params?.userid || 0;
  const token = params?.cookie?.token || params?.token || 0;
  const vip_type = params?.cookie?.vip_type || params?.vipType || 0;
  const dateTime = Date.now();

  const hashLikeList = parseJSONParam(params?.hash_like_list);
  const clientPlaylist = parseJSONParam(params?.client_playlist);
  const fixPlaylist = parseJSONParam(params?.fix_playlist);
  const recommendSource = parseJSONParam(params?.recommend_source);
  const blackSingerid = parseJSONParam(params?.black_singerid);

  const dataMap = {
    appid,
    clienttime: dateTime,
    mid: params?.cookie?.KUGOU_API_MID,
    action: params?.action || 'play',
    recommend_source_locked: params?.recommend_source_locked ?? 0,
    song_pool_id: Number(params?.song_pool_id || 0),
    callerid: params?.callerid ?? 0,
    m_type: Number(params?.m_type ?? 1),
    platform: params?.platform || 'ios',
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
  if (vip_type) dataMap['vip_type'] = vip_type;

  if (params?.hash) dataMap['hash'] = params.hash;
  if (params?.songid) dataMap['songid'] = params.songid;
  if (params?.playtime) dataMap['playtime'] = params.playtime;
  if (params?.cur_mark) dataMap['cur_mark'] = params.cur_mark;

  // App 端同步态/会员字段：仅在调用方显式传入时上报，保持既有请求体不变
  if (params?.uuid) dataMap['uuid'] = params.uuid;
  if (params?.u_info) dataMap['u_info'] = params.u_info;
  if (params?.vip_flags !== undefined) dataMap['vip_flags'] = Number(params.vip_flags);
  if (params?.playlist_ver !== undefined) dataMap['playlist_ver'] = Number(params.playlist_ver);
  if (params?.mark_list !== undefined) dataMap['mark_list'] = params.mark_list;
  if (hashLikeList !== undefined) {
    dataMap['hash_like_list'] = Array.isArray(hashLikeList) ? hashLikeList.join('-') : hashLikeList;
  }
  if (params?.active_swtich || params?.active_switch) {
    dataMap['active_swtich'] = params.active_swtich || params.active_switch;
  }
  // App 首次拉取时会带上一次响应里的 sync_point
  if (dataMap.action === 'login' && Number(params?.new_sync_point) > 0) {
    dataMap['new_sync_point'] = Number(params.new_sync_point);
  }
  // 电台频道场景
  if (Number(params?.is_channel) === 1) dataMap['is_channel'] = 1;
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
