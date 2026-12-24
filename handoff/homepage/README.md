# UNIXWIN 双语首页交接包

**UNVERIFIED-BY-CAPTAIN** · 2026-12-24

[下载原始 ZIP](https://raw.githubusercontent.com/unixwin/unixwin.dev/refs/heads/handoff/bilingual-homepage-20261224/handoff/homepage/UNIXWIN-Homepage.zip) · [部署、验收与回滚](./UNIXWIN-Deploy.md)

这个目录用于交接。现有 Astro 入口、公开路由及工作流保持原样。下载本目录中的 `UNIXWIN-Homepage.zip`，解压后从两种首页版本中选择一种。

- `single-file/index.html` 内嵌所有资源，适合只替换首页。
- `site/` 包含独立 HTML、CSS、JS、字体和插画，按说明先增量复制版本化资源目录，再替换首页。

请保留原站的其他文件与路由。解压后可在包的根目录启动本地静态服务，访问 [本地首页](http://127.0.0.1:8765/)。

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory site
```

原始 ZIP 的 SHA-256 为 `54cfc6c67574a3f0be7286f0274a3d6e5d2aa9cc0cca6aa737e56dee063a8e1e`。解压后可用包内的 `SHA256SUMS` 校验各文件。
