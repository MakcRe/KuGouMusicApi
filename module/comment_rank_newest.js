// 歌曲评论-最新评论列表
const { buildCommentRankConfig } = require('./_comment_rank_common')

module.exports = (params, useAxios) => useAxios(buildCommentRankConfig(params, '/r/v1/rank/newest'))
