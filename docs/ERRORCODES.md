# 酷狗音乐错误码表（从官方客户端提取）

> 数据来源（均为官方渠道安装包，本地解包 + jadx 反编译提取）：
>
> | 客户端 | 版本 | 包 | 提取 dex |
> |---|---|---|---|
> | 酷狗音乐（正式版） | V20.8.8 | `KugouPlayer_201_1_V20.8.8_arm64.apk`（download.kugou.com，2026-12-02） | classes19 / 27 / 28 |
> | 酷狗概念版 | V5.2.9 | `KugouYoung_201_V5.2.9.apk`（download.kugou.com，2026-12-02） | classes4 / 7 / 13 |
>
> 「版本」列标注每个码在两个客户端中的存在情况；所有条目均附官方客户端出处类，可直接复核。
> 两版共用同一套协议与映射代码（同源混淆类），码表以正式版为主、概念版差异单独标注。

---

## 1. 通用业务错误码（`error_code` / `errcode`）

官方映射类：
- 正式版：混淆类 `hr3/b`（方法 `b()`/`d()`/`e()`/`g()`），登录模块 `jo0/d`（LoginPresenterCompl），风控文案 `com/kugou/common/network/b0`
- 概念版：`com/kugou/common/useraccount/utils/b`（同名逻辑），登录模块 `com/kugou/android/app/slide/c`，风控文案 `com/kugou/common/network/w`

| 错误码 | 官方提示文案 | 场景 | 版本 | 出处 |
|---:|---|---|---|---|
| 20001 | 系统错误，请稍后重试 | 通用 | 仅概念版 | 概念版 `utils/b.c()`（正式版映射表中无此码） |
| 20002 | 由于系统升级，功能暂时无法使用，给您带来的不便，敬请谅解！ | 通用 | 两版一致 | 正式版 `hr3/b.g()`；概念版 `utils/b.f()` |
| 20006 | 接口验证失败，请检查 | 登录/账号 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()`（常量 `ERROR_CODE_KUGOULIVE_VIP_CHECK_FAIL=20006`） |
| 20008 | 系统错误，请稍后重试 | 登录/账号 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 20010 | 系统错误，请稍后重试（登录）；昵称字符超出范围（资料） | 登录/资料 | 两版一致 | 正式版 `hr3/b.d()`、`e()`；概念版 `utils/b.c()`（常量 `ERROR_CODE_KUGOULIVE_VIP_PARAMS_ERROR=20010`）、`d()` |
| 20014 | 当前网络环境登录次数过多，请更换网络环境后重试 | 登录 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 20015 | 验证码发送次数过多，请明天重试 | 登录 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 20017 | 登录信息失效（与 20018 同类，触发 token 过期流程） | 通用 | 两版一致 | 正式版 `js0/o0.O()`、`jo0/d`；概念版 `slide/c.java`、`download/DownloadHistroyFragment` |
| 20018 | 登录信息失效，请重新登录（客户端收到后发 `login_token_err` 广播并登出） | 通用 | 两版一致 | 正式版 `hr3/b.g()`、`jo0/d`、`UserLogin`；概念版 `utils/b.f()`、`slide/c.java` |
| 20020 | 验证码失效 | 登录/验证 | 两版一致 | 正式版 `hr3/b.b()`、`d()`；概念版 `utils/b.a()`、`c()` |
| 20021 | 验证码错误 | 登录/验证 | 两版一致 | 正式版 `hr3/b.b()`、`d()`；概念版 `utils/b.a()`、`c()` |
| 20022 | 您输入的内容包含违规词汇，请检查 | 注册/昵称 | 两版一致 | 正式版 `hr3/b.d()`、`e()`；概念版 `utils/b.c()`、`d()` |
| 20028 | 请先通过验证 / 操作过于频繁，稍后再试（文案可由云端配置下发） | 全局风控验证 | 两版一致 | 正式版 `network/b0.b()`、`gr3/a.a()`；概念版 `network/w.a()`、`filemanager/job/i.java` |
| 20030 | 试听/播放次数已用尽（客户端日志 `play limite count`） | 歌曲 URL | 仅正式版 | 正式版 `filemanager/protocol/c.java`（概念版解析器无此分支） |
| 30704 | 网络环境不佳，请稍后再试 | 登录 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 30705 | 网络环境不佳，请稍后再试 | 登录 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 30706 | 登录失败次数太多，请明天重试 | 登录 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 30707 | 第三方账号服务接口问题 | 第三方登录 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 30710 | 用户名已存在 | 注册/资料 | 两版一致 | 正式版 `hr3/b.e()`；概念版 `utils/b.d()` |
| 30712 | 手机号已注册 | 注册 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 30715 | 当前网络环境注册次数过多，请更换网络环境后重试 | 注册 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 30739 | 用户原绑定手机号不正确 | 换绑手机 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 30740 | 非第一次设置酷狗密码 | 设置密码 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 30742 | （昵称校验提示，资源字符串，未含字面量） | 资料 | 两版一致 | 正式版 `hr3/b.f()`；概念版 `utils/b.e()`（R.string.kg_account_modify_err_for_the_same_with_superstar） |
| 30786 | 密码错误次数达到上限，请明天再试 | 登录 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 30799 | 手机号当天操作次数达到上限，请明天再试 | 短信/手机号 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 34102 | 当前版本过低，不支持此功能，请升级到最新版本 | 通用 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 34105 | 账号已冻结 | 登录 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 34123 | 注册流程触发安全验证（与 20028 并列判断） | 注册 | 仅正式版 | 正式版 `RegByMobileCompleteFragment`（概念版未检索到） |
| 34125 | 当天注册的手机号拒绝解绑 | 解绑 | 两版一致 | 正式版 `hr3/b.c()`；概念版 `utils/b.b()` |
| 34126 | 同一个手机一天只能注册一次 | 注册 | 两版一致 | 正式版 `hr3/b.d()`；概念版 `utils/b.c()` |
| 34139 | 触发安全验证（与 20028 同类判定 `needVerify`） | 全局风控 | 仅正式版 | 正式版 `gr3/a.a()`（概念版无对应判定类） |
| 34351 | 账号异常提示弹窗（客户端专用弹窗，无固定文案） | 登录 | 两版一致 | 正式版 `jo0/d`；概念版 `slide/c.java` |
| 34373 | 账号冷静期（Account Calm Period，客户端弹窗） | 登录 | 两版一致 | 正式版 `jo0/d`；概念版 `slide/c.java` |

**登录失效判定（官方逻辑，两版一致）**：`errcode == 20017 || errcode == 20018 || error_code == 20017 || error_code == 20018` 即视为登录态失效（正式版 `js0/o0.O()`；概念版 `DownloadHistroyFragment` 等）。

**风控验证判定**：正式版 `error_code == 20028 || error_code == 34139`（`gr3/a.a()`）；概念版仅判断 `20028`，未检索到 34139 判定类。

---

## 2. 歌曲 URL 协议 `status` 字段语义

出处（两版同源）：
- 正式版：`com.kugou.common.filemanager.protocol.c`（主协议）、`CloudSongUrlResponsePackage`（云 URL）、`j`/`e`/`l`（变体）
- 概念版：`com.kugou.common.filemanager.protocol.d`（主协议，与正式版 c 同构）、`k`（tracker 协议）、`CloudSongUrlResponsePackage`、`p`

| status | 含义 | 客户端处理 |
|---:|---|---|
| 1 | 成功 | 取 `url`（概念版为 `url` 数组）/`backupUrl`、`fileSize`、`extName`、`timeLength`、`hash_offset`、`bitRate`；概念版另有 `std_hash`、`std_hash_time`、`en_hash`、`en_extname`、`en_ekey`、`en_filesize`、`auth_through` |
| 2 + `errcode=20028` | 风控拦截，本次请求需验证 | 置错误态 20028，读取 `fail_process` 数组（正式版主协议有此分支；概念版主协议未特判，统一走 need process） |
| 2 | 需要处理（need process / 概念版日志 `need charge`） | 置状态 11，读取 `fail_process`、`hash_offset` |
| 3 | 禁止访问（forbidden） | 置状态 12 |
| 5 | 服务异常，看 `error` 字符串细分 | 见下方分类 |
| 0 | 失败 | 按 `error` / `errcode` 细分（见下） |
| 其他 | 未知错误 | 置状态 13 |

### status=0 时按 `error` / `errcode` 细分（两版一致）

| error 字符串 / errcode | 客户端内部状态 | 说明 |
|---|---:|---|
| `File not found` / `Hash not found` | 5 | 文件/哈希不存在 |
| `M4a not found` | 20 | M4a 不存在 |
| `Bad key` | 22 | key 非法 |
| `errcode=20028` | 20028 | 需要人机验证 |
| `errcode=34` | 34 | 仅概念版 tracker 协议 `k.java`（官方未附文案） |
| 其他 | 9 | 其他失败 |

### status=5 时按 `error` 字符串细分（两版一致，`protocol/g.a()`）

| error 包含 | 客户端内部状态 | 说明 |
|---|---:|---|
| `crash` | 25 | 服务崩溃 |
| `bad behavior` | 27 | 异常行为拦截 |
| `failed` + `31205` | 29 | 服务端付费/权限错误码 |
| `failed` + `31206` | 30 | 服务端付费/权限错误码 |
| `failed` + `31207` | 31 | 服务端付费/权限错误码 |
| `failed`（其他） | 26 | 请求失败 |
| 空或其他 | 28 | 未知服务错误 |

### 概念版协议特有字段/代码

| 项 | 说明 | 出处 |
|---|---|---|
| `error_code=39901` | 概念版将其提升为请求终态（与 `buy_vip_code` 解析同域；客户端无文案说明，推断与会员购买/付费拦截相关，待实测确认） | 概念版 `protocol/k.java`、`d.java` |
| `buy_vip_code` | 独立的购买会员引导码字段，随 `error_code` 一并解析 | 概念版 `protocol/k.java`、`d.java` |
| `auth_through` | 授权透传对象（AuthThrough），成功响应中解析 | 概念版 `protocol/k.java`、`d.java` |
| `en_ekey` / `en_hash` / `en_filesize` | 加密音频字段（ekey 解密后使用） | 概念版 `protocol/k.java`、`d.java`、`h.java` |

---

## 3. 云歌曲 URL 服务错误码（`CloudErrorCode`）

出处：`com.kugou.common.filemanager.protocol.CloudSongUrlResponsePackage$CloudErrorCode`（注解常量，官方命名）。**两版枚举完全一致。**

| 错误码 | 官方常量名 | 含义 |
|---:|---|---|
| 82001 | `RequestMethodError` | 请求方法错误 |
| 82002 | `HttpHEADError` | HTTP 头错误 |
| 82003 | `UrlParamsError` | URL 参数错误 |
| 82004 | `TrackerKeyQueryGSFail` | Tracker key 查询失败 |
| 82005 | `CDNKeyQueryGSFail` | CDN key 查询失败 |
| 82006 | `SignCalcError` | 签名计算错误 |
| 82007 | `FileNotExist` | 文件不存在 |
| 82008 | `TokenCheckInterfaceFail` | token 校验接口失败 |
| 82009 | `TokenCheckFail` | token 校验失败 |
| 82010 | `CheckFileExistInUserFail` | 用户文件存在性检查失败 |
| 82011 | `FileNotExistInUser` | 用户文件不存在 |

客户端归类（两版一致）：82007/82011 → 文件不存在（状态 5）；82004/82005/82008/82010 → key/校验失败（状态 23）；82001/82002/82003 → 请求参数错误（状态 6）。

---

## 4. 图片/头像上传服务错误码

出处：正式版 `hr3/b.a()`（按服务端 error 字符串归一化为 111xx 码）。**仅正式版包含该映射，概念版未检索到。**

| 错误码 | 服务端错误 | 含义 |
|---:|---|---|
| 11100 | （默认/空） | 未知上传错误 |
| 11101 | `Empty type` | 上传类型为空 |
| 11102 | `Bad md5` | md5 校验失败 |
| 11103 | `Type not found` | 类型不存在 |
| 11104 | `Empty file` | 空文件 |
| 11105 | `Bad fileName extensionName` | 文件名扩展名非法 |
| 11106 | `Bad fileName` | 文件名非法 |
| 11107 | `Too big` | 文件过大 |
| 11108 | `Bad extensionName` | 扩展名非法 |
| 11109 | `Bad width` | 图片宽度非法 |
| 11110 | `Bad height` | 图片高度非法 |
| 11111 | `Can not gen saveFolder` | 保存目录生成失败 |
| 11112 | `Internal error` | 服务内部错误 |

---

## 5. 繁星/小程序协议错误码（FAMP）

出处：正式版 `ep4/b`（MPResponseErrorCodeInterceptor，classes28）。

| 错误码 | 含义 | 客户端处理 |
|---:|---|---|
| 101401 | 无资源访问权限 | 弹授权流程（读 `resourceTips`） |
| 101405 | accessToken 无效 | 重新获取 token 并重试（最多 3 次） |

---

## 6. 客户端内部 URL 请求状态码（非服务端返回，供对照）

出处：正式版 `protocol/p.o(int)`；概念版 `protocol/o.n(int)`（同构）。

| 状态 | 含义 | 版本 |
|---:|---|---|
| 5 | 文件不存在 | 两版一致 |
| 6 | 请求方法/参数错误 | 两版一致 |
| 8 | 未返回 URL | 两版一致 |
| 9 | 其他失败 | 两版一致 |
| 11 | 需要处理（need process） | 两版一致 |
| 12 | 禁止访问（forbidden） | 两版一致 |
| 13 | 未知错误 | 两版一致 |
| 20 | M4a 不存在 | 两版一致 |
| 22 | Bad key | 两版一致 |
| 23 | key 查询/校验失败 | 两版一致 |
| 34 | tracker 协议错误分支（官方未附文案） | 仅概念版 |
| 20028 | 需要人机验证 | 两版一致 |
| 20030 | 播放次数限制 | 仅正式版 |
| 25 | 服务崩溃（crash） | 两版一致 |
| 26 | 请求失败（failed） | 两版一致 |
| 27 | 异常行为（bad behavior） | 两版一致 |
| 28 | 其他/空服务错误 | 两版一致 |
| 29–31 | 对应服务端 31205/31206/31207 | 两版一致 |
| 39901 | error_code=39901 终态提升（见 §2 概念版特有） | 仅概念版 |

---

## 版本差异速览

- **概念版新增**：`20001`（系统错误）；歌曲 URL 协议 `errcode=34` 分支、`error_code=39901` 终态提升、`buy_vip_code`/`auth_through`/`en_ekey` 等字段
- **概念版缺失**：`20030`（播放次数限制分支）、`34123`（注册验证并列判断）、`34139`（风控判定类）、`11100–11112`（上传错误归一化）
- **其余码表两版完全一致**（同源代码）

---

## 实验测得常见业务错误代码和解决方案

| 错误码 | 含义 | 处理方式 |
|---|---|---|
| `0` | 正常 | - |
| `131001` | 今日VIP已领取 | 正常情况，无需处理 |
| `297000` | 无需升级（svip 仍在有效期内） | 正常情况，无需处理 |
| `297002` | 已升级 SVIP | 正常情况，无需处理 |
| `34175` | 一个手机号绑定了多个账号 | 手机号登录时追加`userid`指定账号 |
| `34182` | 验证码错误 / 已失效 | 重新获取验证码后再登录 |
| `20020` | 验证码过期 | 同上 |
| `20006` | 签名错误 | 同步上游最新签名实现 |
| `20010` | 参数错误 | 检查请求参数（如手机号格式）或 dfid 是否存在 |
| `20002` | 参数不合法 | 同上 |
| `20017` / `20018` | Token 过期 / 未登录 | 重新登录该账号（二维码/手机号登录） |
| `304003` | 日期不得小于今日 | `receive_day` 需 >= 当天日期 |
| `143003` | 活动结束 | 参与最新活动 |
| `143004` | 组队队伍已经满员 | 查找其他队伍 |
| `143013` | 队伍成员不得与往期活动相同 | 查找其他队伍 |

## 提取与复核方法

1. 官方 APK：
   - 正式版：`https://download.kugou.com/dl/kugou_android` → `KugouPlayer_201_1_V20.8.8_arm64.apk`
   - 概念版：`https://download.kugou.com/dl/%E9%85%B7%E7%8B%97%E6%A6%82%E5%BF%B5%E7%89%88%EF%BC%88%E5%AE%89%E5%8D%93%E7%89%88%EF%BC%89` → `KugouYoung_201_V5.2.9.apk`
2. 解包：`python -c "import zipfile; zipfile.ZipFile('<apk>').extractall('unpacked')"`
3. 反编译：`jadx/bin/jadx.bat -d output/jadx19 --no-res client/extract/classes19.dex`（其余 dex 同理）
4. 关键出处文件：
   - 正式版：`hr3/b.java`（映射主表）、`com/kugou/common/network/b0.java`（20028 文案）、`gr3/a.java`（风控判定）、`jo0/d.java`（登录）、`filemanager/protocol/c.java` + `CloudSongUrlResponsePackage.java` + `g.java`（歌曲 URL）、`ep4/b.java`（繁星小程序）
   - 概念版：`com/kugou/common/useraccount/utils/b.java`（映射主表）、`com/kugou/common/network/w.java`（20028 文案）、`com/kugou/android/app/slide/c.java`（登录）、`filemanager/protocol/d.java` + `k.java` + `CloudSongUrlResponsePackage.java` + `g.java`（歌曲 URL）
