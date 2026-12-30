# production/ — 当前线上官网（新版）源文件

本目录是 https://unixwin.dev/ 当前线上版本的完整静态站（2026-12-30 与服务器
/var/www/unixwin 逐文件一致，downloads/ 旧安装包除外——安装已走 GitHub Releases）。

来源：2026-12-24/25 交付的新版首页 + 双语内页（原 handoff 分支的 ZIP 包），
2026-12-25 叠加部署上线；2026-12-29 一次从 Astro 源码整站构建的部署曾把它
覆盖回旧版，2026-12-30 恢复后在此落仓，作为线上版本的单一事实源。

## 部署规则（重要）

- 部署 = 把本目录 rsync 到服务器 /var/www/unixwin（叠加即可），然后清
  Cloudflare 缓存（服务器 ~/.cloudflare/purge-token 调 purge_everything）。
- 在新版设计移植回 src/（Astro 源码）之前，禁止用 Astro 构建产物整站覆盖
  线上——那会再次把新版盖回旧版。src/ 目前仍是旧版工程，仅作历史与移植参照。
- 改线上页面先改这里并提交，再部署；部署后验首页标记 unixwin-home（应为 6 处）
  与标题，只验 HTTP 200 不算验收。
