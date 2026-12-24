# UNIXWIN 首页部署与验收

**UNVERIFIED-BY-CAPTAIN**　·　2026-12-24　·　交付草稿，生产环境保持原状

本包仅更新首页。英文默认，支持简体中文、日夜主题和 Windows、Linux、macOS 安装入口。部署时从下表选一种方式。两版都带齐运行资源，静态服务器可直接读取，无需构建、密钥或外部字体服务。

| 使用场景 | 上传内容 |
| --- | --- |
| 只换首页，改动范围最小 | 用 `single-file/index.html` 替换网站根目录的 `index.html`。CSS、JS、图标、插画和字体都在文件内。适用于允许内联脚本、样式及 data 图片与字体的站点。 |
| 分开维护 HTML、CSS 和 JS，或站点限制内联资源 | 先把 `site/unixwin-home-d3f5f5c941/` 完整复制到网站根目录下的同名目录。确认资源可读后，再用 `site/index.html` 替换根首页。资源目录和首页须相邻。 |

**仅上传选定项。** `UNIXWIN-Preview.html` 供预览，有 `noindex,nofollow` 标记。两份发布版首页使用 `index,follow` 和官网 canonical。说明、截图、检查记录和备份留在公开目录外。

## 本地启动

解压 ZIP 后在解压目录运行以下命令。Python 只用于演示静态服务。

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory site
```

打开 [英文首页](http://127.0.0.1:8765/) 或 [中文深色 Linux 面板](http://127.0.0.1:8765/?lang=zh&theme=dark#install-linux)。用 Ctrl+C 停止服务。把命令末尾的 `site` 换为 `single-file` 即可核对单文件版。临时子目录测试时，把选定目录的内容复制到测试站点的 `preview/unixwin/`，访问带结尾斜杠的目录网址。公开测试环境应另设访问控制和禁止索引响应头。

## 保留现有路由

1. 确认网站的 `/` 由哪个首页文件或发布产物提供。先在公开目录外备份原首页，记录当前发布版本。若主机整站替换，先复制完整现站产物，再把上表选定项叠加进去。仅有本包时请勿整站发布、清空目录、开启删除同步或设置全站首页重写。
2. 保留原有 `/docs/`、`/docs/quickstart/`、`/agents/`、`/benchmarks/`、`/install.ps1`、`/apt/`、`/_astro/`、`/assets/`、其他文件及路由配置。正文链接使用官网 HTTPS 地址。临时预览也会访问线上资料。页内跳转和本地资源跟随当前目录。
3. 按上表上传。建议采用原子替换或切换发布版本。只刷新 `/` 和 `/index.html` 的缓存。若官网由构建流程生成，后续构建也需在发布前叠加选定文件。

## 快速验收与回滚

- 检查首页和本地资源返回 200。手机、桌面各切换一次中文、英文与深浅主题。点三个系统名称，检查架构、说明及下载目标。刷新中文深色 Linux 链接，确认面板保持选中。
- 用 Tab、Enter、空格和 Escape 检查跳转正文、菜单、示例、复制及问答。复制后粘贴到文本编辑器核对即可。
- 核对[文档](https://unixwin.dev/docs/)、[快速上手](https://unixwin.dev/docs/quickstart/)、[Agent](https://unixwin.dev/agents/)和[基准页](https://unixwin.dev/benchmarks/)。站点首页旧锚点 `#philosophy`、`#contrast`、`#agents`、`#family` 分别定位到体验、Windows 示例、助手示例及组件问答。
- **回滚**时恢复备份首页或切回上一整站版本，再刷新两个首页缓存，重查上述路径。保留新增的版本化资源目录供旧缓存使用，待缓存过期再评估清理。

本地 HTTP 验证通过。两份发布版在根路径、子目录共完成 192 组布局与平台检查，另测预览文件 24 组。22 个外链均返回 200。软件包使用 HEAD，未执行安装。手机为 Chromium 触控模拟，生产缓存、真实设备和 Safari 尚待现场核对。详细结果见包内 `verification/RESULTS.md`。
