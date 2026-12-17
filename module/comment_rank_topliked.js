// 歌曲评论-点赞排行列表
const { buildCommentRankConfig } = require('./_comment_rank_common')

module.exports = (params, useAxios) => useAxios(buildCommentRankConfig(params, '/r/v1/rank/topliked'))
