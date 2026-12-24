# UNIXWIN 非首页中英一致性审查与静态交接

**UNVERIFIED-BY-CAPTAIN · 仅供审阅，未上线。** 交接分支 `handoff/bilingual-inner-pages-20261224` 基于 [main 的 225fe1a](https://github.com/unixwin/unixwin.dev/commit/225fe1a45ddbad94166c5f89eadf9c373812d1bf)。分支只增加 `handoff/inner-pages/`。首页、现有 Astro 源码、README、包、工作流、生产配置与安装脚本均保持原样。没有沿用首页分支的页面文件。

**建议先看文档总览和快速上手。** 从 [官网](https://unixwin.dev/) 的 Docs 进入 [文档](https://unixwin.dev/docs/)，再点 [快速上手](https://unixwin.dev/docs/quickstart/)。线上安装主入口仍是 [首页安装区](https://unixwin.dev/#install)。实测 `/download` 和 `/install` 都返回 404，`/downloads/` 返回 403。草稿保留原地址，下载集中在快速上手的 `#install`，文档、产品页和页脚均可到达。

## 文件与落点

| 文件 | 用途 |
| --- | --- |
| [issues.csv](issues.csv) | 21 项问题，逐条记录位置、观察、建议、交付范围和复核方式。优先检查下载、深链和跳错产品。 |
| [routes.csv](routes.csv) | 101 条非首页路径。区分 HTTP 状态、HTML 跳转、实际组件、main 构建产物和对应草稿。 |
| [links.csv](links.csv) | 67 条外链与依赖的 GET 记录，含重定向次数和实际读取字节。版本化 URL 只作验证证据。 |
| [文档总览](site/docs/index.html) / [快速上手与下载](site/docs/quickstart/index.html) | 线上路径直接对应的静态 HTML。另有 CLI、兼容性、路径、执行模型和性能原理。 |
| [site/](site/) | 19 个 HTML。含 7 个文档、7 个产品、助手目录、AI 工作流、基准、更新日志和 404。配套资源在 [unixwin-guides](site/unixwin-guides/)。 |
| [optional/](optional/) | 29 个原有英文别名的修正、待审隐私页和归档转换工具。按需独立选用。 |
| [verify.py](verify.py) | 可重复的本地静态与浏览器检查，依赖 Python 3、lxml、Playwright 和 Chromium。 |

### 生产源对应关系

- 仓库执行 `npm ci --no-audit --no-fund`、`ASTRO_TELEMETRY_DISABLED=1 npm run build`，生成 89 页和 24 篇正文拼接。仓库默认是中文根路径与独立英文镜像。线上 14 个非首页响应使用同页组件或新版站头，另有 7 个旧式中文页面。未能从 main 确认新版生产组件源码，尤其是 `docs-overview`、`docs-quickstart`、`agents-directory`、`benchmarks-view`、`product-view`、`ai-view`、`changelog-view` 和 `privacy-view`。快速上手和 ruline 连同路径产物都缺失。交付采用原 URL 的独立静态替换稿。
- [线上站点地图](https://unixwin.dev/sitemap-0.xml) 有 88 个地址。扣除两个首页，86 个非首页条目中 43 个为 HTML 跳转，25 个助手深页返回 404，11 个为新版，7 个为旧版。快速上手和 ruline 未收录。robots 中另一条 sitemap.xml 返回 404。未改索引、爬虫配置或服务器重写。
- 旧版五篇文档、Oh My Niu、全部日志虽有同路径仓库模板，实际内容与语言逻辑有差异。旧英文 CLI 会落到总览，Oh My Niu 会误入 niubash。新页原地切换，保留正文位置、参数和锚点。可选别名只覆盖已经存在且丢失上下文的入口。dsh、windsurf、zcode 缺少线上卡片，未猜测新目标。未给不存在的非英文助手深页添加路由。
- [助手目录](https://unixwin.dev/agents/) 的 31 个卡片 ID 均保留，筛选按官网状态。上游 [agents.md](https://github.com/unixwin/niubash/blob/main/docs/src/agents.md) 与官网覆盖不同，Devin 的终端状态描述也不完全一致。分类沿用线上资料，未判定所有第三方客户端均可用。原页在 375px 下实测内容宽 394px。404 切中文后正文仍为英文，且直接访问 /404、/404/、/404.html 状态不同，接入时需确认真实错误页映射。
- [基准](site/benchmarks/index.html) 保留四个切换项。历史数字、对比表和版本宣传改为方法、原始报告及数据入口。[更新日志](site/changelog/index.html) 直接链接各项目最新发布与历史记录。站内归档原文单独处理。旧的 llms.txt、llms-full.txt、agents.md 仍有旧链接或历史描述，本包不覆盖这些生成端点。

### 下载、命令和元数据

- 按 [上游安装手册](https://github.com/unixwin/niubash/blob/main/docs/src/installer.md)、[平台表](https://github.com/unixwin/niubash/blob/main/docs/src/platform-support.md)、[路径契约](https://github.com/unixwin/niubash/blob/main/docs/src/windows-path-contract.md)、[APT 源](https://unixwin.github.io/apt/) 和 [最新发布](https://github.com/unixwin/niubash/releases/latest) 对读。Windows 提供 PowerShell、winget、x64/ARM64 安装程序与 tar.gz、7z、zip 便携包。脚本和 winget 各自独立复制。Linux 兼顾 APT 与便携包，macOS 按芯片选择，Android 列明 Termux 架构。Ubuntu、Debian、glibc 的最低要求用于选包。
- Windows 文件使用稳定别名。只有快速上手会向 GitHub 发一次匿名发布信息请求，匹配正式标签、完整文件名和官方 URL。Linux、macOS 和 Android 没有对应的稳定别名。缺项、超时、限流、异常目标和禁用 JS 时，保留标明“发布页”的链接。检查文件指向官方 SHA256SUMS。无需密钥。若站点 CSP 不允许连接 api.github.com，则使用发布页回退。
- CLI 保留 10 节 70 行。根据实际 `niu --help` 修正旧快捷方式参数语义，拆分 `#plugin` 与 `#plugins`，区别命令示例和输出。Windows 原生路径用单引号，避免反斜杠被 shell 消耗。macOS/Linux 指定单个压缩包，不用宽泛通配符，也不自动关闭系统安全检查。
- 页面默认英文，沿用 `unixwin-lang` 与 `theme`。支持 `?lang=zh&theme=dark`。切换时更新 lang、标题、摘要、OG 和 Twitter 字段，canonical 固定为不含参数的主路径。无脚本时保留默认英文和可访问的静态链接。只读 HTML 的分享抓取器得到默认英文。未虚构独立中文或英文 hreflang 路由。

## 本地复查

在本目录运行以下命令。HTTP 服务用于本地阅读，打开 `http://127.0.0.1:8765/docs/`。仅启动此目录时没有首页，首页锚点与未选用的可选页面需要现站文件配合。

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory site
```

基本测试使用发布查询不可用的回退路径。完整测试在独立临时目录中叠加可选项目，不会向站点写入。

```sh
python3 verify.py
work=$(mktemp -d)
cp -R site "$work/pages"
cp -R optional/aliases/. "$work/pages/"
mkdir -p "$work/pages/privacy" "$work/pages/changelog/all"
cp optional/privacy.html "$work/pages/privacy/index.html"
curl -fsSL https://unixwin.dev/changelog/all/ -o "$work/old.html"
python3 optional/wrap-archive.py "$work/old.html" "$work/pages/changelog/all/index.html"
curl -fsSL https://api.github.com/repos/unixwin/niubash/releases/latest -o "$work/latest.json"
python3 verify.py "$work/pages" "$work/latest.json"
```

### 云端实测结果

| 检查 | 结果 |
| --- | --- |
| Chromium 156，宽 320、375、390、768、1024、1440 | 21 页 × 6 宽度 × 2 语言共 252 组。无横向页面溢出，语言往返、暗色、元数据及查询参数通过。 |
| 静态与交互 | 857 处非首页内链，其中 262 处含片段。190 处首页指向单独按现有锚点核对。无重复 ID。29 个别名逐一到达目标。剪贴板 18 次，系统跳转 8 次，基准面板 8 次，均通过。 |
| 真实入口回放 | 取官网首页 HTML 与第一方资源，浏览器拦截内页响应换成本地草稿。1440 与 375 宽均从 Docs 进入，切中文，再进入下载页并返回中文首页安装区。14 个下载目标各点两次，28 次请求全部返回 206，每次读取 64 字节。 |
| 外链和安装包 | 51 个静态外链中 43 个 GET 200，8 个范围 GET 206。另测 6 个动态资产。4 个 Linux/macOS 包完整下载，经 `sha256sum --check --ignore-missing SHA256SUMS` 校验一致，并核对归档层级。APT 公钥、InRelease、amd64 和 arm64 索引均为 200。 |
| Linux x86_64 | 隔离临时 HOME，按草稿解包。执行 `niu --version`、`niu --help`、`niu -c 'echo "$BASH_VERSION"'`、`niu --ec 'cHdkOyBlY2hvIG9r'`、`niu skill status --target codex`。编码示例输出工作目录及 ok，子 shell 示例依次输出 child、parent，pipefail 返回 1。 |
| 回退与可选项 | 403、500、伪造下载地址都退回官方发布页。禁用存储时站内语言和主题跟随链接。无脚本的手机端可用默认英文与发布页。旧归档 40 条全部保留，niu-git 筛出 7 条。 |

**验证边界。** 浏览器直接连外站遇到云代理证书信任错误，外部数据通过保留 TLS 校验的 curl 采集并交给 Chromium 回放，下载点击同样由 curl 对目标做范围请求。外部字体、统计脚本未加载。未验证生产部署、真实设备渲染、生产 CSP 或缓存、真实跨域执行、Windows 安装与 winget、APT 系统安装、macOS/Android 运行或第三方助手实机接入。程序集只在云端 Linux x86_64 便携环境试跑。

## 交接与回退

1. 草稿只能按路径叠加到现有站点副本。先保留原文件和完整路由配置。新增 `site/unixwin-guides/` 放在站点根目录同名位置，选中的 HTML 对应原路径。不要用本包清空站点、覆盖根首页或替换 Astro 项目。404 需确认服务端映射后再采用。
2. `optional/aliases/` 的文件依赖对应正文和 redirect.js。归档别名需与归档转换结果一起使用。转换工具应读取当前备份，写入新文件。发布历史正文按原语言保留。隐私稿需先与负责人核实日志、外部服务与保留政策。
3. 审查记录、脚本、压缩包和备份留在公开目录外。若撤回，恢复相应页面与别名的备份。没有改动根首页、服务器或生产资源的操作需要执行。
