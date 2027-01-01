# KuGouMusic API

酷狗音乐 NodeJS 版 API

[![](https://img.shields.io/badge/Author-MakcRe-blueviolet?style=for-the-badge '作者')](https://github.com/MakcRe)
![](https://img.shields.io/badge/dynamic/json?label=GitHub%20Followers&style=for-the-badge&query=%24.data.totalSubs&url=https%3A%2F%2Fapi.spencerwoo.com%2Fsubstats%2F%3Fsource%3Dgithub%26queryKey%3DMakcRe&labelColor=282c34&color=181717&logo=github&longCache=true '关注数量')
![](https://img.shields.io/github/stars/MakcRe/KuGouMusicApi.svg?style=for-the-badge&label=Star 'Star数量')
![](https://img.shields.io/github/forks/MakcRe/KuGouMusicApi.svg?style=for-the-badge&label=Fork 'Fork数量')
![](https://img.shields.io/github/issues/MakcRe/KuGouMusicApi.svg?style=for-the-badge&label=Issues 'Issues数量')
![](https://img.shields.io/github/contributors/MakcRe/KuGouMusicApi?style=for-the-badge '贡献者')
![](https://img.shields.io/github/repo-size/MakcRe/KuGouMusicApi?style=for-the-badge&label=files&color=cf8ef4&labelColor=373e4dl '文件大小')
![](https://img.shields.io/github/languages/code-size/MakcRe/KuGouMusicApi?color=blueviolet&style=for-the-badge '代码大小')

[//]: # '<br>'

![](https://img.shields.io/github/package-json/v/MakcRe/KuGouMusicApi?longCache=true&style=for-the-badge)
![](https://img.shields.io/badge/Node-12+-green.svg?longCache=true&style=for-the-badge)
![](https://img.shields.io/badge/License-mit-blue.svg?longCache=true&style=for-the-badge)

## 环境要求

需要 NodeJS 12+ 环境

## 工作原理

跨站请求伪造 (CSRF), 伪造请求头 , 调用官方 API

## 功能特性

1. [`登录`](#登录)
2. [`刷新登录`](#刷新登录)
3. [`发送验证码`](#发送验证码)
4. [`dfid 获取`](#dfid-获取)
5. [`获取用户额外信息`](#获取用户额外信息)
6. [`获取用户 Auth`](#获取用户-auth)
7. [`获取用户 vip 信息`](#获取用户-vip-信息)
8. [`获取用户歌单`](#获取用户歌单)
9. [`获取用户云盘`](#获取用户云盘)
10. [`获取用户云盘音乐 URL`](#获取用户云盘音乐-url)
11. [`获取用户收藏的视频`](#获取用户收藏的视频)
12. [`获取用户喜欢的视频`](#获取用户喜欢的视频)
13. [`获取用户关注列表`](#获取用户关注列表)
14. [`获取用户好友列表`](#获取用户好友列表)
15. [`获取用户粉丝列表`](#获取用户粉丝列表)
16. [`获取访客列表`](#获取访客列表)
17. [`获取用户听歌历史排行`](#获取用户听歌历史排行)
18. [`获取用户最近听歌历史`](#获取用户最近听歌历史)
19. [`获取继续播放信息（对应手机版首页显示继续播放入口）`](#获取继续播放信息（对应手机版首页显示继续播放入口）)
20. [`收藏歌单/新建歌单`](#收藏歌单新建歌单)
21. [`取消收藏歌单/删除歌单`](#取消收藏歌单删除歌单)
22. [`对歌单添加歌曲`](#对歌单添加歌曲)
23. [`对歌单删除歌曲`](#对歌单删除歌曲)
24. [`新碟上架`](#新碟上架)
25. [`专辑信息`](#专辑信息)
26. [`专辑详情`](#专辑详情)
27. [`专辑音乐列表`](#专辑音乐列表)
28. [`专辑动态封面`](#专辑动态封面)
29. [`获取音乐 Auth`](#获取音乐-auth)
30. [`获取音乐 URL`](#获取音乐)
31. [`获取音乐 URL（新版）`](#获取音乐-url新版)
32. [`获取音乐 URL （Auth 版本）`](#获取音乐-url-auth-版本)
33. [`获取音乐 URL （Auth 聚合版本）`](#获取音乐-url-auth-聚合版本)
34. [`获取歌曲高潮部分`](#获取歌曲高潮部分)
35. [`搜索`](#搜索)
36. [`默认搜索关键词`](#默认搜索关键词)
37. [`综合搜索`](#综合搜索)
38. [`热搜列表`](#热搜列表)
39. [`搜索建议`](#搜索建议)
40. [`歌词搜索`](#歌词搜索)
41. [`获取歌词`](#获取歌词)
42. [`歌单分类`](#歌单分类)
43. [`歌单`](#歌单)
44. [`主题歌单`](#主题歌单)
45. [`音效歌单`](#音效歌单)
46. [`获取歌单详情`](#获取歌单详情)
47. [`获取歌单所有歌曲`](#获取歌单所有歌曲)
48. [`获取歌单所有歌曲（新版）`](#获取歌单所有歌曲新版)
49. [`相似歌单`](#相似歌单)
50. [`获取主题歌单所有歌曲`](#获取主题歌单所有歌曲)
51. [`获取主题音乐`](#获取主题音乐)
52. [`获取主题音乐详情`](#获取主题音乐详情)
53. [`歌曲推荐`](#歌曲推荐)
54. [`获取歌手和专辑图片`](#获取歌手和专辑图片)
55. [`获取歌手图片`](#获取歌手图片)
56. [`获取音乐相关信息`](#获取音乐相关信息)
57. [`获取更多音乐版本`](#获取更多音乐版本)
58. [`获取音乐伴奏信息`](#获取音乐伴奏信息)
59. [`获取音乐k歌数量`](#获取音乐-k-歌数量)
60. [`获取音乐详情（含音质能否免 VIP 获取判断）`](#获取音乐详情)
61. [`获取音乐专辑/歌手信息`](#获取音乐专辑/歌手信息)
62. [`私人 FM(对应手机和 pc 端的猜你喜欢)`](#私人-fm对应手机和-pc-端的猜你喜欢)
63. [`banner`](#banner)
64. [`乐库 banner`](#乐库-banner)
65. [`乐库电台`](#乐库电台)
66. [`乐库`](#乐库)
67. [`电台 - 推荐`](#电台-推荐)
68. [`电台`](#电台)
69. [`电台 - 图片`](#电台-图片)
70. [`电台 - 音乐列表`](#电台-音乐列表)
71. [`编辑精选`](#编辑精选)
72. [`编辑精选数据`](#编辑精选数据)
73. [`编辑精选歌单`](#编辑精选歌单)
74. [`编辑精选专区`](#编辑精选专区)
75. [`编辑精选专区详情`](#编辑精选专区详情)
76. [`领取 VIP（需要登陆，该接口为测试接口，仅限概念版使用）`](#领取-vip需要登陆该接口为测试接口仅限概念版使用)
77. [`领取一天 VIP（需要登陆，该接口为测试接口，仅限概念版使用）`](#领取一天-vip需要登陆该接口为测试接口仅限概念版使用)
78. [`获取当月已领取 VIP 天数（需要登陆，该接口为测试接口，仅限概念版使用）`](#获取当月已领取-vip-天数需要登陆该接口为测试接口仅限概念版使用)
79. [`获取已领取 VIP 状态（需要登陆，该接口为测试接口，仅限概念版使用）`](#获取已领取-vip-状态需要登陆该接口为测试接口仅限概念版使用)
80. [`获取歌手列表`](#获取歌手列表)
81. [`获取歌手详情`](#获取歌手详情)
82. [`获取歌手专辑`](#获取歌手专辑)
83. [`获取歌手单曲`](#获取歌手单曲)
84. [`获取歌手 MV`](#获取歌手-MV)
85. [`关注歌手`](#关注歌手)
86. [`取消关注歌手`](#取消关注歌手)
87. [`获取关注歌手新歌`](#获取关注歌手新歌)
88. [`获取视频 url`](#获取视频-ur)
89. [`获取歌曲 MV`](#获取歌曲-MV)
90. [`获取视频相关信息`](#获取视频相关信息)
91. [`获取视频详情`](#获取视频详情)
92. [`新歌速递`](#新歌速递)
93. [`场景音乐列表`](#场景音乐列表)
94. [`场景音乐详情`](#场景音乐详情)
95. [`获取场景音乐讨论区`](#获取场景音乐讨论区)
96. [`获取场景音乐模块 Tag`](#获取场景音乐模块)
97. [`获取场景音乐歌单列表`](#获取场景音乐歌单列表)
98. [`获取场景音乐视频列表`](#获取场景音乐视频列表)
99. [`获取场景音乐音乐列表`](#获取场景音乐音乐列表)
100. [`每日推荐`](#每日推荐)
101. [`历史推荐`](#历史推荐)
102. [`风格推荐`](#风格推荐)
103. [`排行列表`](#排行列表)
104. [`排行榜推荐列表`](#排行榜推荐列表)
105. [`排行榜往期列表`](#排行榜往期列表)
106. [`排行榜信息`](#排行榜信息)
107. [`排行榜歌曲列表`](#排行榜歌曲列表)
108. [`歌曲收藏数`](#歌曲收藏数)
109. [`歌曲评论数`](#歌曲评论数)
110. [`歌曲评论`](#歌曲评论)
111. [`歌曲评论-根据分类返回`](#歌曲评论-根据分类返回)
112. [`歌曲评论-根据热词返回`](#歌曲评论-根据热词返回)
113. [`楼层评论`](#楼层评论)
114. [`歌单评论`](#歌单评论)
115. [`专辑评论`](#专辑评论)
116. [`提交听歌历史`](#提交听歌历史)
117. [`获取服务器时间`](#获取服务器时间)
118. [`刷刷`](#刷刷)
119. [`AI 推荐`](#ai-推荐)
120. [`曲谱 - 获取歌曲曲谱`](#曲谱---获取歌曲曲谱)
121. [`曲谱 - 曲谱排行榜`](#曲谱---曲谱排行榜)
122. [`曲谱 - 曲谱详情`](#曲谱---曲谱详情)
123. [`曲谱 - 曲谱广场`](#曲谱---曲谱广场)
124. [`曲谱 - 曲谱标签`](#曲谱---曲谱标签)
125. [`频道 - 获取用户所有频道`](#频道-获取用户所有频道)
126. [`频道 - 详情`](#频道---详情)
127. [`频道 - 频道安利`](#频道-频道安利)
128. [`频道 - 相似频道`](#频道-相似频道)
129. [`频道 - 订阅`](#频道-订阅)
130. [`频道 - 音乐故事`](#频道-音乐故事)
131. [`频道 - 音乐故事详情`](#频道-音乐故事详情)
132. [`动态 - 最常访问`](#动态-最常访问)
133. [`获取用户公开的音乐`](#获取用户公开的音乐)
134. [`听书 - 每日推荐`](#听书-每日推荐)
135. [`听书 - 排行榜推荐`](#听书-排行榜推荐)
136. [`听书 - VIP 推荐`](#听书-vip-推荐)
137. [`听书 - 每周推荐`](#听书-每周推荐)
138. [`听书 - 专辑详情`](#听书-专辑详情)
139. [`听书 - 专辑音乐列表`](#听书-专辑音乐列表)
140. [`歌曲详情 - 歌曲成绩单`](#歌曲详情-歌曲成绩单)
141. [`歌曲详情 - 歌曲成绩单详情`](#歌曲详情---歌曲成绩单详情)
142. [`听歌识曲`](#听歌识曲)
143. [`获取已购单曲`](#获取已购单曲)
144. [`获取已购专辑`](#获取已购专辑)
145. [`上传音乐到云盘`](#上传音乐到云盘)
146. [`获取听歌等级信息`](#获取听歌等级信息) / [`上报听歌时长`](#上报听歌时长)
147. [`编辑内容黑名单`](#编辑内容黑名单)
148. [`获取内容黑名单`](#获取内容黑名单)
149. [`导入外部歌单`](#导入外部歌单)
150. [`获取歌手单曲（新版）`](#获取歌手单曲新版)
151. [`组队领取VIP - 获取本期活动信息（需要登陆，该接口为测试接口，仅限概念版使用）`](#组队领取-vip---获取本期活动信息需要登陆该接口为测试接口仅限概念版使用)
152. [`组队领取VIP - 获取用户组队信息（需要登陆，该接口为测试接口，仅限概念版使用）`](#组队领取-vip---获取用户组队信息需要登陆该接口为测试接口仅限概念版使用)
153. [`组队领取VIP - 获取用户自己的队伍信息（需要登陆，该接口为测试接口，仅限概念版使用）`](#组队领取-vip---获取用户自己的队伍信息需要登陆该接口为测试接口仅限概念版使用)
154. [`组队领取VIP - 创建用户自己的组队队伍（需要登陆，该接口为测试接口，仅限概念版使用）`](#组队领取-vip---创建用户自己的组队队伍需要登陆该接口为测试接口仅限概念版使用)
155. [`组队领取VIP - 加入组队队伍（需要登陆，该接口为测试接口，仅限概念版使用）`](#组队领取-vip---加入组队队伍需要登陆该接口为测试接口仅限概念版使用)
156. [`音效 - 耳机列表`](#音效---耳机列表)
157. [`音效 - 耳机音效`](#音效---耳机音效)
158. [`音效 - 通用耳机音效`](#音效---通用耳机音效)
159. [`音效 - 明星音效`](#音效---明星音效)
160. [`音效 - 汽车列表`](#音效---汽车列表)
161. [`音效 - 汽车音效`](#音效---汽车音效)
162. [`获取歌曲弹幕`](#获取歌曲弹幕)
163. [`发送歌曲弹幕`](#发送歌曲弹幕)
164. [`获取视频弹幕`](#获取视频弹幕)
165. [`发送视频弹幕`](#发送视频弹幕)
166. [`发送歌曲评论`](#发送歌曲评论)
167. [`发送歌单评论`](#发送歌单评论)
168. [`发送专辑评论`](#发送专辑评论)
169. [`发送楼层评论`](#发送楼层评论)
170. [`批量查询概念版会员产品（YVipInfo）`](#批量查询概念版会员产品yvinfo)
171. [`发送私信`](#发送私信)
172. [`获取私信会话历史`](#获取私信会话历史)
173. [`发现页推荐卡片（批量代理）`](#发现页推荐卡片批量代理)
174. [`发现页单卡片推荐`](#发现页单卡片推荐)
175. [`曲风盲盒·随机心动`](#曲风盲盒随机心动)
176. [`频道推荐（概念版发现页）`](#频道推荐概念版发现页)
177. [`概念版听歌等级榜（含听歌经验倍率）`](#概念版听歌等级榜含听歌经验倍率)
178. [`概念版会员结构查询（v1，含成长值）`](#概念版会员结构查询v1含成长值)
179. [`概念版会员体系与听歌经验倍率速查`](#概念版会员体系与听歌经验倍率速查)
180. [`概念实验室`](#概念实验室)
181. [`长音频推荐（概念版发现页）`](#长音频推荐概念版发现页)
182. [`概念版听歌排行（周榜/总榜）`](#概念版听歌排行周榜总榜)
183. [`概念版听歌排行总数与封面`](#概念版听歌排行总数与封面)
184. [`概念版听歌历史云同步上传`](#概念版听歌历史云同步上传)
185. [`概念版听歌历史云同步拉取`](#概念版听歌历史云同步拉取)
186. [`概念新歌速递`](#概念新歌速递)
187. [`概念版 - AI 免费听（页面）`](#概念版---ai-免费听页面)
188. [`概念版 - 免费听（旧路由，兼容保留）`](#概念版---免费听旧路由兼容保留)
189. [`概念版 - AI 免费听（场景取歌）`](#概念版---ai-免费听场景取歌)
190. [`概念版 - AI 免费听（红心Radio / 小众Radio 取歌）`](#概念版---ai-免费听红心radio--小众radio-取歌)
191. [`歌曲评论-上传评论图片`](#歌曲评论-上传评论图片)
192. [`验证码 - 微信/QQ 第三方验证`](#验证码---微信qq-第三方验证)
193. [`验证码 - 绑定第三方账号`](#验证码---绑定第三方账号)
194. [`验证码 - 查询第三方账号绑定状态`](#验证码---查询第三方账号绑定状态)
195. [`听歌报告 - 月度报告`](#听歌报告---月度报告)
196. [`听歌报告 - 月度推荐`](#听歌报告---月度推荐)
197. [`听歌报告 - 年度报告`](#听歌报告---年度报告)

### 安装

```shell
$ git clone git@github.com:MakcRe/KuGouMusicApi.git
$ cd KuGouMusicApi
$ npm install
```

### 使用接口为概念版

```
$ 复制 .env.example 为 .env，并且把里面的 `platform=''` 改为 `platform=lite`
$ 注意不同版本的平台的 token 是不通用的。
```

### 运行

```shell
$ npm run dev
```

服务器启动默认端口为 3000, 若不想使用 3000 端口 , 可使用以下命令 : Mac/Linux

```shell
$ PORT=4000 npm run dev
```

windows 下使用 git-bash 或者 cmder 等终端执行以下命令 :

```shell
$ set PORT=4000 && npm run dev
```

windows 下使用 PowerShell 终端执行一下命令 :

```shell
$ $Env:PORT=4000; npm run dev
```

服务器启动默认 host 为 localhost,如果需要更改, 可使用以下命令 : Mac/Linux

```shell
$ HOST=127.0.0.1 npm run dev
```

windows 下使用 git-bash 或者 cmder 等终端执行以下命令 :

```shell
$ set HOST=127.0.0.1 && npm run dev
```

## 免责声明

!> 1. 本项目仅供学习使用，请尊重版权，请勿利用此项目从事商业行为及非法用途!

!> 2. 使用本项目的过程中可能会产生版权数据。对于这些版权数据，本项目不拥有它们的所有权。为了避免侵权，使用者务必在 24 小时内清除使用本项目的过程中所产
生的版权数据。

!> 3. 由于使用本项目产生的包括由于本协议或由于使用或无法使用本项目而引起的任何性质的任何直接、间接、特殊、偶然或结果性损害（包括但不限于因商誉损失、停
工、计算机故障或故障引起的损害赔偿，或任何及所有其他商业损害或损失）由使用者负责。

!> 4. **禁止在违反当地法律法规的情况下使用本项目。** 对于使用者在明知或不知当地法律法规不允许的情况下使用本项目所造成的任何违法违规行为由使用者承担，
本项目不承担由此造成的任何直接、间接、特殊、偶然或结果性责任。

!> 5. 音乐平台不易，请尊重版权，支持正版。

!> 6. 本项目仅用于对技术可行性的探索及研究，不接受任何商业（包括但不限于广告等）合作及捐赠。

!> 7. 如果官方音乐平台觉得本项目不妥，可联系本项目更改或移除。

## Vercel 部署

### 操作方法

1. fork 此项目
2. 在 Vercel 官网点击 `New Project`
3. 点击 `Import Git Repository` 并选择你 fork 的此项目并点击 `import`
4. 点击 `PERSONAL ACCOUNT` 的 `select`
5. 直接点 `Continue`
6. 若需要部署版本为概念版（不需要该步骤可以跳过），在 `Environment Variables` 添加 `key` 为 `platform`，`Value (Will Be Encrypted)` 为 `lite` 然后点击
   `Add`
7. `PROJECT NAME`自己填,`FRAMEWORK PRESET` 选 `Other` 然后直接点 `Deploy` 接着等部署完成即可

## 接口文档

### 调用前须知

!> 本项目不提供线上 demo，请不要轻易信任使用他人提供的公开服务，以免发生安全问题,泄露自己的账号和密码

!> 为使用方便,降低门槛, 文档示例接口直接使用了 GET 请求,本项目同时支持 GET/POST 请按实际需求使用 (POST 请求 url 必须添加时间戳,使每次请求 url 不一样,
不然请求会被缓存)

!> 由于接口做了缓存处理 ( 缓存 2 分钟,), 相同的 url 会在两分钟内只向酷狗服务器发一次请求 , 如果遇到不需要缓 存结果的接口 , 可在请求 url 后面加一个时间
戳参数使 url 不同 , 例子 : /personal/fm?timestamp=1691256061923 (请按自己需求改造缓存中间件(app.js)，源码不复杂) 该缓存机制来源
于[Binaryify/NeteaseCloudMusicApi](https://github.com/Binaryify/NeteaseCloudMusicApi)

!> 不要频繁调登录接口,不然可能会被风控,登录状态还存在就不要重复调登录接口

!> 如果是跨域请求 , 请在所有请求带上 xhrFields: { withCredentials: true } (axios 为 withCredentials: true, Fetch API 为 fetch(url, { credentials:
'include' })), 或直接手动传入 cookie。

!> 本项目仅供学习使用,请尊重版权，请勿利用此项目从事商业行为或进行破坏版权行为

!> 文档可能会有缓存 , 如果文档版本和 github 上的版本不一致,请清除缓存再查看

#### 更新记录

26-12-29：新增 `20028 二次验证` 微信/QQ 第三方绑定验证支持：`verify/user/info` 扩展 `v_type` 16/18/24/25/35/37（openid / access_token / third_appid / third_code 走 AES+RSA 加密信封，`verify_data` 凭证串按官方 H5 格式自动拼装）；新增 `验证码 - 绑定第三方账号`（`/bind/openplat/verify`）、`验证码 - 查询第三方账号绑定状态`（`/check/third/bind`，30710 冲突查询）；`login_captcha.html` / `login_captcha_simulate.html` 支持 `v_type_list` 多验证方式选择、微信/QQ 扫码自动获取凭证（新增 `/login/wx/token`；`/login/qq/qr/check` 支持 `only_credentials` 只取凭证不登录）、展示已绑定账号信息与脱敏手机号、验证成功后自动重试登录（`/login` 新增 `verify_data` / `vde` 参数，按官方 SsaDelegate 生成 `VerifyData` 请求头，`vde=1` 时为 `params=<AES>;pk=<RSA>` 加密形式）。新增 `听歌报告` 接口族：`月度报告`（`/user/month/report`，`lstatistics2/v1/month_report`，年度报告 H5 逐月数据源）、`月度推荐`（`/user/month/recommend/sheet`，`inventory2018/v1/user_monthly/get_recommend_song_sheet_v2`，含听歌人群类型）、`年度报告`（`/user/year/report`，`inventory2018/v1/user_year/get_data`，`biz=v2026`，`year_data` 约 100 个字段），均基于官方报告 H5 抓包还原并真实上游验证（需登录）

26-12-13：添加 `概念版智能分类定义`、`概念版智能分类歌曲`、`概念版歌曲封面`、`概念版歌曲扩展信息` 接口（我的收藏 → 智能分类，基于 App `IntelligentFilterDataModel` / `MultiTrackHashCompletionProtocol` 抓包还原；签名已逐条比对真实请求，封面与扩展信息已真实上游验证，分类定义 / 分类歌曲需登录态，带真实账号的成功响应未实测）

26-12-05：新增 `概念版 - AI 免费听（场景取歌）`（`/ai/free/scene/song`）与 `概念版 - AI 免费听（红心Radio / 小众Radio 取歌）`（`/ai/free/radio/song`），补齐免费听页面的场景模式：前者按 `tagid` 取场景歌曲，后者复用私人FM 接口（`mode=normal` / `small`）；基于真机抓包与客户端代码核实，已真实上游验证

26-12-04：新增 `概念版 - AI 免费听（页面）` 接口族（`/ai/free/recommend`、`/ai/free/config`、`/ai/free/scene`、`/ai/free/copywriting`），基于客户端 5.3.21 静态分析 + 真机抓包实证；`概念版 - 免费听`（`/ai/recommend/song`）收敛到同一实现并保留兼容

26-11-30：新增 `概念版听歌排行（周榜/总榜）`、`概念版听歌排行总数与封面`、`概念版听歌历史云同步上传`、`概念版听歌历史云同步拉取` 接口（上传/拉取基于 App `HistoryCloudUploadSongsProtocol` / `HistoryFetchProtocol` 抓包还原，已真实上游验证；与旧 `/playhistory/upload` / `/user/history` 并存）

26-11-29：`概念版听歌等级榜（含听歌经验倍率）` 支持本地构造请求体（还原 H5 页脚本加密），仅需登录态即可调用，无需客户端密文；新增 `rank_type` / `page` / `page_size` 参数，旧密文透传用法保留兼容

26-11-28：添加 `概念版听歌等级榜（含听歌经验倍率）`、`概念版会员结构查询（v1，含成长值）` 接口；新增 `概念版会员体系与听歌经验倍率速查` 说明

26-11-24：`发现页推荐卡片（批量代理）` 支持 `full` 拉全与 `bi_index`/`label`/`album_playlist` 透传；`发现页单卡片推荐` 支持全部 14 张卡片 ID 并透传专用卡参数；修正 `card_size`/`listen` 端点行为说明（`card_size` 超 3 不报错；`listen` 不携带 `card_size`/`card_rank`/`ufeature`，单轮最多 12 个响应）；长音频 `album_playlist` 支持 JSON 字符串

26-11-21：添加 `发现页推荐卡片（批量代理）`、`发现页单卡片推荐`、`曲风盲盒·随机心动`、`频道推荐（概念版发现页）`、`概念实验室`、`长音频推荐（概念版发现页）` 接口；`概念版 - 免费听` 接口支持 `source` 参数

26-09-18：添加 `批量查询概念版会员产品（YVipInfo）` 接口，`歌曲评论` 接口支持 `CMT_VER` 环境变量

26-09-11：添加 `专辑动态封面`（dycover）接口

26-08-25：添加 `音效 - 耳机列表` 、`音效 - 耳机音效`、 `音效 - 通用耳机音效`、`音效 - 明星音效`、`音效 - 汽车列表`、`音效 - 汽车音效` 接口

26-08-25：添加 `概念版 - 免费听` 、`获取用户 Auth`、 `获取音乐 Auth`、`获取音乐 URL （Auth 版本）`、`获取音乐 URL （Auth 聚合版本）` 接口

26-08-17：添加 `编辑内容黑名单`、`获取内容黑名单` 接口

26-08-15：添加 `一起听（音乐室/众乐房）` 接口

26-08-14：`获取社区音效` 接口支持 `sort` 参数排序

26-08-13：添加模块`组队领取VIP`相关接口

26-08-01：添加 `上传音乐到云盘`、`删除用户云盘音乐` 接口

26-05-20：更新曲谱相关接口

25-08-17: 手机登录添加支持多用户登录

25-04-05: 添加 `用户云盘`，`用户云盘 url`, `获取用户收藏视频`，`获取用户喜欢视频` 等接口

25-03-28：添加 `领取一天 VIP`, `获取当月已领取 VIP 天数`, `领取一天 VIP`,`获取已领取 VIP 状态`,`获取音乐 URL（新版）` 等接口

25-03-07：更新单曲搜索接口，更新歌词搜索接口。

25-01-16：添加 `获取继续播放信息` 接口，修复部分老歌在概念版无法获取问题

25-01-11：添加 `关注歌手` `取消关注歌手` `获取关注歌手新歌` 接口

24-08-09：添加 获取更多音乐版本 接口。

24-07-22：添加 `歌曲详情` 接口.

24-07-17: 添加 搜索建议 接口。

24-07-14: 添加 频道、听书等多个接口。

24-07-14: 添加 刷刷、AI 推荐 接口，更新 提交听歌历史 接口。

24-06-30: 添加 获取歌手列表 接口

24-06-25: 添加 默认搜索关键词、获取歌曲 MV、提交听歌历史等接口

24-05-30: 添加曲谱接口

24-05-19: 修复设备平台判断问题，添加 获取用户关注歌手 接口

24-05-14: 添加 楼层评论、歌单评论、专辑评论、热搜列表接口。修复 歌单 接口

24-05-14: 添加 歌曲评论、歌曲评论-根据分类返回、歌曲评论-根据热词返回 接口

24-05-12: 添加支持酷狗概念版登录

24-05-07: 修复热门歌单接口

24-01-17: 添加：排行榜列表接口、排行榜推荐列表接口、排行榜往期列表接口、排行榜信息接口、排行榜歌曲列表接口

24-01-12: 更新私人 FM 接口

24-01-07: 添加 每日推荐、历史推荐、 风格推荐 API 接口

23-12-19: 添加场景音乐相关接口

23-12-18: 添加 收藏歌单，取消收藏歌单，对歌单添加歌曲，对歌单删除歌曲 接口

23-11-10: 添加歌手相关 API、添加视频相关 API

23-10-01: 添加领取 vip 接口

23-08-27: 更新音乐 url 获取

23-08-11: 添加电台 api

23-08-06: 添加缓存机制

23-07-19: 更新酷狗二维码登录

23-06-29: 添加 新歌速递、乐库等多个接口

23-06-28: 添加获取歌手图片接口

23-06-25: 添加 每日主题音乐 获取每日主题音乐详情 歌单 等接口

23-06-23: 修复搜索接口

23-06-23: 添加 搜索、获取歌词等接口

23-06-23: 添加 获取音乐 URL 接口

23-06-23: 更新文档

23-06-23: 添加每日歌曲推荐、专辑详情、专辑音乐列表、新碟上架

23-06-22: 添加支持微信登录、开放接口登录

23-06-22: 添加支持 vercel

23-06-22: 密码登录、验证码登录、扫码登录

### 登录

说明：登录有五个接口使用 `encodeURIComponent`对密码编码或者使用 `POST`请求，避免某些特殊字符无法解析,如#(#在 url 中会被识别为 hash,而不是 query)

不要频繁调登录接口,不然可能会被风控,登录状态还存在就不要重复调登录接口, **不同版本的 token 是不通用的**

#### 1.手机登录

**必选参数：**

`mobile`: 手机号码

`code`: 验证码，使用 [`/captcha/sent`](#发送验证码)接口传入手机号获取验证码,调用此接口传入验证码,可使用验证码登录

**可选参数**

`userid`: 用户 id,当用户存在多个账户是时，必须加上需要登录的用户 id

**接口地址：** `/login/cellphone`

**调用例子：** `/login/cellphone?mobile=xxx&code=xxx`

#### 2. 用户名登录(该登录可能需要验证，不推荐使用)

**必选参数：**

`username`: 用户名

`password`: 密码

**接口地址：** `/login`

**调用例子：** `/login?username=xxx&password=yyy`

#### 3. 微信开放接口登录

说明: 该接口仅用于微信登录，接收微信扫码成功后生成的 `code`。微信与 QQ 的授权参数不通用，QQ 登录请使用 [`/login/qq`](#_4-qq-授权登录)。

**必选参数：**

`code`: 由微信扫码成功后生成

**接口地址：** `/login/openplat`

**调用例子：** `/login/openplat?code=xxx`

#### 4. QQ 授权登录

说明: 该接口仅用于 QQ 登录，接收 QQ 开放平台授权返回的 `openid` 与 `access_token`，并通过酷狗 `login_by_openplat` 换取酷狗登录态。QQ 与微信的授权参数
不通用，不能把微信 `code` 传给该接口，也不能把 QQ 参数传给 `/login/openplat`。

**必选参数：**

`openid`: QQ 授权返回的 openid

`access_token`: QQ 授权返回的 access_token

**接口地址：** `/login/qq`

**调用例子：** `/login/qq?openid=xxx&access_token=yyy`

> QQ 登录的 `openid` 与 `access_token` 需通过 QQ 开放平台授权获取（`openmobile.qq.com/oauth2.0/m_authorize`，client_id 按平台自动选择：概念版
> `101706348`、标准版 `205141`）。`third_appid` 会根据 `platform` 环境变量自动选择。

#### 5. 二维码登录

说明: 二维码登录涉及到 3 个接口,调用务必带上时间戳,防止缓存

##### 1.二维码 key 生成接口

说明: 调用此接口可生成一个 key

**接口地址：** `/login/qr/key`

##### 2.二维码生成接口

说明: 调用此接口传入上一个接口生成的 key 可生成二维码图片的 base64 和二维码信息,可使用 base64 展示图片,或者使用二维码信息内容自行使用第三方二维码生成
库渲染二维码

**必选参数：**

`key`: ,由第一个接口生成

**可选参数：**

`qrimg`: 传入后会额外返回二维码图片 base64 编码

**接口地址：** `/login/qr/create`

**调用例子：** `/login/qr/create?key=xxx`

##### 2.二维码检测扫码状态接口

说明: 轮询此接口可获取二维码扫码状态,0 为二维码过期，1 为等待扫码，2 为待确认，4 为授权登录成功（4 状态码下会返回 token）

**必选参数：**

`key`: ,由第一个接口生成

**接口地址：** `/login/qr/check`

**调用例子：** `/login/qr/check?key=xxx`

##### 3. 二维码授权登录接口

说明: 登陆后调用此接口，授权其他设备登录

**必选参数：**

`qrcode`: 二维码 key，从新设备登录二维码中提取

`cookie`: 含已登录账号的 `token`、`userid`

**可选参数：**

`appid`: 未传时使用服务器当前平台配置的 appid，必须与当前 token 对应平台一致

`plat`: 请求体 plat 字段，默认 `1`，传入 `2` 时使用 `2`

**接口地址：** `/login/qr/authorize`

**调用例子：** `/login/qr/authorize?qrcode=xxx&cookie=token%3Dxxx%3B%20userid%3Dxxx`

#### 6. 微信扫码登录

说明：微信扫码登录涉及到 2 个接口,调用务必带上时间戳,防止缓存。该流程使用微信的 `uuid` / `wx_code`，不适用于 QQ 扫码登录。

##### 1. 二维码生成接口

说明：调用此接口可生成微信的 uuid, 包括二维码 Bae64 和 二维码扫描链接, 注: 该接口请求的接口过多, 会出现返回较慢的情况

**接口地址：** `/login/wx/create`

**调用例子：** `/login/wx/create`

##### 2. 微信二维码检测扫码状态接口

说明：轮询微信接口可获取二维码扫码状态, 408 为等待扫描，404 为已经扫描，403 为拒绝登录，405 为登录成功，402 为已过期(405 状态下登陆完成口会返回
wx_code, 用于开放登陆 [`/login/openplat`](#_3-微信开放接口登录)), 注：该接口有一定延时，不可访问是可以直接到
https://long.open.weixin.qq.com/connect/l/qrconnect?f=json&uuid=xxx 该接口直接请求

**必选参数：**

`uuid`: 由第一个接口生成

**可选参数：**

`timestamp`: 建议传递，否则由于缓存会导致延迟

**接口地址：** `/login/wx/check`

**调用例子：** `/login/wx/check?timestamp=1691256061923&uuid=xxxxxxxxx`

##### 3. 微信 code 换取授权凭证接口

说明：将 `/login/wx/check` 轮询到 405 状态时返回的 `wx_code` 换取微信授权凭证
（`openid` / `access_token` / `third_appid`）。换取使用酷狗官方微信应用
（与官方 App 绑定微信同源，openid 可直接用于微信绑定验证）。

**必选参数：**

`code`：`/login/wx/check` 405 状态返回的 `wx_code`

**接口地址：** `/login/wx/token`

**调用例子：** `/login/wx/token?code=xxxxxxxxx`

> 该凭证可配合 [`/verify/user/info`](#验证码---微信qq-第三方验证)（v_type=18/25/37）使用，
> 浏览器端 `public\login_captcha.html` 已集成「扫码获取凭证（自动填写）」。
> QQ 侧同理：`/login/qq/qr/check` 支持传 `only_credentials=1`，
> 扫码确认后直接返回 `openid` / `access_token` / `third_appid` 而不执行酷狗登录。

#### 7. QQ 扫码登录

说明：QQ 扫码登录涉及 2 个接口，同样是“生成二维码 → 轮询扫码状态 → 换取酷狗登录态”的流程，但 QQ 使用 `qrsig` / `ptqrtoken` / `openid` /
`access_token`，与微信的 `uuid` / `code` 不通用，也不会请求 `long.open.weixin.qq.com`。

##### 1. 二维码生成接口

说明：调用此接口可生成 QQ 扫码登录二维码，返回二维码图片 base64、qrsig、ptqrtoken 等会话信息

**接口地址：** `/login/qq/qr/create`

**调用例子：** `/login/qq/qr/create`

返回参数说明：

- `qrcode`: 二维码图片 base64（可直接用 `<img src="data:image/png;base64,xxx">` 展示）
- `qrsig`: 二维码会话标识
- `ptqrtoken`: qrsig 的 hash33 值
- `pt_login_sig`: QQ 登录签名
- `pt_openlogin_data`: xlogin 完整参数（含 h5sig），轮询扫码状态时需要
- `xlogin_url`: xlogin 接口完整链接（作为轮询请求的 Referer）
- `cookie`: 会话 Cookie

##### 2. QQ 二维码检测扫码状态接口

说明：轮询 QQ `ptqrlogin` 接口可获取二维码扫码状态，扫码成功后会自动完成酷狗账号登录并返回 token

**必选参数：**

`qrsig`: 由第一个接口生成

`ptqrtoken`: 由第一个接口生成

`pt_login_sig`: 由第一个接口生成

`pt_openlogin_data`: 由第一个接口生成，需原样传递，否则扫码成功后可能无法直接获取 `openid` / `access_token`

`xlogin_url`: 由第一个接口生成（作为轮询请求的 Referer）

`cookie`: 由第一个接口生成，需原样传递（包含 QQ 扫码会话 Cookie，如 `qrsig`）

**可选参数：**

`timestamp`: 建议放在 URL query 中传递（包括 POST 请求），否则由于 2 分钟 URL 缓存会导致延迟

**接口地址：** `/login/qq/qr/check`

**调用例子：** 将 `/login/qq/qr/create` 返回的会话字段通过 GET query 原样传入；`pt_openlogin_data`、`xlogin_url`、`cookie` 需 URL 编码：

```text
/login/qq/qr/check?timestamp=1691256061923&qrsig=xxx&ptqrtoken=xxx&pt_login_sig=xxx&pt_openlogin_data=xxx&xlogin_url=xxx&cookie=pt_login_sig%3Dxxx%3B%20qrsig%3Dxxx
```

返回状态说明：

- `wait`: 等待扫码
- `expired`: 二维码已失效，需重新调用 create 生成
- `status: 1`: 登录成功，返回酷狗 token（通过 `/login/qq` 相同流程的 login_by_openplat 换取）

> QQ 扫码登录的 `client_id` 按平台自动选择：概念版 `101706348`、标准版 `205141`。
>
> 流程说明（与酷狗 App 内 QQ 扫码登录一致）：
>
> 1. `m_authorize`（style=qr）→ `xlogin`（获取 pt_login_sig cookie 及 h5sig）→ `ptqrshow`（二维码）
> 2. 轮询 `ptqrlogin`，需携带 `pt_openlogin_data`（xlogin 完整参数）、`login_sig`、`qrsig` cookie
> 3. 扫码成功后直接返回 proxy.htm URL（含 openid + access_token），调用 `login_by_openplat` 换取酷狗 token

> 验证重试说明：登录触发 20028 且完成第三方绑定验证（v_type=16/18/24/25 等）后，
> 重试 `/login` 时请附带 `verify_data`（验证时使用的凭证串）与 `vde` 参数
> （取自 `/get/verify/info` 响应）。服务端会将其生成为官方 SsaDelegate 同款 `VerifyData` 请求头
> （`vde=1` 时为 `params=<AES(verify_data)>;pk=<RSA({clienttime_ms,key})>` 加密形式）随登录请求发送。
> `public\login_captcha.html` 在验证成功后会自动完成该重试。

### 刷新登录

说明 : 调用此接口，可刷新登录状态，可以延长 `token` 过期时间

**可选参数：**

`token`: 登录后获取的 token

`userid`: 用户 id

**接口地址：** `/login/token`

**调用例子：** `/login/token` `/login/token?token=xxx&userid=xxx`

### 发送验证码

说明: 调用此接口 ,传入手机号码, 可发送验证码

**必选参数：**

`mobile`: 手机号码

**接口地址：** `/captcha/sent`

**调用例子：** `/captcha/sent?mobile=xxx`

### dfid 获取

**接口地址：** `/register/dev`

**调用例子：** `/register/dev`

### 获取用户额外信息

说明：登陆后调用此接口，可以获取用户额外信息

**接口地址：** `/user/detail`

### 获取用户 Auth

说明：登陆后调用此接口，可以获取 auth，`/song/auth` 需要获取该接口数据

**接口地址：** `/user/verify`

**返回示例：**

```json
{
  "data": {
    "valid": 1,
    "auth": "xxx:xxx"
  },
  "status": 1,
  "error_code": 0
}
```

### 获取用户 vip 信息

说明：登陆后调用此接口，可以获取用户 vip 信息

**接口地址：** `/user/vip/detail`

### 批量查询概念版会员产品（YVipInfo）

说明：调用此接口 , 可批量查询多个用户（如歌曲评论作者）的概念版会员产品信息（对应概念版 KugouYoung `YVipInfoMemoryManager`），不需要登录即可查询他人

**必选参数：**

`useridlist`：用户 id 列表，最多 20 个，可用数组、逗号/空格分隔的字符串或单个数字（别名：`userids`、`userid_list`）

**可选参数：**

`kugouid`：当前账号 kugouid（别名：`userid`，也可从 cookie 的 `userid` 字段读取）

`clienttoken`：客户端 token（别名：`token`，也可从 cookie 的 `token` 字段读取）

`get_type`：默认 `2`

`busi_type`：业务类型，默认 `concept`

`clientappid`：客户端 appid，默认从 cookie 的 `appid` 字段读取

**接口地址：** `/user/batch/union/vipinfo`

**调用例子：** `/user/batch/union/vipinfo?useridlist=123456789,987654321`

> 该接口用于在评论列表（`/comment/music`）中解析作者的概念版会员信息：可将评论返回的 `kugouyoung` 用户 id 批量传入，从而判断该作者是否为概念版会员。

### 获取用户歌单

说明：登录后调用此接口，可以获取用户的所有创建以及收藏的歌单

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/user/playlist`

**调用例子：** `/user/playlist`

### 获取用户关注列表

说明：登录后调用此接口，可以获取用户的所有关注的歌手/用户

**接口地址：** `/user/follow`

**调用例子：** `/user/follow`

### 关注用户

说明：登录后调用此接口，关注指定酷狗用户（用户中心/新朋友页面的关注按钮，走用户社交关注体系；与 `/artist/follow` 的歌手粉丝体系相互独立，同一账号在两
套体系中的关注关系分开存储、互不影响）

**必选参数：**

`tuid`: 目标用户 id

**可选参数：**

`source`: 关注来源埋点，默认 0（客户端从新朋友页关注时为 23，仅影响统计）

响应 `data.is_friend=1` 表示互相关注；目标已在关注中时返回 `error_code=31702`

**接口地址：** `/user/follow/add`

**调用例子：** `/user/follow/add?tuid=123`

### 取消关注用户

说明：登录后调用此接口，取消对指定酷狗用户的关注

**必选参数：**

`tuid`: 目标用户 id

**可选参数：**

`source`: 来源埋点，默认 0

**接口地址：** `/user/follow/del`

**调用例子：** `/user/follow/del?tuid=123`

### 获取好友列表

说明：登录后调用此接口，获取当前账号的好友列表。

**可选参数：**

`page` / `pagesize`：分页参数（协议支持透传，服务端可能按全量返回）

**接口地址：** `/user/friends`

**调用例子：** `/user/friends`

### 获取粉丝列表

说明：登录后调用此接口，获取当前账号的粉丝列表。

**接口地址：** `/user/fans`

**调用例子：** `/user/fans`

### 获取访客列表

说明：登录后调用此接口，获取主页访客记录

**可选参数：**

`t_userid` / `visit_userid`：要查看的访客归属用户 ID，默认查自己

`page`：页码，默认 1

**接口地址：** `/user/visitors`

**调用例子：** `/user/visitors?t_userid=123`

### 获取私信会话历史

说明：登录后调用此接口，可以获取用户的私信会话历史

`id`: 需要获取用户消息的 userid，按普通会话构造 tag（`chat:对方uid_自己uid`）

`tag`: 直接指定会话标识（传 tag 时忽略 id）。普通会话为 `chat:对方uid_自己uid`；官方系统会话（如账号安全小助手）为 `mchat:官方uid`，例如
`mchat:1270119904`；互动通知分类（与消息中心分类页同源）：`fans`=新增粉丝、`visitremind`=主页访客、`comments`=评论、`star`=获赞、`tome`=@我、`kgift`=
礼物

`pagesize `: 每页页数, 默认为 30

`maxid`: 翻页游标，默认 0（从最新开始）

**接口地址：** `/user/follow/message`

**调用例子：** `/user/follow/message?id=123` 或 `/user/follow/message?tag=mchat:1270119904`

### 发送私信

说明：调用此接口，向指定酷狗用户发送一条私信，支持文本、图片、表情。

陌生人限流：对方未关注且未回复前，最多可发送 3 条打招呼消息

- 额度内：`errcode=0`，正常返回 `data.msgid`；发送第 1、3 条时响应会带 `tip_content` 额度提醒，但消息仍送达
- 超限后：`errcode=3006`、`status=0`，`error` 为"需要对方关注或回复后才能恢复正常聊天"，消息被拒绝
- 对方关注或回复后会话立即解锁，恢复后响应不再携带 `tip_content`

**必选参数（二选一）：**

`tuid`：目标用户酷狗 id，首次给对方发消息时使用

`tag`：会话标识，形如 `chat:对方uid_自己uid`，已建立会话后回信用（首次发送成功后响应会返回该值）

**文本消息（msgtype=201，默认）：**

`alert`：文本内容，必填

**图片消息（msgtype=202）：** 以下两种方式二选一

- 方式一（已上传的图片）：传 `url`（酷狗 BSS 图片地址，形如 `http://imagemsg.bssdl.kugou.com/xxx.jpg`）。也可传任意第三方图片直链，服务端不校验 url 域
  名、原样存储下发；客户端能否正常显示取决于其对格式/协议的支持，可选 `width`/`height`
- 方式二（本地图片自动上传）：通过二进制请求体传入图片（`Content-Type: application/octet-stream`，编程式调用时为 `data` Buffer），或 `imgFile` 传
  base64/dataURL 字符串。模块自动执行「获取上传授权 → 直传 bssul 对象存储 → 回填 url」流程后发送

图片可选参数：`isOriginal` 是否原图（原图走 bssdlbig 下载域名）、`originalSize` 原图字节数、`extendname` 扩展名（默认 jpg）

**表情消息（msgtype=205）：**

`url`：表情图片地址（必填）；`thumbUrl`：缩略图地址（必填）。表情为平台现成资源，无需上传

**通用可选参数：**

`nickname`：发送者昵称，仅展示用

`source`：发送来源，默认 0；5 为群聊场景，需配合 `groupid`

`groupid`：群 id，仅 `source=5` 时需要

`fakeid`：官方助手/机器人会话身份 id，从收到的消息中原样回传

`retry`：重发标记，传 `true` 时请求体携带 `retry: 1`

**接口地址：** `/user/follow/chat`

**调用例子：**

```bash
# 首次给用户 123 发送文本私信
curl -X POST http://127.0.0.1:3000/user/follow/chat \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","tuid":123,"alert":"你好"}'

# 已建立会话后使用 tag 回信
curl -X POST http://127.0.0.1:3000/user/follow/chat \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","tag":"chat:123_456","alert":"收到"}'

# 发送表情
curl -X POST http://127.0.0.1:3000/user/follow/chat \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","tuid":123,"msgtype":205,"url":"表情地址","thumbUrl":"缩略图地址"}'

# 发送本地图片（二进制直传）
curl -X POST "http://127.0.0.1:3000/user/follow/chat?cookie=token%3Dxxx%3Buserid%3Dxxx&tuid=123&msgtype=202" \
  -H 'Content-Type: application/octet-stream' \
  --data-binary @/path/to/image.jpg
```

### 获取用户云盘

说明：登录后调用此接口可以获取用户上传到云盘的音乐（需要登录）

**可选参数**

`page `: 页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/user/cloud`

**调用例子：** `/user/cloud`

### 获取用户云盘音乐 URL

说明：登录后调用此接口可以获取用户上传到云盘的音乐 URL，部分可以直接用 `/song/url` 直接获取 URL（需要登录，目前获取到的文件大小都约为 10M 左右）

**必选参数：**

`hash`: 音乐 hash

**可选参数：**

`album_id`: 专辑 id

`name`: 云盘音乐名称

`album_audio_id`：专辑音频 id

**接口地址：** `/user/cloud/url`

**调用例子：** `/user/cloud/url`

### 删除用户云盘音乐

说明：登录后调用此接口可以删除用户云盘中的音乐（需要登录）

**必选参数：**

`fileid`: 云盘文件 ID（列表接口返回的 `kv_id`），多个可用逗号分隔；也可使用 `fileids` 传数组

**可选参数：**

`clientver`: 覆盖客户端版本号，默认使用当前平台配置

`appid`: 覆盖 appid，默认使用当前平台配置

`kv_id`: `fileid` 别名

`album_audio_id`: 专辑音频 ID（列表接口返回的 `album_audio_id`），多个可用逗号分隔；也可使用 `album_audio_ids` 传数组

**接口地址：** `/user/cloud/del`

**调用例子：** `/user/cloud/del?fileid=1&album_audio_id=123`

### 云盘上传前曲库匹配

说明：登录后调用此接口可以根据文件 hash 匹配曲库信息，用于上传前获取 `hash_std`、`audio_id`、`album_audio_id`

**必选参数：**

`hash`: 文件 hash（即文件 MD5），多个可用逗号分隔；也可通过请求体传入文件二进制数据自动计算

**可选参数：**

`album_audio_id`: 专辑音频 ID，已有时可辅助匹配，多个可用逗号分隔；也可使用 `album_audio_ids` 传数组

`clientver`: 覆盖客户端版本号，默认使用当前平台配置

`appid`: 覆盖 appid，默认使用当前平台配置

**接口地址：** `/user/cloud/match`

**调用例子：** `/user/cloud/match?hash=e1fe087ba28766b8c95239487a0e46dc`

### 上传音乐到云盘

说明：登录后调用此接口可以将音乐文件上传到用户云盘，需通过请求体传入文件二进制数据（`Content-Type: application/octet-stream`）  
默认会先根据文件 hash 调用曲库匹配接口，并将匹配到的 `hash_std`、`audio_id`、`album_audio_id` 写入云盘；手动传入这些参数时会优先使用手动值

**必选参数：**

无

**可选参数：**

`filename`: 文件 hash（即文件 MD5），默认自动计算

`extendname`: 文件扩展名，默认为 `mp3`（自动去掉点号）

`name`: 云盘音乐显示名称，默认格式为 `歌手名 - MD5.扩展名`

`author_name`: 歌手名

`hash_std`: 曲库标准 hash，默认自动匹配

`audio_id`: 音频 id，默认为 0

`album_audio_id`: 专辑音频 id，默认为 0

`auto_match`: 是否自动匹配曲库，默认 `1`；传 `0`、`false` 或 `no` 可关闭

**接口地址：** `/user/cloud/upload`

**调用例子：** `/user/cloud/upload`

### 获取用户收藏的视频

说明：登录后调用此接口可以获取用户收藏的视频（需要登录）

**可选参数**

`page `: 页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/user/video/collect`

**调用例子：** `/user/video/collect`

### 获取用户喜欢的视频

说明：登录后调用此接口可以获取用户喜欢的视频（需要登录）

**可选参数**

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/user/video/love`

**调用例子：** `/user/video/love`

### 获取用户听歌历史排行

说明：登录后调用此接口，可以获取用户听歌历史排行

**可选参数：**

`type`：0 为获取最近一周前 120 首歌曲，1：获取全部累计前 120 首歌曲

**接口地址：** `/user/listen`

**调用例子：** `/user/listen`

### 获取用户最近听歌历史

说明：登录后调用此接口，可以近期的听歌历史记录(需要登陆)

**可选参数：**

`bp`: 可以更加上一次返回值传入

**接口地址：** `/user/history`

**调用例子：** `/user/history`

### 获取听歌偏好设置

说明：登录后调用此接口，可以获取用户的听歌偏好设置（性别、年龄段、语言、风格等）

**可选参数：**

`token`: 登录令牌（也可通过 cookie、request body 传递）

**接口地址：** `/user/preference`

**调用例子：** `/user/preference`

**返回示例：**

```json
{
  "error_code": 0,
  "errmsg": "",
  "data": {
    "age": "2",
    "gender": "2",
    "lang": "{\"1\":100}",
    "style": "{\"1\":100,\"3\":50}",
    "mode": "",
    "song_lang": "",
    "song_style": "",
    "wish_taglist": "",
    "inactive_taglist": "",
    "inactive_singerlist": "",
    "stylerec_taglist": "",
    "taskcenter_conf": "",
    "android_info": ""
  },
  "status": 1
}
```

其中 `lang`/`style` 为基础偏好 JSON 字符串；`song_lang` 为推荐强度 JSON 字符串，格式为 `{标签id:权重}`，**50 为默认强度，低于 50 减少推荐，高于 50 加
大推荐，0 屏蔽**。两组字段的标签 ID 独立，不应互相转换；`gender`/`age` 为单个 id 字符串。

### 更新听歌偏好设置

说明：登录后调用此接口，可以更新用户的听歌偏好设置。更新字段：`gender`/`age` 直接传 id，`lang`/`style`/`song_lang` 传 JSON 字符串（URL 传递时注意将
`{`、`"` 编码，或改放 request body）。传空字符串可清除对应项。

**可选参数：**（至少提供一项）

`mode`: 推荐模式，`0` 默认、`1` 熟悉、`2` 尝鲜

`gender`: 性别 id

`age`: 年龄段 id

`lang`: 语言偏好 JSON 字符串

`style`: 风格偏好 JSON 字符串

`song_lang`: 推荐强度 JSON 字符串，权重为 0–100（0 屏蔽、50 默认、100 加大）。标签：`L1` 国语、`L2` 英语、`L5` 粤语、`L4` 韩语、`L3` 日语、`L6` 纯音乐
、`S9` DJ、`T1` 翻唱、`N2` 现场、`S28` AI 歌曲。

推荐模式及强度标签依据[酷狗官方偏好页面](https://h5.kugou.com/settings/v-3e4978eb/index.html)。语种不可全部屏蔽；加大 DJ 强度时不可同时屏蔽翻唱。

`stylerec_taglist`: 推荐风格标签

`wish_taglist`: 想要听的标签

`inactive_taglist`: 不想听的标签

`inactive_singerlist`: 不想听的歌手

**接口地址：** `/user/preference/update`

**调用例子：** （设置：男 + 90 后 + 国语 + 流行）

```
/user/preference/update?gender=2&age=2&lang={"1":100}&style={"1":100}
```

URL 编码写法：`/user/preference/update?gender=2&age=2&lang=%7B%221%22%3A100%7D&style=%7B%221%22%3A100%7D`

清除某字段：`/user/preference/update?lang=` （空字符串）

**字段取值表（标准版安卓客户端）：**

性别 `gender`:

| id  | 含义 |
| --- | ---- |
| 1   | 女   |
| 2   | 男   |

年龄段 `age`:

| id  | 含义  | id  | 含义  |
| --- | ----- | --- | ----- |
| 0   | 其它  | 9   | 85 后 |
| 1   | 00 后 | 10  | 75 后 |
| 2   | 90 后 | 11  | 65 后 |
| 3   | 80 后 | 12  | 60 后 |
| 4   | 70 后 | 6   | 10 后 |
| 7   | 05 后 | 8   | 95 后 |

语言 `lang`:

| id  | 含义 | id  | 含义     |
| --- | ---- | --- | -------- |
| 1   | 国语 | 9   | 意大利语 |
| 2   | 粤语 | 11  | 葡萄牙语 |
| 4   | 英语 | 13  | 俄语     |
| 5   | 日语 | 18  | 小语种   |
| 6   | 韩语 | 19  | 闽南语   |
| 7   | 德语 | 20  | 藏语     |
| 8   | 法语 | 21  | 泰语     |
|     |      | 22  | 越南语   |

风格 `style`:

| id  | 含义   | id  | 含义     |
| --- | ------ | --- | -------- |
| 1   | 流行   | 10  | 民谣     |
| 2   | 摇滚   | 12  | 乡村     |
| 3   | 电子   | 14  | R&B      |
| 4   | 古典乐 | 15  | DJ       |
| 5   | 舞曲   | 16  | ACG      |
| 6   | 嘻哈   | 21  | 国风     |
| 7   | 爵士   | 23  | 传统民歌 |
| 9   | 纯音乐 |

> 注：以上为标准版安卓的标签 id，不同平台/市场可能存在差异。

### 获取继续播放信息（对应手机版首页显示继续播放入口）

说明：登录后调用此接口，可以最后设备播放信息(需要登陆)

**可选参数：**

`pagesize`: 每页页数, 默认为 30

**接口地址：** `/lastest/songs/listen`

**调用例子：** `/lastest/songs/listen`

### 收藏歌单/新建歌单

说明 : 调用此接口, 可收藏歌单/新建歌单( 需要登录 ), 收藏成功后建议使用 [`/playlist/tracks/add`](#对歌单添加歌曲) 把原歌单下的歌曲添加到新的歌单

**必选参数：**

name: 歌单名称

list_create_userid: 歌单 list_create_userid

list_create_listid: 歌单 list_create_listid

**可选参数**

`is_pri`: 是否设为隐私，0：公开，1：隐私，仅支持创建歌单时传入

`type`: 1：为收藏歌单，0：创建歌单, 默认为 0

`list_create_gid`：歌单 list_create_gid

**接口地址：** `/playlist/add`

**调用例子：** `/playlist/add?source=1&name=音乐一响%20纯爱登场.&list_create_userid=1782943844&list_create_listid=87`

### 取消收藏歌单/删除歌单

说明 : 调用此接口 , 取消收藏歌单( 需要登录 )

**必选参数：**

listid: 用户歌单 listid

**接口地址：** `/playlist/del`

**接口地址：** `/playlist/del?listid=xxx`

### 对歌单添加歌曲

说明 : 调用此接口 , 可以添加歌曲到歌单 ( 需要登录 )

**必选参数：**

listid: 用户歌单 listid

data: 歌曲数据, 格式为 歌曲名称|歌曲 hash|专辑 id|(mixsongid/album_audio_id)，最少需要 歌曲名称以及歌曲 hash(若返回错误则需要全部参数)， 支持多个，每
个以逗号分隔

**接口地址：** `/playlist/tracks/add`

**调用例子：** `/playlist/tracks/add?listid=1&data=我们应该算爱过吧|8E10D8825DDE03BCABBDE13E5A4150D2`
`/playlist/tracks/add?listid=1&data=我们应该算爱过吧|8E10D8825DDE03BCABBDE13E5A4150D2|67026620|477417208`
`/playlist/tracks/add?listid=1&data=我们应该算爱过吧|8E10D8825DDE03BCABBDE13E5A4150D2,我们应该算爱过吧|5015FC3FAB5B0C245556A1CC3C4DE355`

### 对歌单删除歌曲

说明 : 调用此接口 , 可以删除歌单某首歌曲 ( 需要登录 )

**必选参数：**

listid: 用户歌单 listid

fileids: 歌单中歌曲的 fileid，可多个,用逗号隔开

**接口地址：** `/playlist/tracks/del`

**调用例子：** `/playlist/tracks/del?listid=1&fileids=xx` `/playlist/tracks/del?listid=1&fileids=xx,xx`

### 对歌单内歌曲排序

说明 : 调用此接口可以对歌单内歌曲进行排序 ( 需要登录 )

**必选参数：**

listid: 用户歌单 listid

list_ver: 歌单列表版本号

data: 排序数据, 格式为 `fileid|sort`，每个以逗号分隔

**可选参数：**

`type`: 歌单类型，0：自建歌单，1：收藏歌单，默认为 0

**接口地址：** `/playlist/tracks/sort`

**调用例子：** `/playlist/tracks/sort?listid=1&list_ver=3&data=120|2,130|0`

### 对歌单列表排序

说明 : 调用此接口可以对"我的歌单"列表进行排序 ( 需要登录 )

**必选参数：**

total_ver: 歌单总版本号

data: 排序数据, 格式为 `listid|type|sort`，每个以逗号分隔

**接口地址：** `/playlist/sort`

**调用例子：** `/playlist/sort?total_ver=9&data=11|0|0,22|0|1,33|1|0`

### 修改歌单封面

说明 : 调用此接口可以修改"我的歌单"的封面（系统内置封面，需登录）

> 说明：此接口用于设置**系统封面**（`stdmusic`），封面支持两种格式，完整封面 URL（`https://imge.kugou.com/stdmusic/{size}/xxx.jpg`）或云端相对路径
> （`stdmusic/xxx.jpg`），完整 URL 会自动取最后一段并补上 `stdmusic/` 前缀。若需设置**自定义封面**，请改用 `/playlist/update` 传入
> `pic=custom/<FileName>`（见「上传图片」）。

**必选参数：**

total_ver: 歌单总版本号

data: 封面数据, 格式为 `listid|type|pic`，每个以逗号分隔，pic 可为完整封面 URL 或 `stdmusic/xxx.jpg` 相对路径

**可选参数：**

`type`: 歌单类型，0：自建歌单，1：收藏歌单，默认为 0（也可在 data 中逐条指定）

**接口地址：** `/playlist/pic`

**调用例子：**
`/playlist/pic?total_ver=9&data=11|0|stdmusic/20210111/20210111184454391203.jpg,22|1|http://imge.kugou.com/stdmusic/{size}/20210111/20210111184454391203.jpg`

> 说明：如需设置自定义封面，请先调用 `/playlist/pic/upload` 上传图片获取 `FileName`，再调用 `/playlist/update` 并传入 `pic=custom/<FileName>`。

### 上传图片

说明 : 调用此接口可以上传一张图片（用于设置为歌单自定义封面）( 需要登录 )

**必选参数：**

file: 本地图片文件路径

**可选参数：**

`type`: 图片类型，默认为 `custom`

`extendName`: 文件扩展名，默认为 `.jpg`

`md5`: 上传校验值，默认自动生成（`MD5(日期yyyyMMdd + 盐值)`），一般无需传

**接口地址：** `/playlist/pic/upload`

**调用例子：** `POST /playlist/pic/upload`，body 传 JSON：`{"file":"/path/to/cover.jpg","cookie":"token=xxx;userid=xxx"}`，成功返回
：`{"status":1,"FileName":"20260914120505590883.jpg"}`

### 修改歌单信息

说明 : 调用此接口可以修改"我的歌单"的名称、排序、标签、简介、自定义封面 ( 需要登录 )

**必选参数：**

listid: 用户歌单 listid

total_ver: 歌单总版本号

**可选参数：**

`type`: 歌单类型，0：自建歌单，1：收藏歌单，默认为 0

`name`: 歌单名称（缺省时不改动名称）

`sort`: 歌单排序号，默认为 0

`tags`: 歌单标签

`intro`: 歌单简介

`pic`: 自定义封面，格式为 `custom/<FileName>`（FileName 由 `/playlist/pic/upload` 返回）

**接口地址：** `/playlist/update`

**调用例子：** `/playlist/update?listid=11&total_ver=9&name=我的新歌单&sort=1&tags=华语,流行&intro=好听&pic=custom/20260914120505590883.jpg`

### 一起听（音乐室/众乐房）

说明：调用此接口可实现酷狗音乐"一起听"（音乐室/众乐房）相关功能，包括房间查询、创建、加入、离开、聊天、播放同步、点歌等。

> ⚠️ 前置条件：需要 `platform=lite`（概念版）模式 + 概念版登录态，`userid`/`token` 需通过 cookie 传递（rmservice 系接口的 userid 必须是数字）

一起听按领域拆为 5 个接口，使用 `operation` 选择领域内操作：

| 能力             | 路由                                                                                                                             |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| 自习室           | `/listen/together/study`：`list/detail/members/configure/sync_player/playlist/request_song`                                      |
| 众乐房           | `/listen/together/music`：`list/detail/members/initialize/sync_player/playlist/order_song/song_order_list/music_add/remove_song` |
| 通用房间生命周期 | `/listen/together/room`：`create/join/heartbeat/status/leave/dismiss/check_minor`                                                |
| 聊天             | `/listen/together/chat`：`send/history`                                                                                          |
| 发现与频道       | `/listen/together/discovery`：`channel_search` 等公开发现能力                                                                    |

查询参数和 JSON body 会在模块入口统一合并，复杂数组（例如 `audios`）建议放入 JSON body。

> ⚠️ **缓存注意事项**：服务端对所有成功响应缓存 2 分钟，缓存键为 hostname + 完整 URL（含 query 参数）。请务必注意：
>
> **有副作用的操作**务必在 URL 末尾追加 `timestamp` 参数使每次请求 URL 不同，否则相同 URL 的重复调用会命中缓存，例如
> ：`/listen/together/room?operation=join&timestamp=1691256061923`。

### 导入外部歌单

说明：登录后调用此接口，可通过外部歌单链接或歌单截图创建酷狗云端导入任务。接口统一使用 `POST /import/playlist`，通过请求体中的 `operation` 区分操作。

HTTP 服务模式存在响应缓存，调用时建议附加变化的 `timestamp` 查询参数，例如 `/import/playlist?timestamp=1691256061923`。

**链接导入**：`operation=add_task`、`task_type=0`、`url=外部歌单链接`。

**截图导入**：先逐张调用 `operation=submit_img`，传入相同的 `task_sn` 与 `img_base64`；上传完成后调用 `operation=add_task`，传入
`task_type=1`、`task_sn`、目标歌单 `listid` 和 `list_name`。`task_sn` 可使用 `userid + 毫秒时间戳`。

**查询任务状态**：`operation=query_task_status`、`ids=[任务 ID]`。状态 `3` 表示成功，状态大于等于 `10` 表示失败，其余状态表示处理中。

**查询导入结果**：`operation=query_task`、`listid=导入后的歌单 ID`，可选 `page`、`pagesize`、`show_missed`。注意这里的 `listid` 是歌单 ID，不是任务
ID。

**查询任务数量**：`operation=task_count`，可选 `classify`（默认 `1`）。

### 新碟上架

说明: 调用此接口 , 可获取新碟上架列表, 如需要专辑详细信息需要调用[`album/detail`](#专辑详情), 如需要获取专辑音乐列表需调
用[`album/songs`](#专辑音乐列表)

**可选参数：**

`type `: 1：华语；2：欧美；3：日本；4：韩国；推荐为空，默认为空

`page `: 页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/top/album`

**调用例子：** `/top/album`

### 专辑信息

说明: 调用此接口 ,传入专辑 id 可获取专辑相关信息

**必选参数：**

`album_id`: 专辑 id,可以传多个，以逗号分割

**可选参数：**

`fields`: 需要返回的信息，可以传多个，以逗号分割，支持的值有 `trans_param` `special_tag` `authors` `album_name` `publish_date` `cover` `intro`
`publish_company` `type` `album_id` `language_id` `is_publish` `heat` `grade` `quality` `exclusive` `grade_count` `author_name` `sizable_cover`
`language` `category`

**接口地址：** `/album`

**调用例子：** `/album?album_id=xxx`, `/album?album_id=xxx,xxx`, `/album?album_id=xxx&fields=language,authors`

### 专辑详情

说明: 调用此接口 ,传入专辑 id 可获取专辑详情

**必选参数：**

`id`: 专辑 id

**接口地址：** `/album/detail`

**调用例子：** `/album/detail?id=10729818`

### 专辑音乐列表

说明: 调用此接口 ,传入专辑 id 可获取专辑音乐列表

**必选参数：**

`id`: 专辑 id

**可选参数：**

`page `: 页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/album/songs`

**调用例子：** `/album/songs?id=10729818`

### 专辑详情与歌曲列表（新版）

说明：调用此接口，传入专辑 id 可一次性获取专辑详情与歌曲列表（新版 union 聚合接口，包含 `album_tags`、`short_intro_v2`、`style_tag`、`album_audios_timelength`、`ipmap` 等新字段）。

**必选参数：**

`album_id`: 专辑 id（也兼容 `id`）

**可选参数：**

`page`: 页码，默认为 1

`pagesize`: 每页页数，默认为 50

`is_buy`: 是否已购买，默认为 0

`area_code`: 地区码，默认为 1

`show_album_info`: 是否返回专辑信息，默认为 1

`show_album_tags`: 是否返回专辑标签，默认为 1

`show_short_intro_v2`: 是否返回短简介 v2，默认为 1

`show_dycover`: 是否返回动态封面，默认为 1

`show_classical_author`: 是否返回古典作者，默认为 1

`show_album_audios_timelength`: 是否返回专辑音频总时长，默认为 1

`show_awards`: 是否返回奖项，默认为 1

**接口地址：** `/album/audios`

**调用例子：** `/album/audios?album_id=973684`

### 专辑动态封面

说明 : 调用此接口，传入专辑音乐 id 可获取该专辑的动态封面（短视频）信息.

**必选参数：**

`album_audio_id`: 专辑音乐 id, 可以传多个，每个以逗号分开

**可选参数：**

`album_id`: 专辑 id, 可以传多个，每个以逗号分开（可省略）

`query`: 请求类型，默认为 `audioPlay`

**接口地址：** `/album/dycover`

**调用例子：** `/album/dycover?album_audio_id=468087825&album_id=65482908`

> 提示：`album_audio_id` 可通过歌曲详情或搜索接口返回的 `album.album_audio_id` 字段获得。

### 获取音乐 Auth

说明：调用此接口，获取音乐 auth, 调用 `/song/auth/url` 需要改数据。

**必选参数：**

`hash`: 音乐 hash

**可选参数：**

`album_audio_id`：专辑音频 id

`auth`：可以从 `/user/verify` 接口获取，如果不传默认会从 cookie 获取（需要之前获取过一次才会存入 cookie）

**接口地址：** `/song/auth`

**调用例子：** `/song/auth?hash=xxx`

**返回示例**

```json
{
  "data": {
    "auth": "9e450275a91bdc564c49e31573837527",
    "open_time": 1787673734
  },
  "status": 1,
  "error_code": 0
}
```

### 获取音乐 URL

说明: 调用此接口, 传入的音乐 hash, 可以获取对应的音乐的 url, 未登录状态或者非会员可能会返回为空。

⚠️ 注意：因接口问题，目前获取 url 接口数据需要先调用 `/register/dev` 接口获取 dfid，否则会提示 `本次请求需要验证`

**必选参数：**

`hash`: 音乐 hash

**可选参数：**

`album_id`: 专辑 id

`free_part`: 是否返回试听部分（仅部分歌曲）

`album_audio_id`：专辑音频 id

`quality`：获取不同音质的 url

**quality 支持的参数**

`piano`：对应手机端魔法音乐 钢琴，仅部分音乐支持

`acappella`：对应手机端魔法音乐 人声 伴奏，仅部分音乐支持，该模式下返回的音频后缀为 mkv 格式，该文加存在 人声 和 伴奏 两个音轨

`subwoofer`：对应手机端魔法音乐 骨笛，仅部分音乐支持

`ancient`：对应手机端魔法音乐 尤克里里，仅部分音乐支持

`surnay`：对应手机端魔法音乐 唢呐，仅部分音乐支持

`dj`：对应手机端魔法音乐 DJ，仅部分音乐支持

`128`：返回 128 码率 mp3 格式

`320`：返回 320 码率 mp3 格式

`flac`：返回 flac 格式音频

`high`：返回无损格式音频

`viper_atmos`：蝰蛇全景声，仅部分音乐支持

`viper_clear`：蝰蛇超清音质

`viper_tape`：蝰蛇母带，仅部分音乐支持, 该音质需要转码，关于转码相关的技术还不会

`super`：返回 DSD 格式音频，支持的音频少的可伶

**接口地址：** `/song/url`

**调用例子：** `/song/url?hash=xxx`

### 获取音乐 URL（新版）

说明: 调用此接口, 传入的音乐 hash, 可以获取对应的音乐的 url, 未登录状态或者非会员可能会返回为空，该接口会一次性返回支持的音质的音频 url, **但该接口存
在音频加密（目前无法解码），请谨慎使用**

⚠️ 注意：因接口问题，目前获取 url 接口数据需要先调用 `/register/dev` 接口获取 dfid，否则会提示 `本次请求需要验证`

**必选参数：**

`hash`: 音乐 hash

**可选参数：**

`album_audio_id`：专辑音频 id

`free_part`: 是否返回试听部分（仅部分歌曲）

`album_audio_id`：专辑音频 id

**接口地址：** `/song/url/new`

**调用例子：** `/song/url/new?hash=xxx`

### 获取音乐 URL （Auth 版本）

说明: 调用此接口, 传入的音乐 hash, 可以获取对应的音乐的 url，该接口需要再登录状态调用，非会员可以获取完整的 128 音质的音频，其他参数和 `/song/url` 一
致，为兼容性暂时保留 `/song/url`，新版概念版部分请求开始使用该接口。

⚠️ 注意：因接口问题，目前获取 url 接口数据需要先调用 `/register/dev` 接口获取 dfid，否则会提示 `本次请求需要验证`

**必选参数：**

`hash`: 音乐 hash

`open_time`: 需要从 `/song/auth` 获取

`auth`: 需要从 `/song/auth` 获取

**可选参数：**

`album_id`: 专辑 id

`album_audio_id`：专辑音频 id

`quality`：获取不同音质的 url

**quality 支持的参数**

`piano`：对应手机端魔法音乐 钢琴，仅部分音乐支持

`acappella`：对应手机端魔法音乐 人声 伴奏，仅部分音乐支持，该模式下返回的音频后缀为 mkv 格式，该文加存在 人声 和 伴奏 两个音轨

`subwoofer`：对应手机端魔法音乐 骨笛，仅部分音乐支持

`ancient`：对应手机端魔法音乐 尤克里里，仅部分音乐支持

`surnay`：对应手机端魔法音乐 唢呐，仅部分音乐支持

`dj`：对应手机端魔法音乐 DJ，仅部分音乐支持

`128`：返回 128 码率 mp3 格式

`320`：返回 320 码率 mp3 格式

`flac`：返回 flac 格式音频

`high`：返回无损格式音频

`viper_atmos`：蝰蛇全景声，仅部分音乐支持

`viper_clear`：蝰蛇超清音质

`viper_tape`：蝰蛇母带，仅部分音乐支持, 该音质需要转码，关于转码相关的技术还不会

`super`：返回 DSD 格式音频，支持的音频少的可伶

**接口地址：** `/song/url/auth`

**调用例子：** `/song/url/auth?hash=xxx&open_time=xxx&auth=xxx`

### 获取音乐 URL （Auth 聚合版本）

说明: 该接口为 `/song/auth` 和 `/song/url/auth` 的聚合版本，不需要先调用 `/song/auth` 在调用 `/song/url/auth` 的繁琐机制。

**必选参数：**

`hash`: 音乐 hash

`auth`：可以从 `/user/verify` 接口获取，如果不传默认会从 cookie 获取（需要之前获取过一次才会存入 cookie）

**可选参数：**

`album_id`: 专辑 id

`album_audio_id`：专辑音频 id

`quality`：获取不同音质的 url

**quality 支持的参数**

`piano`：对应手机端魔法音乐 钢琴，仅部分音乐支持

`acappella`：对应手机端魔法音乐 人声 伴奏，仅部分音乐支持，该模式下返回的音频后缀为 mkv 格式，该文加存在 人声 和 伴奏 两个音轨

`subwoofer`：对应手机端魔法音乐 骨笛，仅部分音乐支持

`ancient`：对应手机端魔法音乐 尤克里里，仅部分音乐支持

`surnay`：对应手机端魔法音乐 唢呐，仅部分音乐支持

`dj`：对应手机端魔法音乐 DJ，仅部分音乐支持

`128`：返回 128 码率 mp3 格式

`320`：返回 320 码率 mp3 格式

`flac`：返回 flac 格式音频

`high`：返回无损格式音频

`viper_atmos`：蝰蛇全景声，仅部分音乐支持

`viper_clear`：蝰蛇超清音质

`viper_tape`：蝰蛇母带，仅部分音乐支持, 该音质需要转码，关于转码相关的技术还不会

`super`：返回 DSD 格式音频，支持的音频少的可伶

**接口地址：** `/song/url/auth/merge`

**调用例子：** `/song/url/auth/merge?hash=xxx`

### 获取歌曲高潮部分

说明: 调用此接口, 传入的音乐 hash, 可以获取对应的音乐的高潮时间

**必选参数：**

`hash`: 音乐 hash, 可以传多个，以逗号分割

**接口地址：** `/song/climax`

**调用例子：** `/song/climax?hash=xxx`

### 搜索

说明: 调用此接口 , 传入搜索关键词可以搜索该音乐 / mv / 歌单 / 歌词 / 专辑 / 歌手

**必选参数：**

`keywords`: 关键词

**可选参数：**

`page `: 页数

`pagesize `: 每页页数, 默认为 30

`type`: 搜索类型；默认为单曲，special：歌单，lyric：歌词，song：单曲，album：专辑，author：歌手，mv：mv

⚠️ 注意：因接口问题，获取搜索结果需要在 url 后添加`cookie`认证信息或者`Set-cookie`，否则会返回 `error_code: 152`

⚠️ 注意：建议请求在所有搜索接口时添加认证信息防止调用失败！

**接口地址：** `/search`

**调用例子：** `/search?keywords=海阔天空`（错误示例），`/search?keywords=周杰伦&cookie=token=xxxx;userid=xxxx;dfid=xxxx`（必须携带认证信息）

### 默认搜索关键词

说明 : 调用此接口 , 可获取默认搜索关键词

**接口地址：** `/search/default`

### 综合搜索

说明: 调用此接口, 传入搜索关键词可以获得综合搜索，搜索结果同时包含单曲 , 歌手 , 歌单等信息

**必选参数：**

`keywords`: 关键词

**可选参数：**

`page `: 页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/search/complex`

**调用例子：** `/search/complex?keywords=海阔天空`

### 热搜列表

说明 : 调用此接口,可获取热门搜索列表

**接口地址：** `/search/hot`

**调用例子：** `/search/hot`

### 搜索建议

说明 : 调用此接口 , 传入搜索关键词可获得搜索建议 , 搜索结果同时包含单曲 , 歌手 , 歌单信息

**可选参数：**

`albumTipCount `: 专辑返回数量

`correctTipCount `: 目前未知，可能是歌单

`mvTipCount `: MV 返回数量

`musicTipCount `: 音乐返回数量

**接口地址：** `/search/suggest`

**调用例子：** `/search/suggest?keywords=海阔天空`

### 歌词搜索

说明: 调用此接口, 可以搜索歌词，该接口需配合 [`/lyric`](#获取歌词) 使用。

**必选参数：**

`keywords`: 关键词，与 hash 二选一

`hash`: 歌曲 hash，与 keyword 二选一

**可选参数：**

`album_audio_id`: 专辑音乐 id,

`duration`：歌曲时间

`man`: 是否返回多个歌词，`yes`：返回多个， `no`：返回一个。 默认为`no`

**接口地址：** `/search/lyric`

**调用例子：** `/search/lyric?keywords=xxx` `/search/lyric?keywords=xxx&hash=xxx`

### 获取歌词

说明 : 调用此接口，可以获取歌词，调用该接口前则需要调用[`/search/lyric`](#歌词搜索) 获取完整参数

**必选参数：**

`id`: 歌词 id, 可以从 [`/search/lyric`](#歌词搜搜) 接口中获取

`accesskey`: 歌词 accesskey, 可以从 [`/search/lyric`](#歌词搜搜) 接口中获取

**可选参数：**

`fmt`: 歌词类型，lrc 为普通歌词，krc 为逐字歌词

`decode`: 是否解码，传入该参数这返回解码后的歌词

**接口地址：** `/lyric`

**调用例子：** `/lyric?id=xxx&accesskey=xxx` `/lyric?id=xxx&accesskey=xxx&fmt=lrc` `/lyric?id=xxx&accesskey=xxx&decode=true`

### 歌单分类

说明 : 调用此接口,可获取歌单分类,包含 category 信息

**接口地址：** `/playlist/tags`

**调用例子：** `/playlist/tags`

### 歌单

说明 : 调用此接口 , 可获取歌单

**必选参数：**

`category_id`: tag，0：推荐，11292：HI-RES，其他可以从 [`/playlist/tags`](#歌单分类) 接口中获取（接口下的 `tag_id` 为 `category_id`的值）

**可选参数：**

`withsong`: 是否返回歌曲列表（不全），0：不返回，1：返回

`withtag`: 是否返回歌单分类，0：不返回，1：返回

**接口地址：** `/top/playlist`

**调用例子：** `/top/playlist?category_id=0`

### 主题歌单

说明 : 调用此接口 , 可获取主题歌单, 通过 [`/theme/playlist/track`](#获取主题歌单所有歌曲) 可以获取主题个单下的歌曲

**接口地址：** `/theme/playlist`

**调用例子：** `/theme/playlist`

### 音效歌单

说明 : 调用此接口 , 可获取音效歌单

**可选参数：**

`page `: 页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/playlist/effect`

**调用例子：** `/playlist/effect`

### 获取社区音效

说明 : 调用此接口 , 可获取社区音效列表

**可选参数：**

`sort` : 排序方式, 不传默认为 2。实测取值含义: 3 为最热, 4 为最新

`page` : 页数

`pagesize` : 每页页数, 默认为 30

**接口地址：** `/get/model`

**调用例子：** `/get/model?sort=4`

### 获取歌单详情

说明: 调用此接口 , 可获取歌单详细信息

**必选参数：**

`ids`: 歌单中的 `global_collection_id`，可以传多个，用逗号分隔

**接口地址：** `/playlist/detail`

**调用例子：** `/playlist/detail?ids=collection_3_1863870844_4_0` `/playlist/detail?ids=collection_3_1863870844_4_0,collection_3_2093906551_8_0`

### 获取歌单所有歌曲

说明 : 调用此接口，传入对应的歌单 global_collection_id，即可获得对应的所有歌曲

**必选参数：**

`id`: 歌单中的 `global_collection_id`

**可选参数：**

`page `: 页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/playlist/track/all`

**调用例子：** `/playlist/track/all?id=collection_3_1863870844_4_0`

### 获取歌单所有歌曲(新版)

说明 : 调用此接口，传入对应的歌单 listid，即可获得对应的所有歌曲, 目前该接口仅支持 用户所创建及收藏的歌单

**必选参数：**

`lisdid`: 歌单中的 `listid`

**可选参数：**

`page `: 页数

`pagesize `: 每页页数, 默认为 30

> 说明: 修改歌单内歌曲排序请调用 [`/playlist/tracks/sort`](#对歌单内歌曲排序)。

**接口地址：** `/playlist/track/all/new`

**调用例子：** `/playlist/track/all/new?listid=xxx`

### 相似歌单

说明 : 调用此接口，根据歌单 id 获取相似歌单

**必选参数：**

`ids`：歌单 global_collection_id，支持多个，每个以逗号分隔

**接口地址：** `/playlist/similar`

**调用例子：** `/playlist/similar?ids=collection_1_1341266283_964007_0`
`/playlist/similar?ids=collection_1_1341266283_964007_0,collection_3_1041185112_11_0`

### 获取主题歌单所有歌曲

**必选参数：**

`theme_id`: 主题歌单 id

**接口地址：** `/theme/playlist/track`

**调用例子：** `/theme/playlist/track?theme_id=18`

### 获取主题音乐

说明 : 调用此接口，可以获取主题音乐，调用 [`/theme/music/detail`](#) 可以获取主题音乐详情

**接口地址：** `/theme/music`

**调用例子：** `/theme/music`

### 获取主题音乐详情

说明 : 调用此接口，传入对应的主题 id 可以获取主题音乐详情.

**必选参数：**

`id`: 主题音乐 id

**接口地址：** `/theme/music/detail`

**调用例子：** `/theme/music/detail?id=1002`

### 歌曲推荐

说明 : 调用此接口，可以获取歌曲推荐.

**必选参数：**

`card_id`: 1：对应安卓 精选好歌随心听 || 私人专属好歌，2：对应安卓 经典怀旧金曲，3：对应安卓 热门好歌精选，4：对应安卓 小众宝藏佳作，5：未知，6：对应
vip 专属推荐

**接口地址：** `/top/card`

**调用例子：** `/top/card?card_id=1`

### 歌曲推荐（概念版）

说明 : 调用此接口，可以获取歌曲推荐

**必选参数：**

`card_id`: 3006: VIP 专属推荐，3001: 私人专属好歌，3004: 小众宝藏佳作，3014: 喜欢这首歌的 TA 也喜欢，3101: 概念 er 新推，3005: 潮流尝鲜，3103: 曲风盲
盒·随机心动

**可选参数**

`pagesize`: 每页页数, 默认为 30

`tagid`：当 `card_id` 为 3103 时，传入 `label_id` 时可获取完整的 曲风盲盒·随机心动 歌曲列表，当为空时，这获取部分歌曲

**接口地址：** `/top/card`

**调用例子：** `/top/card/youth?card_id=3006`，`/top/card/youth?card_id=3103`，`/top/card/youth?card_id=3103&tagid=9`

### 发现页推荐卡片（批量代理）

说明：酷狗概念版「发现」页推荐卡片流。客户端把每张卡片的真实请求（url/body/method）打包为 `requests` 数组 POST 到批量代理。首次加载用 `youth_recommend` 携带完整卡片列表（服务端每轮最多返回 3 个响应，`card_size` 传 4+ 或 0 同样按 3 处理，不报错）并按卡片权重重排顺序（`data.card_rank`）；滚动加载更多时用 `listen` 每次最多带 3 个待请求卡片，按返回的 `module` 剔除已取卡片直至取满 14 张。`listen` 不带 `card_size`/`card_rank`/`ufeature`，单次最多返回 12 个响应。`data.responses[].body` 为各子接口的原始 JSON 字符串。大部分卡片无需登录即可获取，`3104 频道推荐` 等需登录态。

**可选参数：**

`cards`: 卡片 ID 列表（数组或逗号分隔字符串）。支持：3001 私人专属好歌、3004 小众宝藏佳作、3005 潮流尝鲜、3006 VIP 专属推荐、3007/3014/3032 喜欢这首歌的 TA 也喜欢（3007 需配合 `source_mixsong`）、3101 概念 er 新推、3102 喜欢「xx」的 TA 也喜欢（标签动态标题）、3103 曲风盲盒·随机心动、3104 频道推荐、3105 长音频推荐、3106 概念实验室、3107 AI 免费听；默认全部 14 张（未传 `source_mixsong` 时自动移除 3007，实际 13 张）

`card_size`: 每批卡片数，1-3（默认 3；仅 `youth_recommend` 生效，服务端每轮最多返回 3 个响应，传 4+ 或 0 按 3 处理）

`endpoint`: 代理端点，`youth_recommend`（默认，首次加载）或 `listen`（历史入口/加载更多，不带 `card_size`/`card_rank`/`ufeature`，单次最多 12 个响应）

`full`: 传 `true` 时按客户端行为拉全：首次用指定端点携带完整 `cards`（`youth_recommend` 只回 3 张），后续补拉走 `listen` 每次最多 3 张，全部返回后合并到 `data.responses`，并返回 `data.batch_count`（实际请求轮数）

`parse`: 传 `true` 时把每个 `responses[].body` 解析为对象返回

`source_mixsong` / `tagid` / `u_info`: 透传给各卡片子请求

`bi_index` / `label`: 透传给 3104 频道推荐（默认 `0` / 空）

`album_playlist`: 透传给 3105 长音频的本地专辑播放历史（数组或 JSON 字符串）

`page`: 透传给 3107 AI 免费听页码（默认 1）

`ufeature`: 行为特征串数组（如 `"y_hot|4|1795269731"`），可选

**接口地址：** `/discovery/card/recommend`

**调用例子：** `/discovery/card/recommend?cards=3005,3001,3004&parse=true`，`/discovery/card/recommend?full=true&parse=true`（默认拉全 13 张；带 `source_mixsong` 为 14 张）

**歌曲实体与播放：** 单曲类卡片（3001/3004/3005/3006/3007/3014/3032/3101/3102，以及 3103 的 `tag_list[].song_list`、3107 的 `data.list`）返回的歌曲实体含 `songname`/`filename`、`hash`、`album_audio_id`、`mixsongid`、`album_info { album_id, album_name, publish_date, sizable_cover }`、`authors`、`audio_info { hash, timelength_*, filesize_*, privilege_*, pay_type, trans_param }` 等字段，可直接作为歌曲信息使用。3107 AI 卡片的 hash 位于 `audio_info.hash`（无顶层 `hash`）。播放地址按 `/song/url?hash=&album_id=&album_audio_id=` 获取；VIP 曲目需 VIP 登录态，AI 免费听曲目需先取 Auth 再走 `/song/auth/url` 或 `/song/auth/merge/url`。

### 发现页单卡片推荐

说明：单卡片直连各卡片的子接口（与 [`/top/card/youth`](#歌曲推荐概念版) 同源），按概念版安卓客户端 5.3.21 的固定身份与签名实现，额外支持 3007/3032 卡片。`card_id` 支持全部 14 张卡片；3103/3104/3105/3106/3107 也可分别使用下文专用路由（本接口同样可直连，参数一并透传）。响应按卡片类型区分：歌曲类卡片返回 `data.song_list`（`data.card_info.card_title` 为服务端下发的标题）；3103 返回 `data.tag_list`；3104/3105/3106/3107 分别返回 `data.list`（频道 / 长音频专辑 / 实验室功能项 / AI 推荐歌曲）。

**必选参数：**

`card_id`: 卡片 ID（全部 14 张：3001/3004/3005/3006/3007/3014/3032/3101-3107）

**可选参数：**

`pagesize`: 每页页数（默认按客户端映射：3004/3006 为 10，其余 30；3107 默认 6）

`source_mixsong`: 来源歌曲标识（3007 卡使用，服务端结合最近播放生成推荐）

`tagid` / `u_info`: 透传子请求（可空）

`page`: 3107 AI 免费听页码，默认 1

`bi_index` / `label`: 3104 频道推荐曝光索引与标签过滤

`album_playlist`: 3105 长音频的本地专辑播放历史（数组或 JSON 字符串）

**接口地址：** `/discovery/card/single`

**调用例子：** `/discovery/card/single?card_id=3102`

### 曲风盲盒·随机心动

说明：概念版发现页「曲风盲盒·随机心动」卡片（tag_card_recommend），URL 不带 card_id/pagesize。响应 `data.tag_list` 为多个标签（如「欧美」「日语」），每个标签带 6 首歌曲。

**可选参数：**

`tagid`: 标签 ID（可空，默认服务端随机盲盒）

`source_mixsong` / `u_info`: 透传子请求（可空）

**接口地址：** `/discovery/card/tag`

**调用例子：** `/discovery/card/tag`

### 频道推荐（概念版发现页）

说明：概念版发现页「频道推荐」卡片（get_featured_channel）。需要登录态，匿名调用返回 `error_code=51002`。响应 `data.list` 为频道实体数组。

**可选参数：**

`bi_index`: 卡片曝光索引，默认 `0`

`label`: 频道标签过滤，默认空

**接口地址：** `/discovery/card/channel`

**调用例子：** `/discovery/card/channel?cookie=token=xxx;userid=xxx`

### 概念实验室

说明：概念版发现页「概念实验室」卡片（lab_feature_list，GET 请求）。query 中 `card_id` 固定为 3105，为客户端原样行为。响应 `data.list` 为实验室功能项数组（name/url/redirect 等）。

**接口地址：** `/discovery/card/lab`

**调用例子：** `/discovery/card/lab`

### 长音频推荐（概念版发现页）

说明：概念版发现页长音频卡片（longaudio_recommend）。客户端受 AB 配置门控；请求体为 `{"album_playlist":[...]}`（本地专辑播放历史，无记录时为空数组，服务端正常返回但列表可能为空；每项形如 `{ID,A,F,C,T,TT}`，A=2 时另有 `PP/SP/AP/PT`）。HTTP 传入 JSON 字符串时会自动还原为数组。响应 `data.list` 为长音频专辑数组，`data.album_count` 为总数（`card_info` 不保证下发）。

**可选参数：**

`album_playlist`: 本地专辑播放历史数组（默认空数组；HTTP 调用也可传 JSON 字符串）

**接口地址：** `/discovery/card/longaudio`

**调用例子：** `/discovery/card/longaudio`

### 获取歌手和专辑图片

说明 : 调用此接口，可以获取歌手和专辑图片.

**必选参数：**

`hash`: 歌曲 hash, 可以传多个，每个以逗号分开

**可选参数：**

`album_id`: 专辑 id, 可以传多个，每个以逗号分开

`album_audio_id`: 专辑音乐 id, 可以传多个，每个以逗号分开

`count`: 最多返回多少张图片，默认为 5

**接口地址：** `/images`

**调用例子：** `/images?hash=B04ED0F01ABBB62B9D22EC4616ED8AFE`
`/image?hash=B04ED0F01ABBB62B9D22EC4616ED8AFE,55603312694BF99AD6000C2D0D72D368&album_id=,75013431`

### 获取歌手图片

说明 : 调用此接口，可以获取歌手图片.

**必选参数：**

`hash`: 歌曲 hash, 可以传多个，每个以逗号分开

**可选参数：**

`audio_id`: 音乐 id, 可以传多个，每个以逗号分开

`album_audio_id`: 专辑音乐 id, 可以传多个，每个以逗号分开

`filename`: 音乐文件名称, 可以传多个，每个以逗号分开

`count`: 最多返回多少张图片，默认为 5

**接口地址：** `/images/audio`

**调用例子：** `/images/audio?hash=B04ED0F01ABBB62B9D22EC4616ED8AFE`
`/image/audio?hash=B04ED0F01ABBB62B9D22EC4616ED8AFE,55603312694BF99AD6000C2D0D72D368`

### 获取音乐相关信息

说明：调用此接口，可以获取音乐相关信息

**必选参数：**

`hash`: 歌曲 hash, 可以传多个，每个以逗号分开

**接口地址：** `/audio`

**调用例子：** `/audio?hash=B04ED0F01ABBB62B9D22EC4616ED8AFE` `/audio?hash=B04ED0F01ABBB62B9D22EC4616ED8AFE,55603312694BF99AD6000C2D0D72D368`

### 获取更多音乐版本

说明：调用此接口，可以获取更多版本音乐

**必选参数：**

`album_audio_id`：音乐的 mixsongid/album_audio_id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

`show_type`：是否返回分类

`sort`：排序，支持 `all`，`hot`，`new`

`type`: 分类

`show_detail`：是否返回详情，否则只返回总数，0：只返回总数，不传或者其他都返回详情

**接口地址：** `/audio/related`

**调用例子：** `/audio/related?album_audio_id=573120919` `/audio/related?album_audio_id=573120919&show_detail=0`

### 获取音乐伴奏信息

说明：调用此接口，可以获取最佳伴奏信息

**必选参数：**

`hash`：音乐 hash

`fileName`: 音乐 fileName

`mixid`: 音乐的 mixsongid/album_audio_id

**接口地址：** `/audio/accompany/matching`

**调用例子：** `/audio/accompany/matching?fileName=希林娜依高 - Shine Brighter (愈加璀璨)&mixId=637735200&hash=6D431B0507587447B3D7345434DC5825`

### 获取音乐 K 歌数量

说明：调用此接口，可以获取音乐 K 歌数量，**参数信息均来自[获取音乐伴奏信息](#获取音乐伴奏信息)**

**必选参数：**

`songId`：音乐 songid, 该字段需要请求 [获取音乐伴奏信息](#获取音乐伴奏信息) 获取

`singerName`：歌手名称，多个以 `、` 隔开，也可以到 [获取音乐伴奏信息](#获取音乐伴奏信息) 中获取

`songHash`：音乐 hash, 该字段需要请求 [获取音乐伴奏信息](#获取音乐伴奏信息) 获取

**接口地址：** `/audio/ktv/total`

**调用例子：** `/audio/ktv/total?songId=43522508&singerName=希林娜依高&songHash=99AE5A7B04FF76550E380C3757D3E273`

### 获取音乐详情

说明：调用此接口，可以获取音乐详情；响应保留上游原始字段，并追加 `quality_vip` —— 即一次请求即可判断各音质能否**免 VIP 获取**，判断结果与官方客户端音
质弹窗上带「概念版 VIP」图标的音质一致，可在调用 `/song/url/auth` 前先挑出能获取的最佳音质。

`viper_tape`（蝰蛇母带）、`viper_clear`（蝰蛇超清）、`viper_atmos`（蝰蛇全景声）需要**超级 VIP（suvip）**才能播放，概念版 VIP 与 tvip 均不可播放  
判断方式为`/youth/union/vip`返回的`vip_type`为`6`即为超级 VIP

**必选参数：**

`hash`: 歌曲 hash, 可以传多个，每个以逗号分开

**可选参数：**

`album_id`：专辑 id，多个以逗号分开，与 `hash` 顺序对应

`album_audio_id`：专辑音频 id，多个以逗号分开，与 `hash` 顺序对应（仅用于输出回显）

`qualities`：需要判断的音质，多个以逗号分开，默认 `128,320,flac,high,viper_tape,viper_clear,viper_atmos`（含需钻石 VIP 的蝰蛇音质）；传 `all` 表示全部
上游音质（含 DSD、多轨等）

**接口地址：** `/privilege/lite`

**调用例子：** `/privilege/lite?hash=B04ED0F01ABBB62B9D22EC4616ED8AFE`
`/privilege/lite?hash=B04ED0F01ABBB62B9D22EC4616ED8AFE,55603312694BF99AD6000C2D0D72D368`

### 获取音乐专辑/歌手信息

说明：调用此接口，可以获取音乐专辑/歌手信息

**必选参数：**

`album_audio_id`: 专辑音乐 id (album_audio_id/MixSongID 均可以), 可以传多个，每个以逗号分开

**可选参数**

`fields`: 可以传 `album_info` `authors.base` `base` `audio_info`, `authors.ip`, `extra`, `tags`, `tagmap` 每个 field 以逗号分开

**接口地址：** `/krm/audio`

**调用例子：** `/krm/audio?album_audio_id=32155307` `/krm/audio?album_audio_id=32155307&fields=album_info,base,authors.base`

### 私人 FM(对应手机和 pc 端的猜你喜欢)

说明 : 私人 FM

**可选参数：**

`hash`: 音乐 hash, 建议

`songid`: 音乐 songid, 建议

`playtime`: 已播放时间, 建议

`mode`: 获取模式，默认为 normal, normal：发现(红心 Radio)，small： 小众，peak：30s，radio：电台

`action`: 默认为 play, login：登录/首次拉取, garbage：不喜欢, cancel_garbage：取消不喜欢, click_red：红心, cancel_red：取消红心, download：下载,
black_singer：屏蔽歌手, cancel_black_singer：取消屏蔽, update_recommend_source：更新推荐来源, change_song_pool：切换推荐池

`cur_mark`: 当前推荐标记，click_red / cancel_red 等操作建议传入

`song_pool_id`： 手机版的 AI，0：Alpha 根据口味推荐相似歌曲, 1：Beta 根据风格推荐相似歌曲, 2：Gamma

`is_overplay`: 是否已播放完成

`remain_songcnt`: 剩余未播放歌曲数, 默认为 0，大于 4 不返回推荐歌曲，建议

**App 端同步态/会员字段（可选；u_info、vip_type 可自动生成）：**

`playlist_ver`: 播放列表协议版本，App 端固定为 2

`mark_list`: 推荐标记串，首次拉取传空字符串，后续回传上一响应 data.mark_list

`hash_like_list`: 本次会话已红心歌曲的 hash 列表，App 端以 `-` 连接，也可传数组自动拼接（空数组会以空串上报）

`new_sync_point`: 上一次响应 data.sync_point，仅在 action=login 且大于 0 时上报

`client_playlist`: 客户端当前播放队列快照（JSON 数组），查询串可传 JSON 字符串，JSON 请求体可直接传数组，空数组不上报

`fix_playlist` / `recommend_source` / `black_singerid`: App 端同步字段，分别传对应 JSON 数组；非数组值会被忽略（空数组仍会上报）

`is_channel`: 是否电台频道场景，1 为是

`active_swtich`: 被动推荐动作开关，on/off（注意字段名拼写为 swtich；也接受 active_switch 别名）

`recommend_source_locked`: 推荐来源是否锁定，App 端为字符串 0/1，默认 0，按传入类型原样上报

`callerid`: 调用方标识，App 端为字符串 0/1，默认 0，按传入类型原样上报

`vip_flags`: 会员状态位，bit0=音乐包会员，bit1=超级 VIP；非数字值会被忽略

`u_info`: App 端由 token 经 AES-256-CBC/PKCS7 加密（明文为 `{"token":"..."}`）后转 hex；**仅在 `platform=android` 且存在 token 时自动生成**，显式传入优先（空串视为未传）

`uuid`: 设备 uuid，原样透传

`m_type`: 音乐包类型，默认 1；App 非会员为 0；非数字值会回退到默认值

`vip_type`: VIP 类型，显式传入优先；未传时取 cookie 的 vip_type

`area_code`: 地区码，默认 1，按传入类型原样上报

**接口地址：** `/personal/fm`

**调用例子：** `/personal/fm`

**App 首次拉取示例（显式传 platform=android 才会自动生成 u_info）：** `/personal/fm?action=login&platform=android&m_type=0&song_pool_id=0&playlist_ver=2&active_swtich=on&timestamp=1691256061923`

**App 同步播放队列示例（POST JSON，POST 同样需要用 URL 上的 timestamp 绕过 2 分钟缓存）：**

```bash
curl -X POST "http://127.0.0.1:3000/personal/fm?timestamp=1691256061923" \
  -H "Content-Type: application/json" \
  -H "Cookie: token=xxx;userid=xxx" \
  -d '{"action":"login","platform":"android","m_type":0,"song_pool_id":0,"new_sync_point":123456789,"playlist_ver":2,"active_swtich":"on","client_playlist":[{"A":1,"T":466,"C":1,"f":32,"h":"XXX","m":123,"s":0}]}'
```

### banner

说明 : 调用此接口 , 可获取 banner( 轮播图 ) 数据

**接口地址：** `/pc/diantai`

**调用例子：** `/pc/diantai`

### 乐库 banner

说明 : 调用此接口 , 可获取 乐库 banner( 轮播图 ) 数据

**接口地址：** `/yueku/banner`

**调用例子：** `/yueku/banner`

### 乐库电台

说明 : 调用此接口 , 可获取乐库电台数据

**接口地址：** `/yueku/fm`

**调用例子：** `/yueku/fm`

### 乐库

说明 : 调用此接口 , 可获取手机端乐库数据

**接口地址：** `/yueku`

**调用例子：** `/yueku`

### 电台

说明 : 调用此接口 , 可获取所有电台数据

**接口地址：** `/fm/class`

**调用例子：** `/fm/class`

### 电台 - 推荐

说明 : 调用此接口 , 可获取推荐电台

**接口地址：** `/fm/recommend`

**调用例子：** `/fm/recommend`

### 电台 - 图片

说明 : 调用此接口 , 可获取对应电台的图片

**必选参数：**

`fmid`: fmid，可以传多个，以逗号分割

**接口地址：** `/fm/image`

**调用例子：** `/fm/image?fmid=693` `/fm/image?fmid=693,37`

### 电台 - 音乐列表

说明 : 调用此接口 , 可获取对应电台的音乐列表

**必选参数：**

`fmid`: fmid，可以传多个，以逗号分割

**可选参数：**

`fmtype`: fmtype, 可以传多个，以逗号分割

`fmoffset`: 歌曲偏移，可以传多个，以逗号分割

`fmsize`: 歌曲列表大小，可以传多个，以逗号分割

**接口地址：** `/fm/songs`

**调用例子：** `/fm/image?fmid=693` `/fm/image?fmid=693,37&fmtype=2,2&fmoffset=,5&fmsize5,3`

### 编辑精选

说明 : 调用此接口 , 可获取编辑精选数据

**接口地址：** `/top/ip`

**调用例子：** `/top/ip`

### 编辑精选数据

说明 : 调用此接口 , 可获取编辑对应数据

**必选参数：**

`id`: ip id

**可选参数：**

`type`: 数据类型，audios: 音乐, albums: 专辑, videos: 视频, author_list: 歌手

`page`： 页码

`pagesize`: 每页页数, 默认为 30

**接口地址：** `/ip`

**调用例子：** `/ip?id=87473` `ip?id=87473&type=author_list`

### 编辑精选歌单

说明：调用此接口，可获取编辑精选歌单数据

**必选参数：**

`id`: ip id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

**接口地址：** `/ip/playlist`

**调用例子：** `/ip/playlist?id=87473`

### 编辑精选专区

说明：调用此接口，可获取编辑精选专区相关内容，若数据中没有 ip_id，可使用[`/ip/zone/home`](#编辑精选专区详情)来获取数据

**接口地址：** `/ip/zone`

**调用例子：** `/ip/zone`

### 编辑精选专区详情

说明：调用此接口，可获取编辑精选专区详情，若[`/ip/zone`](#编辑精选专区) 数据中没有 ip_id，可使用该接口获取数据

**必选参数：**

`id`: ip id

**接口地址：** `/ip/zone/home`

**调用例子：** `/ip/zone/home?id=329`

### 领取 VIP（需要登陆，该接口为测试接口,仅限概念版使用，该接口目前不可使用）

说明 : 调用此接口 , 每天可领取 1 天 VIP 时长，需要领取 8 次，每次增加 3 小时，该接口来自 KG 概念版，非会员用户需要自行测试是否可用(尽量别频繁调用)

**接口地址：** `/youth/vip`

**调用例子：** `/youth/vip`

### 领取一天 VIP（需要登陆，该接口为测试接口,仅限概念版使用）

说明 : 调用此接口 , 领取概念版 VIP，传入日期可领取改日期一天 VIP，该接口来自 KG 概念版，非会员用户需要自行测试是否可用(尽量别频繁调用)

注意 ⚠️：建议不要领太多天

**必选参数：**

`receive_day`: 领取 VIP 日期，格式为：2026-01-30

**接口地址：** `/youth/day/vip`

**调用例子：** `/youth/day/vip`

### 升级概念版 VIP（需要登录，需要先领取一天 VIP，该接口为测试接口,仅限概念版使用）

说明 : 调用此接口 , 可以升级成畅听 VIP，该接口需要先领取一天 VIP（`/youth/day/vip`），该接口来自 KG 概念版，非会员用户需要自行测试是否可用(尽量别频繁
调用)

**接口地址：** `/youth/day/vip/upgrade`

**调用例子：** `/youth/day/vip/upgrade`

### 获取当月已领取 VIP 天数（需要登陆，该接口为测试接口,仅限概念版使用）

说明 : 调用此接口 ,获取当月已领取 VIP 天数

**接口地址：** `/youth/month/vip/record`

**调用例子：** `/youth/month/vip/record`

### 获取已领取 VIP 状态（需要登陆，该接口为测试接口,仅限概念版使用）

说明 : 调用此接口 ,获取已领取 VIP 状态

**接口地址：** `/youth/union/vip`

**调用例子：** `/youth/union/vip`

### 获取歌手列表

说明 : 调用此接口，可以获取歌手列表.

**可选参数：**

`sextypes`：性别类型，0：全部，1：男，2：女，3：组合

`type`：类型，0：全部，1：华语，2：欧美，3：日韩，4：其他，5：日本，6：韩国

`musician`：音乐人，3：为音乐人,0：默认

`hotsize`：返回热门数量，默认 30

**接口地址：** `/artist/lists`

**调用例子：** `/artist/lists`

### 获取歌手详情

说明 : 调用此接口 , 传入歌手 id, 可获得歌手信息

**必选参数：**

`id`： 歌手 id

**接口地址：** `/artist/detail`

**调用例子：** `/artist/detail?id=6539`

### 获取歌手详情（新版）

说明 : 调用此接口 , 传入歌手 id, 可获得更完整的歌手信息，额外包含月/年听众数（`month_listener`、`year_listener`、`month_listener_list`）、富文本简介 `mix_intro`、身份标签 `identity`、作品统计等字段。

**必选参数：**

`singerid`： 歌手 id（也兼容 `id`）

**可选参数：**

`version`： 接口版本，默认 1

`with_listener_index`： 是否返回听众数，默认 1

`with_long_intro`： 是否返回详细简介，默认 1

`with_res_tag`： 默认 0

**接口地址：** `/artist/info`

**调用例子：** `/artist/info?singerid=5826`、`/artist/info?id=5826`

### 获取歌手主页详情

说明 : 调用此接口 , 传入歌手 id, 可获取歌手基础资料（含 `identity`、`birthday`）、外号/短简介/风格/等级、星座/出道信息以及合作歌手列表（`author_cooperate`、`cooperate_author_total`）。该接口的 Web 抓包使用 Web 签名，同一接口同样支持 Android 签名。

**必选参数：**

`id`： 歌手 id，多个以逗号分隔（也兼容 `author_id`）

**可选参数：**

`userid`： 用户 id，默认取 cookie 中的 userid

`query`： 查询场景，默认 `authorPage`

**接口地址：** `/artist/author`

**调用例子：** `/artist/author?id=5826`、`/artist/author?id=5826,149624`

### 歌手歌曲热词

说明 : 调用此接口 , 传入歌手 id, 可获取该歌手歌曲中的热词（歌词高频词）列表。

**必选参数：**

`singer_id`： 歌手 id（也兼容 `id`）

**接口地址：** `/artist/song/hotword`

**调用例子：** `/artist/song/hotword?singer_id=5826`、`/artist/song/hotword?id=5826`

### 歌手歌曲热词-歌曲列表

说明 : 调用此接口 , 传入歌手 id 和热词, 可获取包含该热词的歌手歌曲列表（分页，`pagesize` 上限 100）。

**必选参数：**

`singer_id`： 歌手 id（也兼容 `id`）

`word`： 热词

**可选参数：**

`page`： 页码，默认 1

`pagesize`： 每页条数，默认 100，最大 100（也兼容 `page_size`）

**接口地址：** `/artist/song/hotword/songs`

**调用例子：** `/artist/song/hotword/songs?singer_id=5826&word=世界&page=1&pagesize=100`

### 获取歌手记忆（听歌足迹）

说明 : 调用此接口 , 传入歌手 id, 可获取当前登录账号与指定歌手的听歌记忆数据（歌手信息、粉丝数、听歌占比、听歌次数与时长、歌曲列表等）。需登录 Cookie。

**必选参数：**

`singer_id`： 歌手 id（也兼容 `id`）

**可选参数：**

`page_size`： 歌曲列表返回数量，默认 50（也兼容 `pagesize`）

**接口地址：** `/artist/memory`

**调用例子：** `/artist/memory?singer_id=5826`、`/artist/memory?id=5826`

### 获取歌手记忆歌曲列表

说明 : 调用此接口 , 传入歌手 id, 可获取指定歌手的歌曲列表及当前登录账号的 `listened` 收听标记。需登录 Cookie。

**必选参数：**

`singer_id`： 歌手 id（也兼容 `id`）

**可选参数：**

`page`： 页码，默认 1

`page_size`： 每页条数，默认 50（也兼容 `pagesize`）

**接口地址：** `/artist/memory/listened`

**调用例子：** `/artist/memory/listened?singer_id=5826&page=1&page_size=50`

### 获取歌手专辑

说明 : 调用此接口 , 传入歌手 id, 可获得歌手专辑

**必选参数：**

`id`： 歌手 id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

`sort`: 排序，hot : 热门, new: 最新

**接口地址：** `/artist/albums`

**调用例子：** `/artist/albums?id=6539`

### 获取歌手单曲

说明 : 调用此接口 , 传入歌手 id, 可获得歌手歌曲

**必选参数：**

`id`： 歌手 id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

`sort`: 排序，hot : 热门, new: 最新

**接口地址：** `/artist/audios`

**调用例子：** `/artist/audios?id=6539`

### 获取歌手 MV

说明 : 调用此接口 , 传入歌手 id, 可获得歌手 MV

**必选参数：**

`id`： 歌手 id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

`tag`: official: 官方版本，live：现场版本，fan：饭制版本，artist: 歌手发布, all: 获取全部，默认为获取全部

**接口地址：** `/artist/videos`

**调用例子：** `/artist/videos?id=6539`

### 关注歌手

说明：调用此接口, 传入歌手 id, 可以关注该歌手（需要登录）

**必选参数：**

`id`: 歌手 id

**接口地址：** `/artist/follow`

**调用例子：** `/artist/follow?id=6539`

### 取消关注歌手

说明：调用此接口, 传入歌手 id, 可以取消关注该歌手（需要登录）

**必选参数：**

`id`: 歌手 id

**接口地址：** `/artist/unfollow`

**调用例子：** `/artist/unfollow?id=6539`

### 获取关注歌手新歌

说明：调用此接口, 可以获取用户已关注的歌手新歌（需要登录）

**可选参数：**

`last_album_id`: 最后专辑 id

`pagesize`: 每页页数, 默认为 30,

`opt_sort`: 排序，1：时间，2：亲密度，默认为 1(时间)

**接口地址：** `/artist/follow/newsongs`

**调用例子：** `/artist/follow/newsongs`

### 获取视频 url

说明 : 传入的视频的 hash, 可以获取对应的视频的 url

**必选参数：**

`hash`: 视频 hash

**接口地址：** `/video/url`

**调用例子：** `/video/url?hash=3B5EE16299F703AEB0E5C28CB152EDF0`

### 获取歌曲 MV

说明 : 传入 album_audio_id/MixSongID 获取歌曲 相对应的 mv

**必选参数：**

album_audio_id: 专辑音乐 id (album_audio_id/MixSongID 均可以), 可以传多个，每个以逗号分开,

**可选参数：**

fields: 支持多个，每个以逗号分隔，支持的值有：mkv,tags,h264,h265,authors

**接口地址：** `/kmr/audio/mv`

**调用例子：** `/kmr/audio/mv?album_audio_id=32155307` `/kmr/audio/mv?album_audio_id=32155307&fields=mkv,tags`

### 获取 KTV 模式背景视频

说明：调用此接口，传入一个或多个歌曲 album_audio_id，可批量获取 KTV 模式使用的背景视频（MV）信息，包含歌曲信息、MV 信息、各清晰度视频 hash 与播放地址、版权权限、音频/MV 起止时间等。需登录 Cookie（`userid`、`token`）。

**必选参数：**

`album_audio_id`： 专辑音乐 id（album_audio_id/MixSongID），可以传多个，每个以逗号分开（也兼容 `album_audio_ids`、`mixsongid`）

**可选参数：**

`quality`： 视频清晰度，默认 2（对应 qhd）

`video_id`： 指定视频 id，默认 0 由服务端自动匹配；无正式 MV 时返回兜底背景视频

**接口地址：** `/ktv/bg/video`

**调用例子：** `/ktv/bg/video?album_audio_id=64656859`、`/ktv/bg/video?album_audio_id=245296580,64656859,191425204,433486443`、`/ktv/bg/video?album_audio_id=64656859&quality=2`

### 获取视频相关信息

说明 : 传入的视频的 hash, 可以获取对应的视频的相关信息

**必选参数：**

`hash`: 视频 hash，可以传多个，以逗号隔开

**接口地址：** `/video/privilege`

**调用例子：** `/video/privilege?hash=3B5EE16299F703AEB0E5C28CB152EDF0`

### 获取视频详情

说明：调用此接口，可以获取视频详情，可以获取更高清的视频 hash

**必选参数：**

`id`: 视频 id/video id

**接口地址：** `/video/detail`

**调用例子：** `/video/detail?id=11517822`

### 新歌速递

说明：调用此接口，可以获取新歌速递（5 个分类 Tab）

**可选参数：**

- `tab`：分类 Tab，`all`=全部（默认）、`chinese`=华语、`eu`=欧美、`korea`=韩国、`japan`=日本；也支持中文值
- `type`：直接指定 rank_id（兼容旧参数），全部=0、华语=21608、欧美=28、韩国=24045、日本=24047
- `page`：页码，默认 1
- `pagesize`：每页条数，默认 100
- `area_code`：地区码，默认 1
- `userid`：用户 ID，默认取 cookie.userid

**接口地址：** `/top/song`

**调用例子：**

- `/top/song`（默认全部）
- `/top/song?tab=japan&page=1&pagesize=100`
- `/top/song?type=21608`（华语，兼容旧调用）

**注意事项：**

- `total` 为该 Tab 当前总条数，会随新歌上架每日变化；各 Tab 返回条数通常不同（如韩国/日本可能不足 100）。
- `page=0` 会被服务端归一为第 1 页。
- `page * pagesize > total` 时，上游返回的 `data` 是**空对象 `{}` 而非空数组 `[]`**，且 `error_code` 仍为 `0`。调用方需先判断 `Array.isArray(body.data)` 再遍历，否则会抛异常。

### 场景音乐列表

说明：调用此接口，可以场景音乐列表

**接口地址：** `/scene/lists`

**调用例子：** `/scene/lists`

### 场景音乐详情

说明：调用此接口，可以场景音乐详情

**必选参数：**

`id`: 场景音乐 scene_id

**接口地址：** `/scene/module`

**调用例子：** `/scene/module?id=9`

### 获取场景音乐讨论区

说明：调用此接口，可以获取场景音乐讨论区

**必选参数**

`id`: 场景音乐 scene_id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

`sort`: 排序，rec: 推荐，hot: 热门，new: 最新, 默认为推荐

**接口地址：** `/scene/list/v2`

**调用例子：** `/scene/list/?id=9`

### 获取场景音乐模块 Tag

说明：调用此接口，可以获取场景模块 Tag

**必选参数**

`id`: 场景音乐 scene_id

`module_id`: 场景音乐 module_id

**可选参数：**

**接口地址：** `/scene/module/info`

**调用例子：** `/scene/module/info?id=9&module_id=83`

### 获取场景音乐歌单列表

说明：调用此接口，可以获取场景音乐歌单列表

**必选参数**

`tag_id`: 场景音乐 tag_id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

**接口地址：** `/scene/collection/list`

**调用例子：** `/scene/collection/list?tag_id=42391`

### 获取场景音乐视频列表

说明：调用此接口，可以获取场景音乐视频列表

**必选参数**

`tag_id`: 场景音乐视频 tag_id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

**接口地址：** `/scene/video/list`

**调用例子：** `/scene/video/list?tag_id=42399`

### 获取场景音乐音乐列表

说明：调用此接口，可以获取场景音乐音乐列表

**必选参数**

`id`: 场景音乐 scene_id

`module_id`: 场景音乐 module_id

`tag`: 场景音乐 tag_id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

**接口地址：** `/scene/audio/list`

**调用例子：** `/scene/audio/list?id=9&module_id=173&tag=42391`

### 每日推荐

说明：调用此接口，可以获取每日推荐列表

**可选参数：**

`platform`：设备类型，默认为 ios,支持 android 和 ios

**接口地址：** `/everyday/recommend`

**调用例子：** `/everyday/recommend`

### 历史推荐

说明：调用此接口，可以获取历史推荐

**可选参数：**

`mode`：当 mode 为 list 时，则返回历史推荐列表，当 mode 为 song 时则返回当前歌曲列表，支持参数为：list 和 song,

`history_name`: 当 mode 为 song 该参数为必选参数。

`date`: 当 mode 为 song 该参数为必选参数。

`platform`：设备类型，默认为 ios,支持 android 和 ios

**接口地址：** `/everyday/history`

**调用例子：** `/everyday/history` `/everyday/history?mode=song&history_name=RT_336d5ebc5436534e61d16e63ddfca327_20240106&date=20240106`

### 风格推荐

说明：调用此接口，可以获取风格推荐

**可选参数：**

`platform`：设备类型，默认为 ios,支持 android 和 ios

`tagids`：支持多个，每个以逗号分隔，该接口下可获取 tag 信息

**接口地址：** `/everyday/style/recommend`

**调用例子：** `/everyday/style/recommend` `/everyday/style/recommend?tagids=S14,S15,S16`

### 首页刷歌推荐

说明：调用此接口，可以获取首页"刷歌"（发现页沉浸式）推荐歌曲列表

**可选参数：**

`pagesize`：每次返回的推荐歌曲数量，默认为 4

`today_play_num`：今日已播放歌曲数，影响推荐去重与排序，默认为 0

`recall_type`：召回类型，默认为 song

**接口地址：** `/home/discover`

**调用例子：** `/home/discover` `/home/discover?pagesize=10`

### 排行列表

说明：调用此接口，可以获取排行榜列表

**可选参数：**

`withsong`：是否返回歌曲（部分）

**接口地址：** `/rank/list`

**调用例子：** `/rank/list`

### 排行榜推荐列表

说明：调用此接口，可以获取排行榜推荐列表

**接口地址：** `/rank/top`

**调用例子：** `/rank/top`

### 排行榜往期列表

说明：调用此接口，可以获取排行榜往期列表

**必选参数：**

`rankid`：排行榜 id

**可选参数：**

`rank_cid`：排行榜 cid

**接口地址：** `/rank/vol`

**调用例子：** `/rank/vol?rankid=8888`

### 排行榜信息

说明：调用此接口，可以获取排行榜信息

**必选参数：**

`rankid`：排行榜 id

**可选参数：**

`rank_cid`：排行榜 cid

`album_img`：是否返回专辑图片，1：返回，0：不返回，默认返回

`zone`：排行榜 zone

**接口地址：** `/rank/info`

**调用例子：** `/rank/info?rankid=8888`

### 排行榜歌曲列表

说明：调用此接口，可以获排行榜歌曲列表

**必选参数：**

`rankid`：排行榜 id

**可选参数：**

`rank_cid`：若需要返回往期歌曲列表，则该参数为必填，否则默认返回最新一期，[`/rank/vol`](#排行榜往期列表) 返回值中，`volid` 则为该参数

`page`： 页码

`pagesize`: 每页页数, 默认为 30

**接口地址：** `/rank/audio`

**调用例子：** `/rank/audio?rankid=8888` `/rank/audio?rankid=8888&rank_cid=76442`

### 歌曲收藏数

说明 : 调用此接口 , 传入音乐 mixsongids 参数 , 可获得该音乐的收藏数( 不需要登录 )

**必选参数：**

`mixsongids`：音乐 mixsongid，多个以逗号分隔

**接口地址：** `/favorite/count`

**调用例子：** `/favorite/count?mixsongids=368015985,368015986` `/favorite/count?mixsongids=368015985`

### 歌曲评论数

说明 : 调用此接口 , 传入音乐 hash/special_id 参数 , 可获得该音乐的评论数( 不需要登录 )

**必选参数：**

`hash`：音乐 hash

`special_id`：为 评论下的 special_child_id 字段

**接口地址：** `/comment/count`

**调用例子：** `/comment/count?hash=98eb07ad8eaf74bf56dece55518ad63e` `/comment/count?special_id=20505418`

### 歌曲评论

说明 : 调用此接口 , 传入音乐 mixsongid 参数 , 可获得该音乐的所有评论 ( 不需要登录 )

**必选参数：**

`mixsongid`：音乐 mixsongid

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

`show_classify`： 是否返回分类列表，0 为不返回，1 为返回

`show_hotword_list`：是否返回热词，0 为不返回，1 为返回

`ver`：评论列表版本号，默认取环境变量 `CMT_VER`，未设置时为 `6`

**接口地址：** `/comment/music`

**调用例子：** `/comment/music?mixsongid=302362878`

### 发送歌曲评论

说明：向普通歌曲评论池发送顶层评论，需要登录。该接口使用 `fc4be23b4e972707f36b8a828a93ba8a` 评论池，与 `/song/barrage/send` 的歌曲弹幕池不同。仅传
`mixsongid` 时会先调用歌曲评论查询接口，自动解析 `special_id` 和歌曲名称。

**必选参数：**

`mixsongid` / `special_id`：至少传入一个。推荐传 `mixsongid`；直接传 `special_id` 时可同时传 `name`

`content`：评论文本；与 `images` 至少提供一项

`images`：图片数组，元素包含 `url`（必填）、`width`、`height`，最多 9 张；与 `content` 至少提供一项

**可选参数：**

`name`：歌曲显示名称

**接口地址：** `/comment/music/send`

**调用例子：**

```bash
curl -X POST http://127.0.0.1:3000/comment/music/send \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","mixsongid":"302362878","content":"评论内容"}'
```

> 发布评论可能触发手机号验证、内容审核或账号风控。成功请求会产生真实公开内容，请勿自动重试。

### 歌曲评论-上传评论图片

说明：上传评论图片，需要登录。图片会上传到酷狗的 `cmtimg` 对象存储，返回可直接写入评论 `images` 字段的图片地址。支持 JPG、PNG、WebP，单张最大 10MB。

**必选参数：**

`imgFile`：图片 base64 / dataURL；也可使用 `Content-Type: application/octet-stream` 直接传图片二进制请求体

**接口地址：** `/comment/image/upload`

**调用例子：**

```bash
curl -X POST http://127.0.0.1:3000/comment/image/upload \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","imgFile":"data:image/png;base64,..."}'
```

上传成功后会返回 `data.url`，再将其作为评论 `images` 数组中的 `url` 传入发送评论接口即可。

### 歌曲评论-根据分类返回

说明 : 调用此接口 , 传入音乐 mixsongid 和 type_id 参数 , 可获得该音乐的分类评论 ( 不需要登录 )

**必选参数：**

`mixsongid`：音乐 mixsongid

`type_id`：分类 id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

`sort`：排序，1 为正序，2 为倒序

**接口地址：** `/comment/music/classify`

**调用例子：** `/comment/music/classify?mixsongid=302362878&type_id=12`

### 歌曲评论-根据热词返回

说明 : 调用此接口 , 传入音乐 mixsongid 和 hot_word 参数 , 可获得该音乐的热词评论 ( 不需要登录 )

**必选参数：**

`mixsongid`：音乐 mixsongid

`hot_word`：热词

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

**接口地址：** `/comment/music/hotword`

**调用例子：** `/comment/music/hotword?mixsongid=302362878&hot_word=生活`

### 歌曲评论-新版评论主列表

说明 : 调用此接口 , 传入音乐 mixsongid 和评论池 code 参数 , 可获得该音乐的新版评论主列表

**必选参数：**

`mixsongid`：音乐 mixsongid

`code`： 评论池 code

**可选参数：**

`page`： 页码，默认为 1

`pagesize`: 每页页数, 默认为 20

`tag`： 评论标签，默认 5

`hash`： 歌曲 hash

`show_classify`： 是否返回分类列表，0 为不返回，1 为返回

`show_hotword_list`：是否返回热词，0 为不返回，1 为返回

`ret_images`：是否返回评论图片，默认 1

**接口地址：** `/comment/music/main`

**调用例子：** `/comment/music/main?mixsongid=302362878&code=你的评论池code`

### 歌曲评论-点赞排行

说明 : 调用此接口 , 传入音乐 mixsongid 、歌曲 hash 和评论池 code , 可获得该音乐按点赞数排序的评论列表

**必选参数：**

`mixsongid`：音乐 mixsongid

`hash`：歌曲 hash（提交给 `extdata` 与 `schash`，也可传 `schash` 或 `extdata`）

`code`： 评论池 code

**可选参数：**

`page`： 页码，默认为 1

`pagesize`: 每页页数, 默认为 20

`ret_images`：是否返回评论图片，默认 1

**接口地址：** `/comment/rank/topliked`

**调用例子：** `/comment/rank/topliked?mixsongid=302362878&hash=你的歌曲hash&code=你的评论池code`

### 歌曲评论-最新评论

说明 : 调用此接口 , 传入音乐 mixsongid 、歌曲 hash 和评论池 code , 可获得该音乐按时间倒序的最新评论列表

**必选参数：**

`mixsongid`：音乐 mixsongid

`hash`：歌曲 hash（提交给 `extdata` 与 `schash`，也可传 `schash` 或 `extdata`）

`code`： 评论池 code

**可选参数：**

`page`： 页码，默认为 1

`pagesize`: 每页页数, 默认为 20

`ret_images`：是否返回评论图片，默认 1

**接口地址：** `/comment/rank/newest`

**调用例子：** `/comment/rank/newest?mixsongid=302362878&hash=你的歌曲hash&code=你的评论池code`

### 楼层评论

说明 : 调用此接口 , 传入资源 special_id 和资源类型 tid 和资源 mixsongid 参数, 可获得该资源的歌曲楼层评论

**必选参数：**

`special_id`：为 评论下的 special_child_id 字段

`mixsongid`：为 歌曲的 mixsongid

`tid`：评论 id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

**接口地址：** `/comment/floor`

**调用例子：** `/comment/floor?special_id=100285259&mixsongid=302362878&tid=678433417`

### 发送楼层评论

说明：在歌曲、专辑或歌单的评论楼层中发送回复，需要登录。底层使用 `commentsv2/reply`，不是发送顶层评论的 `commentsv3/add`。

**必选参数：**

`special_id`：评论资源 `special_child_id`

`tid`：楼层所属的顶层评论 ID

`content`：回复文本

**可选参数：**

`resource_type`：资源类型，可选 `song`、`album`、`playlist`，默认 `song`

`code`：直接指定评论池 code，优先级高于 `resource_type`

`pid`：直接回复目标的评论 ID；回复顶层评论时不传或传 `0`

`is_t`：是否直接回复顶层评论。不传时，`pid=0` 自动取 `1`，否则取 `0`

`mixsongid`：歌曲 mixsongid，用于歌曲楼层查询和名称解析

`name`：资源名称；不传时会先调用 `/comment/floor` 尝试解析

`reply_user_name`、`reply_content`：被回复用户和原评论内容；两者都提供时，会按客户端格式拼接为 `回复内容//@用户名:原评论`

**接口地址：** `/comment/floor/send`

**调用例子：**

```bash
curl -X POST http://127.0.0.1:3000/comment/floor/send \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","special_id":"100285259","mixsongid":"302362878","tid":"678433417","content":"回复内容"}'
```

> 发布楼层回复可能触发手机号验证、内容审核或账号风控。发送接口不会自动重试。

### 删除评论

说明：删除自己在歌曲、专辑或歌单评论池中的评论，需要登录。仅传 `mixsongid` 时会先调用歌曲评论查询接口，自动解析 `special_id`。

**必选参数：**

`cid`：要删除的评论 ID（列表返回的评论 `id` 字段）

`mixsongid` / `special_id`：至少传入一个。推荐传 `mixsongid`，自动反查最可靠；直接传 `special_id` 时必须取评论列表返回的 `special_child_id`（如
`148401`），**不要**用发送评论响应里的 `special_id`

**可选参数：**

`tid`：楼层所属的顶层评论 ID；删除楼层回复（楼中楼）时必传

`resource_type`：资源类型，可选 `song`、`album`、`playlist`，默认 `song`

`code`：直接指定评论池 code，优先级高于 `resource_type`

**接口地址：** `/comment/music/del`

**调用例子：**

```bash
curl -X POST http://127.0.0.1:3000/comment/music/del \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","mixsongid":"302362878","cid":"123"}'
```

### 歌单评论

说明 : 调用此接口 , 传入歌单 id 参数 , 可获得该歌单的所有评论 ( 不需要登录 )

**必选参数：**

`id`：歌单 global_collection_id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

`show_classify`： 是否返回分类列表，0 为不返回，1 为返回

`show_hotword_list`：是否返回热词，0 为不返回，1 为返回

**接口地址：** `/comment/playlist`

**调用例子：** `/comment/playlist?id=collection_3_1373407643_366_0`

### 发送歌单评论

说明：向歌单评论池发送顶层评论，需要登录。未传 `name` 时会先调用歌单评论查询接口尝试解析歌单名称。

**必选参数：**

`id`：歌单 `global_collection_id`

`content`：评论文本；与 `images` 至少提供一项

`images`：图片数组，元素包含 `url`（必填）、`width`、`height`，最多 9 张；与 `content` 至少提供一项

**可选参数：**

`name`：歌单名称；目标歌单没有历史评论、无法自动解析名称时建议显式传入

**接口地址：** `/comment/playlist/send`

**调用例子：**

```bash
curl -X POST http://127.0.0.1:3000/comment/playlist/send \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","id":"collection_3_1373407643_366_0","name":"歌单名称","content":"评论内容"}'
```

### 专辑评论

说明 : 调用此接口 , 传入 专辑 id 参数 , 可获得该专辑的所有评论 ( 不需要登录 )

`id`：专辑 id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30

`show_classify`： 是否返回分类列表，0 为不返回，1 为返回

`show_hotword_list`：是否返回热词，0 为不返回，1 为返回

**接口地址：** `/comment/album`

**调用例子：** `/comment/album?id=10729818`

### 发送专辑评论

说明：向专辑评论池发送顶层评论，需要登录。未传 `name` 时会先调用专辑评论查询接口尝试解析专辑名称。

**必选参数：**

`id`：专辑 ID

`content`：评论文本；与 `images` 至少提供一项

`images`：图片数组，元素包含 `url`（必填）、`width`、`height`，最多 9 张；与 `content` 至少提供一项

**可选参数：**

`name`：专辑名称；目标专辑没有历史评论、无法自动解析名称时建议显式传入

**接口地址：** `/comment/album/send`

**调用例子：**

```bash
curl -X POST http://127.0.0.1:3000/comment/album/send \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","id":"10729818","name":"小心思","content":"评论内容"}'
```

> 歌单和专辑评论同样可能进入审核。发送接口不会自动重试。

### 提交听歌历史

说明：提交听歌历史后，支持在其他设备上查看听歌历史

**必选参数：**

`mxid`： 专辑音乐 id (album_audio_id/MixSongID 均可以)

**可选参数：**

`ot`：当前时间戳, 秒级，不要传入毫秒级，否者会返回错误，或者从 [`获取服务器时间`](#获取服务器时间) 中获取

`pc`: 当前播放次数，更新播放次数，当服务器的值大于传入值时，将维持服务最大值，否则更新

**接口地址：** `/playhistory/upload`

**调用例子：** `/playhistory/upload?mxid=32155307`

### 获取服务器时间

说明：获取服务器时间，返回服务器时间戳

**接口地址：** `/server/now`

**调用例子：** `/server/now`

### 刷刷

说明：获取刷刷视频

**接口地址：** `/brush`

**调用例子：** `/brush`

### AI 推荐

说明：传入 album_audio_id/MixSongID 获取 AI 推荐歌曲

**必选参数：**

`album_audio_id`： 专辑音乐 id (album_audio_id/MixSongID 均可以), 可以传多个，每个以逗号分开,

**接口地址：** `/ai/recommend`

**调用例子：** `/ai/recommend?album_audio_id=274565080` `/ai/recommend?album_audio_id=274565080,68435124`

### 曲谱 - 获取歌曲曲谱

说明 : 调用此接口，传入歌曲 album_audio_id/MixSongID 可获得该歌曲的曲谱，注意：需要自己解析，别问我，我也看不懂

**必选参数：**

`album_audio_id`：音乐的 mixsongid/album_audio_id

**可选参数：**

`instruments`：曲谱类型 默认为 1，1：吉他， 2：尤克里里，3：钢琴，4：简谱

`level`： 等级/难度 默认为 0， 吉他（1: 进阶, 2：基础，0：中级），尤克里里/钢琴（0：基础，1：进阶）,简谱（0：基础）

**接口地址：** `/sheet/song`

**调用例子：** `/sheet/song?album_audio_id=68435136`

### 曲谱 - 曲谱详情

说明 : 调用此接口，传入曲谱 opern_id 可获得该曲谱详情，**注意：需要自己解析，别问我，我也看不懂**

**必选参数：**

`opern_id`：曲谱 id,

**接口地址：** `/sheet/detail`

**调用例子：** `/sheet/detail?id=68435136_1_0`

### 曲谱 - 曲谱排行榜

说明 : 调用此接口，可以获取推荐排行榜

**可选参数：**

`instruments`：曲谱类型 默认为 1，1：吉他， 2：尤克里里，3：钢琴，4：简谱

`level`： 等级/难度 默认为 0， 吉他（1: 进阶, 2：基础，0：中级），尤克里里/钢琴（0：基础，1：进阶）,简谱（0：基础）

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/sheet/rank`

**调用例子：** `/sheet/rank`

### 曲谱 - 曲谱广场

说明 : 调用此接口，可以获取推荐曲谱

**可选参数：**

`instruments`：曲谱类型 默认为 1，1：吉他， 2：尤克里里，3：钢琴，4：简谱

`level`： 等级/难度 默认为 0， 吉他（1: 进阶, 2：基础，0：中级），尤克里里/钢琴（0：基础，1：进阶）,简谱（0：基础）

`page`：页数

`pagesize `: 每页页数, 默认为 30

`tagid`: 标签, 通过 `/sheet/tags` 获取

**接口地址：** `/sheet/explore`

**调用例子：** `/sheet/explore`

### 曲谱 - 曲谱标签

说明 : 调用此接口，可以获取曲谱标签

**接口地址：** `/sheet/tags`

**调用例子：** `/sheet/tags`

### 频道 - 获取用户所有频道

说明：登录后调用此接口，可以获取用户所有订阅的频道

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/youth/channel/all`

**调用例子：** `/youth/channel/all`

### 频道 - 详情

说明：调用此接口，传入 `global_collection_id / channel_id` 可以获取频道详情

**必选参数：**

`global_collection_id`：频道 id (global_collection_id / channel_id 均可以), 可以传多个，每个以逗号分开,

**接口地址：** `/youth/channel/detail`

**调用例子：** `/youth/channel/detail?global_collection_id=11576464149`

### 频道 - 频道安利

说明：调用此接口，传入 `global_collection_id / channel_id` 可以获取频道安利

**必选参数：**

`global_collection_id`：频道 id (global_collection_id / channel_id 均可以)

**接口地址：** `/youth/channel/amway`

**调用例子：** `/youth/channel/amway?global_collection_id=11576464149`

### 频道 - 相似频道

说明：调用此接口，传入 `global_collection_id / channel_id` 可以获取相似频道

**必选参数：**

`channel_id`：频道 id (global_collection_id / channel_id 均可以)

**接口地址：** `/youth/channel/similar`

**调用例子：** `/youth/channel/similar?channel_id=11576464149`

### 频道 - 订阅

说明：登录后调用此接口， 传入 `global_collection_id / channel_id` 可订阅频道

**必选参数：**

`global_collection_id`：频道 id (global_collection_id / channel_id 均可以)

**可选参数：**

`t`：1 为订阅，0 为取消订阅，不传默认为订阅

**接口地址：** `/youth/channel/sub`

**调用例子：** `/youth/channel/sub?global_collection_id=11576464149` `/youth/channel/sub?global_collection_id=11576464149&t=0`

### 频道 - 音乐故事

说明：调用此接口，传入 `global_collection_id / channel_id` 可以获取音乐故事

**必选参数：**

`global_collection_id`：频道 id (global_collection_id / channel_id 均可以)

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/youth/channel/song`

**调用例子：** `/youth/channel/song?global_collection_id=11576464149`

### 频道 - 音乐故事详情

说明：调用此接口，传入 `global_collection_id / channel_id` 和 `fileid` 可以获取音乐故事详情

**必选参数：**

`global_collection_id`：频道 id (global_collection_id / channel_id 均可以)

`fileid`: 音乐故事 fileid

**接口地址：** `/youth/channel/song/detail`

**调用例子：** `/youth/channel/song/detail?global_collection_id=11576464149&fileid=1720958083456581`

### 动态 - 最常访问

说明：登录后调用此接口，可以获取经常访问的频道和用户

**接口地址：** `/youth/dynamic/recent`

**调用例子：** `/youth/dynamic/recent`

### 获取用户公开的音乐

说明：调用此接口，可以获取用户公开的音乐

**必选参数：**

`userid`：用户 id

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/youth/user/song`

**调用例子：** `/youth/user/song?userid=1354894105`

### 听书 - 每日推荐

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/longaudio/daily/recommend`

**调用例子：** `/longaudio/daily/recommend`

### 听书 - 排行榜推荐

**接口地址：** `/longaudio/rank/recommend`

**调用例子：** `/longaudio/rank/recommend`

### 听书 - VIP 推荐

**接口地址：** `/longaudio/vip/recommend`

**调用例子：** `/longaudio/vip/recommend`

### 听书 - 每周推荐

**接口地址：** `/longaudio/week/recommend`

**调用例子：** `/longaudio/week/recommend`

### 听书 - 专辑详情

**必选参数：**

`album_id`: 专辑 id 可以传多个，每个以逗号分开,

**接口地址：** `/longaudio/album/detail`

**调用例子：** `/longaudio/album/detail?album_id=56655759`

### 听书 - 专辑音乐列表

**必选参数：**

`album_id`: 专辑 id 可以传多个

**接口地址：** `/longaudio/album/audios`

**调用例子：** `/longaudio/album/audios?album_id=56655759`

### 歌曲详情 - 歌曲成绩单

说明：调用此接口，可以获取`歌曲详情`里面的`歌曲成绩单`信息

**必选参数：**

`album_audio_id`： 专辑音乐 id (album_audio_id/MixSongID 均可以),

**接口地址：** `/song/ranking`

**调用例子：** `/song/ranking?album_audio_id=32155307`

### 歌曲详情 - 歌曲成绩单详情

说明：登陆后调用此接口，可以获取更详细的歌曲成绩单信息

**必选参数：**

`album_audio_id`： 专辑音乐 id (album_audio_id/MixSongID 均可以),

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址：** `/song/ranking/filter`

**调用例子：** `/song/ranking/filter?album_audio_id=32155307`

### 酷狗音乐指数-基础数据

说明：调用此接口，传入歌曲 mixsongid，可获取歌曲指数、指数排名、累计听众等基础数据（包含 `rank`、`rank_diff`、`exponent`、`exponent_diff`、`listener_num`、`listener_num_incr`、`date` 等字段）。

**必选参数：**

`mixsongid`： 歌曲 mixsongid/album_audio_id（也兼容 `album_audio_id`）

**可选参数：**

`scid`： 场景 id，默认 0

**接口地址：** `/song/exponent`

**调用例子：** `/song/exponent?mixsongid=312274678`、`/song/exponent?album_audio_id=312274678`

### 酷狗音乐指数-榜单数据

说明：调用此接口，传入歌曲 album_audio_id（mixsongid），可获取该歌曲在各榜单的历史上榜记录、最高排名、上榜次数等数据（包含 `normal_list`、`custom_list`）。

**必选参数：**

`album_audio_id`： 歌曲 album_audio_id/mixsongid（也兼容 `mixsongid`）

**可选参数：**

`is_get_all`： 是否获取全部榜单，默认 1

`stats_keys`： 自定义统计项 key，默认 `song_kg_rank_cn_style`

**接口地址：** `/song/exponent/rank`

**调用例子：** `/song/exponent/rank?album_audio_id=312274678`、`/song/exponent/rank?mixsongid=312274678`

### 酷狗音乐指数-历史趋势

说明：调用此接口，传入歌曲 mixsongid，可获取歌曲指数按天变化的历史趋势数据（包含 `count`、`lists`，每项含 `date` 与 `exponent`）。

**必选参数：**

`mixsongid`： 歌曲 mixsongid/album_audio_id（也兼容 `album_audio_id`）

**可选参数：**

`lastday`： 查询最近天数，默认 30

**接口地址：** `/song/exponent/trend`

**调用例子：** `/song/exponent/trend?mixsongid=312274678&lastday=30`、`/song/exponent/trend?album_audio_id=312274678`

### 播放页侧边栏关联数据

说明：调用此接口，传入歌曲 mixsongid 与歌手 id，可获取播放页左侧栏关联数据（包含歌手记忆 `singer_memory`、歌曲记忆 `song_memory`、专辑、歌手勋章、VIP 成长、星光卡、实时收听数、已购音频、演唱会、听歌等级、音效推荐等）。需登录 Cookie。

**必选参数（以下至少传入一个）：**

`mixsongid`： 歌曲 mixsongid/album_audio_id（也兼容 `album_audio_id`），仅传该参数时可获取实时收听数等歌曲侧数据

`singerid`： 歌手 id（也兼容 `singer_id`），仅传该参数时可获取歌手专辑等歌手侧数据

**可选参数：**

`play_quality`： 播放音质，默认 1

`quality_bit_index`： 音质比特位索引，默认 2

`sound_eq_id`： 音效 id，默认 `A1`

`sound_eq_type`： 音效类型，默认 1

`plat`： 平台标识，默认 1

`data_type`： 数据类型，默认 0

`data_ver`： 数据版本，默认 3

`system_return_all`： 是否返回全部系统数据，默认 1

**接口地址：** `/play/page/related`

**调用例子：** `/play/page/related?mixsongid=32201262&singerid=5097`、`/play/page/related?album_audio_id=32201262&singer_id=5097`

### 听歌报告 - 月度报告

说明：获取某个月的听歌报告数据（听歌天数、时长、口味、歌手榜、年度关键词等）。
官方年度报告 H5（activity.kugou.com）即逐月调用本接口汇总年度数据；当月数据需月结后可用。
来自官方客户端抓包还原（gateway.kugou.com/lstatistics2）。**需要登录（token）。**

**必选参数：**

`month`：月份，`yyyyMM` 格式，如 `202611`

**接口地址：** `/user/month/report`

**调用例子：** `/user/month/report?month=202611&token=xxx&userid=xxx`

### 听歌报告 - 月度推荐

说明：获取某个月的听歌报告推荐歌曲列表与听歌人群类型（如 `type: "white_collar"`）。
**需要登录（token）。**

**必选参数：**

`ym`：月份，`yyMM` 格式，如 `2611`（注意与月度报告的 `yyyyMM` 不同）

**接口地址：** `/user/month/recommend/sheet`

**调用例子：** `/user/month/recommend/sheet?ym=2611&token=xxx&userid=xxx`

### 听歌报告 - 年度报告

说明：获取年度听歌报告完整数据（`year_data` 约 100 个字段：365 天听歌日历、歌手榜、
5 年歌手/风格趋势、歌词意象、周/小时画像、城市、季节、创作者数据、听歌人群等）。
对应官方年度报告 H5 主数据接口（gateway.kugou.com/inventory2018）。**需要登录（token）。**

**可选参数：**

`year`：年份，默认 `2026`（对应 `biz=v2026`，服务端按此返回对应年度报告）

**接口地址：** `/user/year/report`

**调用例子：** `/user/year/report?year=2026&token=xxx&userid=xxx`

### 验证码 - 获取验证码格式

说明：碰到错误码 20028 时，可调用该接口获取验证码的格式。

**必选参数：**

`eventid`：当请求出现错误码为 20028 时，一般会返回

**接口地址：** `/get/verify/info`

**调用例子：** `/get/verify/info?eventid=gz_tx_event_xxx`

### 验证码 - 验证验证码格式

说明：通过验证码后通过该请求验证。（支持腾讯验证码、手机验证码、微信/QQ 第三方绑定验证等）

**必选参数：**

`eventid`：当请求出现错误码为 20028 时，一般会返回

`v_type`：`/get/verify/info` 下获取

`verifycode`：通过滑块验证码等获取（v_type=23/32 时）

`sid`：通过 wasm 获取，具体可查看 `public\login_captcha.html`

`edt`：同上

**接口地址：** `/verify/user/info`

**调用例子：** `/verify/user/info?eventid=gz_tx_event_xxx&v_type=xx&verifycode=xxx&sid=xxx&edt=xxx`

### 验证码 - 微信/QQ 第三方验证

说明：当 `/get/verify/info` 返回的 `v_type` 为第三方绑定验证类型时，提交 QQ / 微信授权信息完成验证。
协议依据官方 H5 安全验证页（h5.kugou.com/apps/verify）与酷狗安卓客户端反编译结果还原。

**v_type 对照表：**

| v_type | 含义 | 说明 |
|---|---|---|
| 16 | 登录验证 - 绑定QQ | 登录时要求验证已绑定的 QQ |
| 17 | 登录验证 - 绑定手机 | 同上（手机号） |
| 18 | 登录验证 - 绑定微信 | 登录时要求验证已绑定的微信 |
| 24 | 复验 QQ | 要求重新验证已绑定的 QQ |
| 25 | 复验微信 | 要求重新验证已绑定的微信 |
| 35 | 风控 - 绑定QQ | 要求绑定 QQ（建议先调 `/bind/openplat/verify`） |
| 36 | 风控 - 绑定手机 | 要求绑定手机 |
| 37 | 风控 - 绑定微信 | 要求绑定微信（建议先调 `/bind/openplat/verify`） |

**必选参数（v_type = 16/18/24/25/35/37 时）：**

`openid`：第三方授权 openid

`access_token`：第三方授权 access_token（自动进入 AES 加密信封）

**可选参数：**

`third_appid`：第三方应用 ID，留空自动使用酷狗内置 appid（来自安装包反编译：
正式版 QQ `205141` / 微信 `wx79f2c4418704b4f8`；概念版 QQ `101706348` / 微信 `wx72b795aca60ad321`）

`third_code`：微信授权 code（微信验证时可选，自动进入加密信封）

`verify_data`：验证凭证串，留空时按官方 H5 格式自动拼装：

- QQ：`qq_openid=<openid>;qq_token=<access_token>[;qq_clientid=<third_appid>]`
- 微信：`wechat_openid=<openid>;wechat_token=<access_token>[;wechat_appid=<third_appid>;wechat_code=<third_code>]`

`sessionid`：`/get/verify/info` 返回的验证会话 ID

**接口地址：** `/verify/user/info`

**调用例子：**

`/verify/user/info?eventid=gz_tx_event_xxx&v_type=18&openid=xxx&access_token=xxx&third_code=xxx&sid=xxx&edt=xxx`

浏览器验证可打开 `public\login_captcha.html`（或 `login_captcha_simulate.html`），
登录触发 20028 后会自动识别第三方验证类型并展示 QQ / 微信凭证表单。

### 验证码 - 绑定第三方账号

说明：对应官方 H5 `bindOpenplat`（updateservice）。当 `v_type` 为 35/37（风控要求绑定第三方）时，
先调用本接口完成绑定，再调用 `/verify/user/info`（仅需 `eventid` + `v_type`）确认。

**必选参数：**

`partnerid`：`1` = QQ，`36` = 微信（与 `get_verify_info` 返回的 `partnerid_map` 一致）

`openid` / `access_token`：第三方授权凭证

**可选参数：**

`third_appid`：第三方应用 ID

`third_code`：微信授权 code（微信绑定时）

`plat`：`1` = 安卓（默认），`2` = iOS

**接口地址：** `/bind/openplat/verify`

**调用例子：** `/bind/openplat/verify?partnerid=36&openid=xxx&access_token=xxx&third_code=xxx`

### 验证码 - 查询第三方账号绑定状态

说明：对应官方 H5 `checkThirdBind`。当绑定返回 `error_code=30710`（第三方账号已绑定其他酷狗账号）时，
查询冲突账号信息。

**必选参数：**

`partnerid`：`1` = QQ，`36` = 微信

`openid` / `access_token`：第三方授权凭证

**接口地址：** `/check/third/bind`

**调用例子：** `/check/third/bind?partnerid=1&openid=xxx&access_token=xxx`

### 听歌识曲

说明：调用此接口，传入 PCM 音频数据（`application/octet-stream`），可识别歌曲信息。**该接口必须使用 POST 请求**

**必选参数：**

`data`：PCM 音频二进制数据（16bit 采样，通过 POST body 以 `application/octet-stream` 格式传入）

**接口地址：** `/audio/match`

**调用例子：** 使用 POST 请求，`Content-Type: application/octet-stream`，body 为 PCM 二进制数据

```javascript
// 前端示例
const res = await fetch('/audio/match', {
  method: 'POST',
  headers: { 'Content-Type': 'application/octet-stream' },
  body: pcmArrayBuffer,
});
```

### 获取已购单曲

说明：登录后调用此接口，可以获取用户已购买的单曲列表，返回歌曲详情及音频信息（需要登录）

**可选参数：**

`page`：页数

`pagesize`：每页页数，默认为 50

**接口地址：** `/user/purchased/songs`

**调用例子：** `/user/purchased/songs`

### 获取已购专辑

说明：登录后调用此接口，可以获取用户已购买的专辑列表（需要登录）

**可选参数：**

`page`：页数

`pagesize`：每页页数，默认为 15

**接口地址：** `/user/purchased/albums`

**调用例子：** `/user/purchased/albums`

### 获取听歌等级信息

说明：获取并上报用户听歌等级信息（听歌时长），登录后调用。支持两种调用方式：

- **查询**（默认）：返回服务器当前累计听歌时长、等级与积分
- **上报**：传入 `d_sec`（本地累计听歌秒数）与 `diff_sec`（本次新增秒数），同步本地累计时长

统一使用 **lite v2 协议**（`userinfo.user.kugou.com/v2/get_grade_info`），不再根据平台切换 v4。

**必选参数（登录态）：**

`cookie`：登录凭证，需包含 `token`、`userid`，建议同时包含 `mid`、`dfid`

**可选参数：**

`uuid`：设备 UUID，默认从 cookie 的 uuid / KUGOU_API_GUID 读取，否则为 `-`

`type`：类型，默认为 `1`

**上报参数：**

`d_sec`：本地累计听歌秒数（须大于等于服务器当前值）

`diff_sec`：本次新增秒数，请按正常听歌节奏调用

`y_type`：年份类型，默认为 `0`

`m_type`：音乐类型，默认为 `0`

**接口地址：** `/user/grade/info`

**调用例子：**

查询：`/user/grade/info?cookie=token%3Dxxx%3Buserid%3D123`

上报：`/user/grade/info?cookie=token%3Dxxx%3Buserid%3D123&d_sec=123456&diff_sec=600&uuid=xxx`

**返回示例：**

```json
{
  "status": 1,
  "error_code": 0,
  "data": {
    "d_sec": 125755,
    "duration": 2095,
    "p_grade": 3,
    "p_current_point": 3809,
    "p_grade_point": 3000,
    "p_next_grade": 4,
    "p_next_grade_point": 6000,
    "servertime": "2026-08-05 23:10:40"
  }
}
```

### 上报听歌时长

**接口地址：** `POST /user/listen/report`

上报真实播放的开始、结束事件。结束时可联动 `/user/grade/info` 同步听歌时长。登录凭证可通过 `Authorization: token=...;userid=...` 或 `cookie` 传递。

| 参数                            | 说明                                                                                                           |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| `event`                         | 必填，`start` 或 `end`                                                                                         |
| `mixsongid`                     | 必填，歌曲 mixsongid                                                                                           |
| `uuid`、`mid`                   | 设备标识；uuid 为 32 位字母数字。支持从 cookie 的 `uuid` / `KUGOU_API_GUID`、`mid` / `KUGOU_API_MID` 读取      |
| `device_model`、`dev`           | 可选，设备名称优先取 `device_model`、`dev`，否则复用 cookie / 环境变量 `KUGOU_API_DEV`，缺省为 `KuGouMusicApi` |
| `system_version`                | 可选，系统版本；兼容默认值为 `9`                                                                               |
| `screen_width`、`screen_height` | 可选，屏幕宽高（正整数像素）；默认 `1920`、`1080`                                                              |
| `local_ip`                      | 可选，事件中的设备本地 IPv4/IPv6 地址；默认 `0.0.0.0`，表示未提供具体地址                                      |
| `duration`                      | end 必填，实际播放毫秒数，扣除暂停及拖动进度的影响                                                             |
| `state`                         | end 的播放结束状态，默认 `完整播放`                                                                            |
| `d_sec`、`diff_sec`             | end 可选，必须同时提供。分别为查询所得累计基线和本次新增秒数；传入后联动等级同步                               |

设备名称复用项目已有的 dev 配置；系统版本和屏幕尺寸的默认值来自参考报文，并非自动识别结果。设备名称在设备查询、事件及报文头中保持一致；系统版本同步用
于事件、报文头和 User-Agent。 `local_ip` 不读取请求来源、不自动查询公网 IP，也不改变 HTTP 出口或代理设置。同一次播放的开始、结束应使用一致的设备参数；
修改机型、系统版本或屏幕尺寸会重新建立会话。

**请求示例：** 设备及登录信息通过 cookie 提供。

```json
{ "event": "start", "mixsongid": 260403475 }
```

```json
{ "event": "end", "mixsongid": 260403475, "duration": 60000, "state": "完整播放", "d_sec": 120, "diff_sec": 60 }
```

不传同步参数时返回 CSCC 响应；传入后返回 `data: { report, grade, playback_accepted, grade_synced }`，分别表示两步结果。 CSCC 失败仍继续等级同步；至少
一步成功返回 HTTP 200，两步均失败返回 HTTP 502。请求成功不代表累计时长立即更新，服务端可能延迟显示；请勿因此重复上报。接口不自动重试。HTTP 调用时，播
放上报与等级信息的查询、上报均需在 URL query 中携带每次变化的 `timestamp`，避免命中响应缓存（POST 也一样，放在 body 中不能绕过 URL 缓存）。例如
：`POST /user/listen/report?timestamp=1788850000000`。程序化调用：`user_listen_report(params)`。

### 编辑内容黑名单

说明：登录后调用此接口，可以添加/移除内容黑名单中的歌曲或歌手（黑名单内容不会出现在猜你喜欢、每日推荐等推荐场景中）

**必选参数：**

歌曲（`label=song`，默认）：

`hash`: 歌曲 hash（FileHash）

歌手（`label=singer`）：

`singerid`: 歌手 ID

**可选参数：**

`name`: 显示名（歌曲为 `歌手 - 歌名`，歌手为歌手名），仅用于客户端展示，可省略

`mixsongid`: 歌曲 MixSongID（`label=song` 时建议传入，用于客户端展示与跳转）

`label`: 黑名单类型，`song`（歌曲，默认）或 `singer`（歌手）

`isDelete`: 传 `1` 时为从黑名单移除，不传或传 `0` 为添加

`items`: 批量条目（JSON 数组字符串，`[{"k":"...","v":"..."}]` 结构，传入时忽略上述单条参数）

`moduleId`: 场景标识（KG-TID），默认 473（黑名单管理），可选 474（猜你喜欢）、18（每日推荐）、30（主题歌单）

**接口地址：** `/blacklist`

**调用例子：** `/blacklist?hash=B3A52A7A958BF0AED0EBFBA2E9A818B7&mixsongid=32100650&name=周杰伦 - 晴天`（添加歌曲），
`/blacklist?label=singer&singerid=3520&name=周杰伦`（添加歌手）， `/blacklist?label=singer&singerid=3520&name=周杰伦&isDelete=1`（移除歌手）

**返回示例：**

```json
{ "status": 1, "error_code": 0, "data": "操作成功" }
```

### 获取内容黑名单

说明：登录后调用此接口，可以获取内容黑名单中的歌曲或歌手列表

**可选参数：**

`label`: 黑名单类型，`song`（歌曲，默认）或 `singer`（歌手）

`page`: 页数，默认为 1

`pagesize`: 每页页数，默认为 30，上限 500（条目总数为返回的 `total`，可翻页获取全量）

`moduleId`: 场景标识（KG-TID），默认 473（黑名单管理），可选 474（猜你喜欢）、18（每日推荐）、30（主题歌单）

**接口地址：** `/blacklist/list`

**调用例子：** `/blacklist/list`，`/blacklist/list?label=singer&page=1&pagesize=100`

**返回示例：**

```json
{
  "status": 1,
  "error_code": 0,
  "data": {
    "label": "song",
    "source": 3,
    "page": 1,
    "pagesize": 30,
    "total": 1,
    "items": [
      {
        "song_k": "b3a52a7a958bf0aed0ebfba2e9a818b7",
        "song_v": "{\"n\":\"周杰伦 - 晴天\",\"m\":\"32100650\",\"t\":\"1786957745\"}",
        "t": 1786957745
      }
    ]
  }
}
```

### 获取歌手单曲（新版）

说明 : 调用此接口 , 传入歌手 id, 可获得歌手歌曲（新版接口），每条歌曲带作者列表（`authors`），支持多歌手。

**必选参数：**

`id`： 歌手 id

**可选参数：**

`page`： 页码

`pagesize`: 每页页数, 默认为 30（**上限 100**，超过返回 `error_code=20010`）

`sort`: 排序，hot : 热门, new: 最新

**接口地址：** `/artist/audios/new`

**调用例子：** `/artist/audios/new?id=6539`

### 概念版 - AI 免费听（页面）

说明：酷狗概念版「发现 / 免费听」Tab 的页面接口族，对应客户端 `AIFreeListenFragment` → `AIFreeListenPage`。四个接口均为只读、无需登录（游客可调用），身份固定为概念版（`appid=3116`、`clientver=11621`），签名使用概念版固定盐（与 `platform` 环境变量无关）。切换场景后的两个取歌接口见下两节：场景取歌 `/ai/free/scene/song`、红心Radio / 小众Radio 取歌 `/ai/free/radio/song`。

**列表不含播放地址**：`/ai/free/recommend` 只返回歌曲元数据（`audio_info` 的各类 hash、`album_info`、`authors`、`filesize` 等），播放地址在点播时另行获取。列表项里的 `trans_param.hash_offset.end_ms=60000` 是 60 秒试听切片元数据，不是播放地址。

**歌曲类型**：`data.list[].ai_song_type` 为 `1` 普通歌曲、`2` AI 翻唱、`3` AI 歌曲；三类字段不同，播放取 URL 的链路也不同。

**`card_info`**：`{card_title, card_id:3107}`。`card_title` 随 `source` 变化——`source=2` 为 `免费听`，`source=1` 为 `AI免费听`（多次请求稳定复现）。

**推荐歌曲**

**可选参数：**

`page`：页码，默认 1（最小 1，`0` 返回 `errcode=20010`）

`pagesize`：每页数量，默认 6（App 页面主列表值）；服务端单次上限 30，传 `31/40/50` 静默截断为 30，`>=100` 返回 `20010`

`source`：推荐来源，`2` 页面主列表（默认），`1` 发现页「AI 免费听」卡片（3107，请求体只带 `page/pagesize/source`）；`0/3` 返回 `20010`

`userid`：用户 ID，默认取 cookie；仅 `source=2` 写入请求体（游客 0）

**接口地址：** `/ai/free/recommend`

**调用例子：** `/ai/free/recommend`，`/ai/free/recommend?source=1&pagesize=6`，`/ai/free/recommend?page=2`

**页面配置**

说明：返回 `data.aifreecard`（卡片/入口开关）与 `data.homepage_default_tab`（首页默认 Tab，客户端写入本地偏好 `auto_to_free_listen_tab`）。`homepage_default_tab` 随账号/运营配置变化，实测见过 `0` 与 `1`。

**接口地址：** `/ai/free/config`

**调用例子：** `/ai/free/config`

**场景列表**

说明：返回 `data.scenes[]`，每项含 `scene_id`、`scene_name`、`icon_url`/`home_icon_url`/`home_icon_dark_url`、`tagid`、`sort`。实网 9 个场景；客户端的场景面板会再插入一个本地「默认」项，因此界面共 10 个入口——「默认」没有服务端 `scene_id`，不要从响应里找。列表属运行时配置，`tagid` 与顺序可能随运营调整。`tagid` 为负值的两个场景（红心Radio `-1` / 小众Radio `-2`）不走场景取歌接口，需改用 `/ai/free/radio/song`。

**接口地址：** `/ai/free/scene`

**调用例子：** `/ai/free/scene`

**写歌提示文案**

说明：返回 `data.copywriting_list`（实网 50 条），供「做同款」弹窗的输入框随机取一条作为提示语。该接口只在用户点开「做同款」弹窗时由客户端发起，页面加载不请求。

**接口地址：** `/ai/free/copywriting`

**调用例子：** `/ai/free/copywriting`

> 旧路由 `/ai/recommend/song` 保留兼容（同一上游接口，默认 `pagesize=30`），新接入建议使用 `/ai/free/recommend`。

### 概念版 - AI 免费听（场景取歌）

说明：酷狗概念版「免费听」页面切换到某个场景后拉取的歌曲队列，对应客户端 `GetSceneRadioRecommendProtocol`，上游 `concepts/v1/scene/concept_scene_song`。响应 `data.list[]` 是歌曲实体（含 `hash`/`songname`/`singerinfo`/`album_info`/`audio_info`/`ticket_info` 等），与 `/ai/free/recommend` 的列表项嵌套部分一致、顶层键更多，但没有 `ai_song_type`。`ticket_info{album_audio_id, ticket, open_time}` 是播放票据，取播放地址时随请求带上（`ticket` + `open_time`）。

**没有 `page`**：`pagesize` 表示「本次要几首」，服务端按该值返回（实测 4/5/6 均生效）并按内部游标推进，`data.is_end` 为 1 表示已无更多。客户端进场景先要 6 首，之后每次要 5 首。

**红心Radio / 小众Radio 不走本接口**：二者的 `tagid` 为负值（-1 / -2），上游返回 `errcode=39950`；本服务对 `tagid <= 0` 直接返回参数错误，请改用 `/ai/free/radio/song`。

**必选参数：**

`tagid`：场景标签 ID，取自 `/ai/free/scene` 返回的 `tagid`（不是 `scene_id`），正整数

**可选参数：**

`pagesize`：本次请求数量，默认 5（协议默认值）

**接口地址：** `/ai/free/scene/song`

**调用例子：** `/ai/free/scene/song?tagid=112807`，`/ai/free/scene/song?tagid=88104&pagesize=6`

### 概念版 - AI 免费听（红心Radio / 小众Radio 取歌）

说明：场景面板里「红心Radio」「小众Radio」的取歌接口。二者的 `tagid` 为负值（-1 / -2），不走场景取歌，而是复用酷狗「私人FM」接口（上游 `persnfm.service/v2/personal_recommend`，概念版身份），区别只在 `mode`：红心Radio 为 `normal`，小众Radio 为 `small`。需要登录态才是个性化结果；不带 `token` 时服务端照常返回，但那是未登录的通用推荐。

**取歌是有会话的流程**（与其它免费听接口不同）：先发 `action=login` 取首批歌曲（实测 5 首）；之后每次切歌发 `action=play`，带上上一首的 `hash`/`songid`/`playtime` 与本地剩余数 `remain_songcnt`，服务端只在剩余不足时才在响应里补歌（实测剩余 4 补 5 首，5 与 8 不补）。响应 `data.song_list[]` 是私人FM 的完整歌曲对象，每首带 `tracker_info{auth, module_id, open_time}`，即免费听的播放票据。

**可选参数：**

`mode`：`normal` 红心Radio（默认），`small` 小众Radio

`action`：`login` 取首批歌曲（默认），`play` 切歌时上报并补歌

`remain_songcnt`：本地剩余未播放数，默认 0

`hash` / `songid` / `playtime`：`action=play` 时上一首的 hash（小写）、songid、播放秒数

`cur_mark`：上一批响应的 `data.cur_mark`

`is_overplay`：为真时上送 `is_overplay=1`

`vipType` / `song_pool_id`：VIP 类型（默认取 cookie 的 `vip_type`）、歌曲池 ID（默认 0）

**接口地址：** `/ai/free/radio/song`

**调用例子：** `/ai/free/radio/song`，`/ai/free/radio/song?mode=small`，`/ai/free/radio/song?action=play&hash=…&songid=…&playtime=30&remain_songcnt=4`

### 概念版 - 免费听（旧路由，兼容保留）

说明：酷狗概念版上的免费听推荐流，与 `/ai/free/recommend` 为同一上游接口。响应 `data.list` 为歌曲实体（含 `songname`/`filename`、`album_audio_id`/`mixsongid`、`album_info`、`authors`，hash 位于 `audio_info.hash`），可直接作为歌曲信息使用。

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

`source`: 推荐来源，`2` 为 AI 免费听列表（默认）；传 `1` 对应发现页「AI 免费听」卡片（客户端固定 pagesize=6）

**接口地址：** `/ai/recommend/song`

**调用例子：** `/ai/recommend/song`，`/ai/recommend/song?source=1&pagesize=6`

### 组队领取 VIP - 获取本期活动信息（需要登陆，该接口为测试接口，仅限概念版使用）

说明：登录后调用此接口，可以获取本次组队活动信息

**接口地址**： `/team/period/info`

**调用例子**： `/team/period/info`

### 组队领取 VIP - 获取用户组队信息（需要登陆，该接口为测试接口，仅限概念版使用）

说明：登录后调用此接口，可以获取用户组队信息，比如是否加入队伍或自己创建队伍

**必选参数：**

`period_id`：本期活动信息返回的`id`字段

**接口地址**： `/team/my/status`

**调用例子**： `/team/my/status?period_id=280`

### 组队领取 VIP - 获取用户自己的队伍信息（需要登陆，该接口为测试接口，仅限概念版使用）

说明：登录后调用此接口，可以获取用户自己组建的队伍信息

**必选参数：**

`period_id`：本期活动信息返回的`id`字段

**接口地址**： `/team/my/info`

**调用例子**： `/team/my/info?period_id=280`

### 组队领取 VIP - 创建用户自己的组队队伍（需要登陆，该接口为测试接口，仅限概念版使用）

说明：登录后调用此接口，可以创建用户自己的组队队伍获取 vip

**必选参数：**

`period_id`：本期活动信息返回的`id`字段

**接口地址**： `/team/my`

**调用例子**： `/team/my?period_id=280`

### 组队领取 VIP - 加入组队队伍（需要登陆，该接口为测试接口，仅限概念版使用）

说明：登录后调用此接口，可以加入别人的组队队伍

必选参数：`team_code`：欲加入队伍的组队码

**接口地址**： `/team/join`

**调用例子**： `/team/join?team_code=j9n0fd`

### 音效 - 耳机列表

说明：调用此接口，可以获取支持音效的耳机列表。

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址**： `/effects/brand`

**调用例子**： `/effects/brand`

### 音效 - 耳机音效

说明：调用此接口，可以获取支持对应耳机音效列表。

**必选参数：**

`brand_id`：耳机 brand_id

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址**： `/effects/brand/detail`

**调用例子**： `/effects/brand/detail?brand_id=77`

### 音效 - 通用耳机音效

说明：调用此接口，可以获取通用耳机音效。

**接口地址**： `/effects/match`

**调用例子**： `/effects/match`

### 音效 - 明星音效

说明：调用此接口，可以获取明星音效。

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址**： `/effects/artist`

**调用例子**： `/effects/artist`

### 音效 - 汽车列表

说明：调用此接口，可以获取汽车列表。

**接口地址**： `/effects/car/brand`

**调用例子**： `/effects/car/brand`

### 音效 - 汽车音效

说明：调用此接口，可以获取支持对应汽车音效列表。

**必选参数：**

`rel_id`：汽车 id

**可选参数：**

`page`：页数

`pagesize `: 每页页数, 默认为 30

**接口地址**： `/effects/car/brand`

**调用例子**： `/effects/car/brand/lists?rel_id=15`

### 修改个人资料

说明：修改登录账号的昵称、性别、生日、个性签名、地区等资料。仅需登录态，无需账号密码。

**可选参数（至少提供一项）：**

`nickname`：昵称

`sex`：性别，`0` 女 / `1` 男 / `2` 保密

`birthday`：生日，格式 `yyyy-MM-dd`，传空串可清空

`signature`：个性签名，传空串可清空

`province`：省份名

`city`：城市名

`memo`：备注

`tags`：标签，传空串可清空

`photo`：头像文件名（一般不直接传，改头像请用 `/user/update/avatar`）

**接口地址**： `/user/update`

**调用例子**： `/user/update?signature=这是新签名&sex=1`

> 注意：cookie 中含 `;` 分隔符，用 GET 查询串传递容易被截断，建议改用 POST body 传 `cookie` 字段：
>
> ```bash
> curl -X POST http://127.0.0.1:3000/user/update \
>   -H 'Content-Type: application/json' \
>   -d '{"cookie":"token=xxx;userid=xxx","signature":"这是新签名"}'
> ```

### 修改头像

说明：上传并更换账号头像。内部分两步完成：先把图片传到酷狗图床拿到文件名，再写入个人资料。

**必选参数：**

`imgFile`：图片数据，支持 base64 字符串、dataURL（`data:image/jpeg;base64,...`）。仅接受 JPEG / PNG / GIF / BMP / WEBP，非图片数据会被拦截并返回 400

**可选参数：**

`filename`：上传文件名，默认 `avatar.jpg`

**接口地址**： `/user/update/avatar`

**调用例子**：

```bash
curl -X POST http://127.0.0.1:3000/user/update/avatar \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","imgFile":"<base64>"}'
```

返回体在原响应基础上追加 `photo`（图床文件名）与 `pic`（完整头像 URL）两个字段。

### 获取歌曲弹幕

说明：获取歌曲播放器使用的旧弹幕池。该弹幕池的资源代码为 `articulossong`，与 `/comment/music` 使用的普通歌曲评论池不同，不应把两者数量混为一谈。不需要
登录。

**必选参数（二选一）：**

`hash`：歌曲 hash，接口会自动解析弹幕资源 ID

`special_id`：弹幕资源 ID，即响应中的 `special_child_id` / `childrenid`

**可选参数：**

`mixsongid`：歌曲 mixsongid（即 `album_audio_id`）

`name`：歌曲显示名称

`page`：页码，默认 1

`pagesize`：每页数量，默认 20

**接口地址：** `/song/barrage`

**调用例子：** `/song/barrage?hash=043C4DA61870CD55C1240F0FA6744C94&page=1&pagesize=20`

### 发送歌曲弹幕

说明：向歌曲弹幕池发送一条弹幕。需要登录。仅传 `hash` 时，接口会先查询并解析 `special_id`。

**必选参数：**

`content`：弹幕文本

`special_id` / `hash`：至少传入一个，含义同“获取歌曲弹幕”

**可选参数：**

`mixsongid`：歌曲 mixsongid

`name`：歌曲显示名称

**接口地址：** `/song/barrage/send`

**调用例子：**

```bash
curl -X POST http://127.0.0.1:3000/song/barrage/send \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","hash":"043C4DA61870CD55C1240F0FA6744C94","mixsongid":"302362878","content":"弹幕内容"}'
```

### 获取视频弹幕

说明：获取 MV 播放器展示的弹幕。客户端底层复用 MV 评论池。不需要登录。

**必选参数（二选一）：**

`video_id`：视频 ID

`hash`：MV hash，接口会自动解析视频 ID；`mkv_sd_hash`、播放清晰度 hash 均可由上游服务映射到同一视频

**可选参数：**

`name`：视频名称

`page`：页码，默认 1

`pagesize`：每页数量，默认 20

**接口地址：** `/video/barrage`

**调用例子：** `/video/barrage?video_id=17633253&page=1&pagesize=20`

### 发送视频弹幕

说明：向 MV 视频弹幕池发送一条弹幕。需要登录。仅传 `hash` 时，接口会先查询并解析 `video_id`。

**必选参数：**

`content`：弹幕文本

`video_id` / `hash`：至少传入一个，含义同“获取视频弹幕”

**可选参数：**

`name`：视频名称

`pid`：回复目标评论 ID；不传表示发送顶层弹幕

**接口地址：** `/video/barrage/send`

**调用例子：**

```bash
curl -X POST http://127.0.0.1:3000/video/barrage/send \
  -H 'Content-Type: application/json' \
  -d '{"cookie":"token=xxx;userid=xxx","video_id":"17633253","name":"借梦不还","content":"弹幕内容"}'
```

> 发送接口会产生真实公开内容。请先用读取接口确认资源 ID，并避免对同一请求进行自动重试。

### 概念版听歌等级榜（含听歌经验倍率）

说明：获取概念版「我的 → 听歌等级」页的榜单（全球年榜 / 省月榜 / 市周榜）与本人听歌经验倍率。登录后调用。

!> 接口来自概念版内嵌 H5 页（mobileCallProtocol 请求族），请求体加密已完整还原，本项目可本地构造 `p` / `params`，只需登录态即可调用（无需客户端密文）。`userid` 必须与 `token` 所属账号一致（否则 `error_code=20018`）；`mid` / `uuid` / `dfid` 服务端不做强校验。

**可选参数：**

`rank_type`：榜单类型，`2`=全球年榜（默认）、`3`=省月榜、`4`=市周榜

`page`：页码（默认 1）

`page_size`：每页条数（默认 30，客户端页面使用 100）

`userid`：用户 id（默认取 cookie 的 `userid`，必须与 token 所属账号一致）

`mid` / `dfid`：设备标识（默认取 cookie，可不传）

`kg_devid`：透传客户端请求头 `KG-DEVID`（设备绑定串，可提高请求成功率）

`p` / `params`：旧用法兼容，传客户端密文则整体透传（一般无需使用）

**接口地址：** `/youth/listen/level/rank`

**调用例子：** `/youth/listen/level/rank?cookie=token%3Dxxx%3Buserid%3D123&rank_type=3&page_size=100`

响应要点：

- `p_speed_info`：倍率档位表 `{p0:"1", p1:"1.5", p2:"2", p3:"2.5"}`，随每份响应下发
- `p_speed`：本人当前倍率（字符串）；`rank_list[]` 每个条目带各自的 `p_speed` 与完整 `vipinfo`
- `rank_percent`：本人排名百分位，对应页面「TOP xx%」角标（如 `43` → `TOP43%`），随榜单而异；配套 `rank_distance`（距榜首分数差）、`rank`、`province_id`/`city_id`（行政区划）
- 三个榜单的识别：全球年榜 `total` 1000（top 分数量级十万+）、省月榜 / 市周榜 `total` 100（top 分数量级递减）；响应 `rank_type` 不足以单独区分榜单，建议结合首条目与分数总量判断。H5 页面本人排名横幅文案写作「你的听歌数据在全球月排名」，与页面 tab 标签「全球年榜」及 tab key `globalYear` 不一致，属产品文案笔误，以 tab 定义为准
- 响应中大量 `"total":500` 是概念版会员的 `vip_limit_quota`（每日配额），与榜单 `total` 无关
- 等级线字段：`p_grade` / `p_grade_point` / `p_current_grade_min` / `p_next_grade` / `p_next_grade_point` / `p_next_grade_min` / `p_remain_grade_min`
- `point`（各榜上榜分数快照）与 `p_current_point`（实时听歌值）分离；`duration` 为播放时长统计，独立于倍率

### 概念版会员结构查询（v1，含成长值）

说明：批量查询用户的会员结构（主站会员 `main_vip_list[]` + 概念版业务会员 `busi_vip_list[]`）。网关 v1 版响应为数组形态，并多出概念版成长体系字段 `svip_level` / `svip_score`；与 `/user/batch/union/vipinfo`（v2，map 形态）并存，需要成长值字段时使用本接口。

**可选参数：**

`useridlist`：用户 id 列表，最多 20 个，可用数组、逗号/空格分隔的字符串或单个数字（默认本人）

`product_type`：`busi_vip_list` 过滤类型，默认 `svip`（可传 `tvip` / `wvip`，空串返回全部）

`busi_type`：业务类型，默认 `concept`

`get_type`：默认 `3`

`kugouid`：当前账号 kugouid（默认取 cookie 的 `userid`）

`clienttoken`：客户端 token（默认取 cookie 的 `token`）

**接口地址：** `/user/batch/union/vipinfo/v1`

**调用例子：** `/user/batch/union/vipinfo/v1?useridlist=123456789,987654321`

### 概念版听歌排行（周榜/总榜）

说明：概念版 App「我的 → 听歌排行」页的榜单数据（抓包协议 `RecentPlayRankProtocol`，`listenservice.kugou.com/v3/get_list`）。与旧的 `/user/listen`（v2 协议）相互独立，两者可并存使用。需登录；userid 必须与 token 所属账号一致，否则上游返回空榜/错误。

**可选参数：**

`type`：`0` 为最近一周榜（默认），`1` 为累计总榜。页面加载会同时请求两种类型。

`userid` / `token`：默认取 cookie；也可单独传入。

`mid` / `dfid`：设备标识，默认取 cookie，可不传。

响应要点：`data.lists[]` 为歌曲列表（含 `listen_count` 听歌次数与歌曲元数据），`data.total_week` / `data.total_history` 分别为周榜与累计榜的歌曲数，`data.listen_total` 为总听歌次数。

**接口地址：** `/youth/listen/rank`

**调用例子：** `/youth/listen/rank?cookie=token%3Dxxx%3Buserid%3D123&type=1`

### 概念版听歌排行总数与封面

说明：概念版「我的 → 听歌排行」页的听歌总数与顶部三张封面（`listenservice.kugou.com/v3/get_listen_total`）。与 `/youth/listen/rank` 使用同一套协议，需登录。

响应：`data.listen_total` 为累计听歌次数，`data.cover` 为逗号分隔的三张封面 URL。

**接口地址：** `/youth/listen/rank/total`

**调用例子：** `/youth/listen/rank/total?cookie=token%3Dxxx%3Buserid%3D123`

### 概念版听歌历史云同步上传

说明：概念版 App「听歌历史 → 云端同步」的上传接口（`HistoryCloudUploadSongsProtocol`，`gateway.kugou.com/playhistory/youth/v1/upload_songs`）。与旧版 `/playhistory/upload`（`playhistory/v1/upload_songs`）走不同网关与协议，两者可并存使用。需登录；userid 必须与 token 所属账号一致。

请求体为 `{songs:[{mxid,ot,pc,op}],userid,token,type}`，query 使用概念版固定盐签名（与 `/youth/listen/rank` 同款）。`songs` 超过 100 条时自动按客户端行为分批串行发送，响应合并 `uploaded_mix_ids` / `upload_result`。

**必选参数（二选一）：**

`songs`：批量记录数组，元素可为 mxid 数字或 `{mxid,ot,pc,op}` 对象（`ot` 秒级，`pc` 播放次数，`op` 1=新增/0=删除）。

`mxid`：单条记录的专辑音乐 id（MixSongID），兼容旧版 `/playhistory/upload` 用法。

**可选参数：**

`ot` / `pc` / `op`：单条用法的默认值（默认当前秒级时间 / 1 / 1）。

`type`：设备类型，默认 `1`（概念版手机端）。

`userid` / `token`：默认取 cookie。

`mid` / `dfid`：设备标识，默认取 cookie，可不传。

响应要点：`data.bp` 为下次同步断点，`data.uploaded_mix_ids` 为已上传的 mxid，`data.upload_result` 为逐条结果。

**接口地址：** `/youth/playhistory/upload`

**调用例子：** `/youth/playhistory/upload?cookie=token%3Dxxx%3Buserid%3D123&mxid=32155307&pc=1`

### 概念版听歌历史云同步拉取

说明：概念版 App「听歌历史 → 云端同步」的拉取接口（`HistoryFetchProtocol`，`gateway.kugou.com/playhistory/youth/v1/get_songs`）。与旧版 `/user/history`（`playhistory/v1/get_songs`）走不同网关与不同协议，和 `/youth/playhistory/upload` 组成完整双向同步。需登录；userid 必须与 token 所属账号一致。

query 使用概念版固定盐签名（与 `/youth/listen/rank` 同款，body 为空串）：`appid=3116` / `clientver=11621` / `type=1` / `uuid=-` / `userid` / `token` / `bp` / `dfid` / `mid`。

**可选参数：**

`bp`：上次同步断点（形如 `ot:ot2:mxid`），首次可留空；传入上传接口返回的 `data.bp` 可拉取增量记录。

`type`：设备类型，默认 `1`（概念版手机端）。

`userid` / `token`：默认取 cookie。

`mid` / `dfid`：设备标识，默认取 cookie，可不传。

响应要点：`data.bp` 为下次同步断点，`data.has_more` 表示是否还有更多，`data.songs[]` 为云端记录（`mxid` / `ot` / `pc` / `op`，含歌曲元数据 `info`）。

**接口地址：** `/youth/playhistory/get`

**调用例子：** `/youth/playhistory/get?cookie=token%3Dxxx%3Buserid%3D123` 或 `/youth/playhistory/get?cookie=token%3Dxxx%3Buserid%3D123&bp=1700000000%3A1699999999%3A12345678`

### 概念版智能分类定义

说明：概念版 App「我的收藏 → 单曲」列表头部的智能分类卡片（`IntelligentFilterDataModel.c`，`gateway.kugou.com/recentcollect/classification_youth/v1/get_version`）。返回当前账号的卡片定义（cid / 名称 / 歌曲数 / 成卡门槛 / 列表版本）与分组信息，对应卡片墙与「更多」页。需登录；userid 必须与 token 所属账号一致。

query 只有 6 个公共参数（`appid=3116` / `clientver=11621` / `clienttime` / `dfid` / `mid` / `uuid=-`），登录态放在 JSON body `{userid, token, total_ver}` 里（本接口的 userid 全小写）；签名使用概念版固定盐，body 原文参与签名。

**可选参数：**

`total_ver`：本地已缓存的分类版本号（上次响应的 `data.total_ver`），首次传 `0` 或不传。

`userid` / `token`：默认取 cookie。

`mid` / `dfid`：设备标识，默认取 cookie，可不传。

响应要点：`data.list[]` 为卡片定义——`cid` 卡片类型、`name` 卡片名、`count` 歌曲数、`first_song` 首曲（`mixsongid` / `scid`，用于取封面）、`condition.count` 成卡门槛、`list_ver` 列表版本、`sid`（歌手卡片为歌手 id，其余为 `"0"`）；`data.list2[]` 为分组（`name` / `cids` / `max_card_count`）；`data.total_ver` 用于下次请求，`data.next_sync_time` 为建议同步间隔（秒），`data.min_card_count` 为入口展示门槛，`data.is_show_catagory`（字符串）表示入口是否展示。没有分类数据的账号同样返回 `status=1`，但 `list` / `list2` 为空。

`list_ver` 与 `count` 均为 0 的卡片（cid 13 / 15–17 / 19–33）由客户端按歌曲扩展信息在本地计算歌曲，不调用分类歌曲接口（判断方法 `util.favClassify.isLocalCard`）；其余卡片（cid 2 / 3 / 6 / 8–12 / 14 / 18）的歌曲走 `/youth/classify/songs`。

**接口地址：** `/youth/classify/version`

**调用例子：** `/youth/classify/version?cookie=token%3Dxxx%3Buserid%3D123` 或 `/youth/classify/version?cookie=token%3Dxxx%3Buserid%3D123&total_ver=0`

### 概念版智能分类歌曲

说明：点击某张智能分类卡片进入的歌曲列表（`IntelligentFilterDataModel.b`，`gateway.kugou.com/recentcollect/classification_youth/v1/get_songs`）。需登录。query / 签名与 `/youth/classify/version` 相同，body 为 `{userId, token, cid, name, offset, pagesize}`（注意本接口的 `userId` 首字母大写）。

**必选参数：**

`cid`：卡片类型，取分类定义里的 `cid`（歌手卡片为 `14`）。

`name`：卡片名称，取分类定义里的 `name`（歌手卡片为歌手名；中文需 URL 编码）。

**可选参数：**

`offset` / `pagesize`：分页，默认 `0` / `100`（与客户端一致）。翻页时把上一页响应的 `data.offset` 作为下一页的 `offset`，`data.has_more` 为 `1` 表示还有下一页。

`all`：是否按客户端行为自动拉全（循环到 `has_more=0`，单张卡片最多 199 页），默认关闭；开启后 `data.songs` 为合并后的完整列表并追加 `data.pages`（实际页数）；任一页失败则整体失败（与客户端一致），错误体的 `data` 带已获取的 `songs` / `pages`。

`userid` / `token`：默认取 cookie。

`mid` / `dfid`：设备标识，默认取 cookie，可不传。

响应要点：`data.songs[]` 只有 `mixsongid` / `scid`，不含歌名、歌手、封面，可用 `/youth/audio/extend` 补全；`data.name2` 为副标题（抓包中歌手卡片为「近一个月爱听-<歌手名>」）；`data.list_ver` 为列表版本，`data.downgrade` 非 0 表示降级。客户端按卡片的 `list_ver` 缓存歌曲 id 列表，版本一致时不重复请求；客户端只对服务端计算的卡片调用本接口（本地计算卡片仅在本地列表为空时才会退回请求），本地计算卡片的服务端支持情况未实测。

**接口地址：** `/youth/classify/songs`

**调用例子：** `/youth/classify/songs?cookie=token%3Dxxx%3Buserid%3D123&cid=2&name=最近爱听` 或 `/youth/classify/songs?cookie=token%3Dxxx%3Buserid%3D123&cid=14&name=<歌手名>&all=1`

### 概念版歌曲封面

说明：智能分类卡片的封面（`IntelligentFilterDataModel.a`，`expendablekmrcdn.kugou.com/v3/album_audio/cover`）。客户端把卡片首曲的 `mixsongid` 作为 `album_audio_id` 传入。无需登录；`clienttime` / `mid` / `uuid` / `dfid` 走请求头而不进 query，签名只覆盖 query 里的 4 个参数（query 须按字典序排列且 `signature` 在末尾，服务端按 URL 原始顺序校验）。

**必选参数：**

`album_audio_id`：专辑音乐 id（MixSongID）。

**可选参数：**

`mid` / `dfid`：设备标识，默认取 cookie，可不传。

`userid`：仅用于请求头 `KG-FAKE`，默认取 cookie，可不传。

响应要点：`data.album.cover` 为专辑封面（地址含 `{size}` 占位，客户端卡片封面取 `400`、缩略图与取色取 `100`、详情页头部取 `720`），为空时取第一个非空的 `data.authors[].avatar`；`data.album_audio.img` 实测恒为空。查不到封面时返回 `status=1` 且各字段为空（`albumid=0` / `cover=""` / `authors=[]`），调用方需自行回退。

**接口地址：** `/youth/audio/cover`

**调用例子：** `/youth/audio/cover?album_audio_id=32155307`

### 概念版歌曲扩展信息

说明：批量补全歌曲的语种、发行日期、曲风位图、IP 位图与歌手（`MultiTrackHashCompletionProtocol`，`openapicdn.kugou.com/v1/audio/client_bg`）。客户端在计算智能分类卡片前用它补全收藏歌曲的信息（每批 50 个 id，`source=6`，请求头 `KG-TID=700`），并把结果缓存 30 天（配置项默认值）。无需登录；签名只覆盖 query（`data` 为 URL 编码后的 `[{"entity_id":"<id>"}]`），`clienttime` / `mid` / `uuid` / `dfid` 走请求头。

**必选参数：**

`ids`：歌曲 id 列表（`mixsongid`），数组或逗号分隔串；超过 50 个自动分批串行请求，响应 `data` 合并为完整列表并追加 `batches { total, failed }`；单批请求失败或没有数据时跳过该批，全部批次失败才报错（客户端在返回条数与请求条数不一致时还会整批丢弃，本接口保留已返回的部分）。

**可选参数：**

`fields`：返回字段集，逗号分隔的字段名（仅字母 / 数字 / `_` / `.` / `*`），默认 `base,tagmap,extra,ipmap,authors.base`。

`source`：来源，默认 `6`（智能分类链路；收藏列表补全为 `4` + `fields=base`）。

`show_privilege`：是否返回版权信息，默认 `1`。

`tid`：链路标识（请求头 `KG-TID`），默认 `700`。

`mid` / `dfid`：设备标识，默认取 cookie，可不传。

`userid`：仅用于请求头 `KG-FAKE`，默认取 cookie，可不传。

响应要点：`data[]` 与请求 id 顺序对应，每项含 `__status` 与按 `fields` 返回的 `base`（`album_audio_id` / `is_publish` / `language` / `publish_date` 等）、`tagmap.genre0`（曲风位图）、`ipmap.attr0`（IP 位图）、`extra`（`bpm` / `bpm_type` 等）、`authors[].base`（`author_id` / `author_name`）。

**接口地址：** `/youth/audio/extend`

**调用例子：** `/youth/audio/extend?ids=32155307` 或 `/youth/audio/extend?ids=32155307,302362878`

### 概念版会员体系与听歌经验倍率速查

会员身份分两大体系（数据来自 `batch_union_vipinfo` 与等级榜条目的 `vipinfo`）：

**1. 主站会员（`vipinfo` / `main_vip`）关键字段**

| 字段 | 含义 |
|---|---|
| `is_vip` / `vip_type` | 当前是否主站会员 / 会员类型 |
| `user_type` | 当前会员身份码：`0`=非会员、`13`=普通(豪华)VIP、`21`=豪华/超级VIP、`149`=双卡超级、`64`/`5`=边缘编码 |
| `user_y_type` | 年费身份码：`21`=年费超级、`13`/`5`=年费普通、`0`=非年费 —— 2.5× 倍率的判定特征 |
| `m_type` / `y_type` | 月度 / 年度有效性 |
| `m_y_endtime` / `vip_y_endtime` / `su_vip_y_endtime` | 各线年费到期时间 |
| `su_vip_list[]` | 超级 VIP 有效段（`type:1` 常规段、`type:2` 补差段，可多段拼接） |
| `dual_su_vip_begin_time` / `…_end_time` | 双卡超级时段（对应 `user_type=149`） |
| `vip_clearday` / `m_clearday` / `su_vip_clearday` | 清零日（试用/到期清算时间点） |

**2. 概念版业务会员（`busi_vip[]`，`busi_type:"concept"`）关键字段**

| 字段 | 含义 |
|---|---|
| `product_type` | `svip`=概念版主会员；`tvip`=随 svip 附赠的副会员；`wvip`=随心畅听包（听歌权益类型，`busi_vip` 中少见） |
| `is_vip` / `is_paid_vip` | **付费分水岭**：试用/赠送为 `1/0`（倍率掉回 1×），付费为 `1/1` |
| `y_type` | 年费标记（`1`=年费） |
| `vip_limit_quota` | `{"total":500}` svip 每日听歌配额；tvip 为 `{}` 不带 |
| `tvip_remain_second` | tvip 剩余秒数倒计时（付费 svip 样本普遍附带） |
| `latest_product_id` | 产品线指纹（月卡/年卡/升级包等）；**试用/赠送时为空串** |
| `paid_vip_expire_time` | 付费到期时间（试用为空串） |

v1 端点专属：`svip_level` / `svip_score`（概念版成长等级/积分，试用账号为 0）。

**3. 听歌经验倍率四档判定（服务端逻辑，实测归纳）**

| 倍率 | 身份 | 判定特征 |
|---|---|---|
| **1×** | 非会员；免费/试用概念版 VIP | `busi_vip.is_vip=1` 但 **`is_paid_vip=0`** 不加速 |
| **1.5×** | 月度普通会员 | 主站 `user_type=13` 且 `user_y_type=0`；或概念版付费非年费（`is_paid_vip=1` 且 `y_type=0`） |
| **2×** | 年费普通会员，或月度豪华/超级 VIP | `user_y_type=13`/`5`（年费普通）；或 `user_type=21` 且 `user_y_type=0`（超级月卡）；或概念版 `busi_vip.y_type=1`（年费） |
| **2.5×** | 年费豪华/超级 VIP | `user_type=21` **且** `user_y_type=21`（`y_type=1`、`su_vip_list` 含有效段） |

规律：付费 > 免费；年费 > 月费；豪华/超级 > 普通。月卡超级 VIP 与年费普通 VIP 同档（2×），只有年费豪华/超级 VIP 才到 2.5×。免费概念版 VIP 仅提供会员功能体验，**不加速**听歌值入账。

倍率只作用于听歌值（`point`）获取，播放时长（`duration`）独立统计。本体系与 `/user/grade/info`（主站听歌等级）相互独立。

### 概念新歌速递

说明：获取「概念新歌速递」个性化推荐流（index_v3，无 Tab、无 `page/pagesize`，每批 50 条）

**可选参数：**

- `refresh_type`：0=自动刷新，1=手动/常规刷新，默认 1
- `since_id`：续拉锚点，默认 0。可传上一批第一首歌曲的 songid，也可直接传上一批响应的 `data.session`（纯数字时间戳），服务端均接受
- `session`：上一批响应里的 `data.session`
- `user_type`：冷启动标记，默认 0
- `has_cache`：客户端是否有本地缓存，默认 0
- `need_subscribed`：首屏/自动刷新为 1，续拉为 0，默认 1
- `language_ids`：语言/品类筛选
- `tag_ids`：风格标签筛选（本页客户端不传）
- `area_code`：地区码，默认 1
- `history`：去重历史数组或 JSON 字符串
- `userid` / `token`：登录态，默认取 cookie
- `dfid` / `mid` / `device_id` / `qimei36`：设备标识，可省略

**接口地址：** `/newsong/recommend`

**调用例子：**

- `/newsong/recommend`
- `/newsong/recommend?refresh_type=1&since_id=0`
- `/newsong/recommend?session=xxx&language_ids=1`

**续拉与去重：**

- 本接口没有 `page`，续拉就是「再请求一次」并带上 `since_id`（或 `session`）。以 `since_id=<上一批 session>` 连续续拉，每批 50 条且批次间无重复。
- `history` 去重历史会真实生效：在 body 中传入 `[{ "t": "p", "h": ["<hash>"], "i": [<要排除的 songid>] }]`，被指定的歌曲不会出现在本批结果中。
- 即使调用方自行去重，也建议按 `album_audio_id`（`mixId`）而非歌名去重，避免同名不同版本被误合并。

> 该接口与 `/top/song`（5 Tab「新歌速递」，KMR）不是同一个接口：本接口无 Tab、无分页，每次返回一批新的推荐流。

## License

[The MIT License (MIT)](https://github.com/MakcRe/KuGouMusicApi/blob/main/LICENSE)
