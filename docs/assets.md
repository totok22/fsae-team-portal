# 资源维护说明

## 本地静态资源

目录：`public/assets/images/`

当前文件：

- `silver-shark.svg`
- `silver-shark-sky.svg`
- `silver-shark-icon-180.png`
- `silver-shark-seo.png`
- `silver-shark-withname.png`
- `bitfsae.svg`
- `beian-icon.png`
- `link-icon.svg`
- `email.svg`
- `telegraf.svg`
- `location.svg`
- `date.svg`

## 本地字体与 KaTeX 资源

- 字体：`public/fonts/Inter/`、`public/fonts/Outfit/`
- 数学公式资源：`public/assets/katex/`

## 资源常量入口

### `app/utils/data.ts`

维护以下外链资源：

- `IMAGE_URLS`
- `DOWNLOAD_URLS`
- `HERO_SLIDES`

当前 `IMAGE_URLS` 包括：

- `HERO_0`
- `HERO_1`
- `HERO_2`
- `SPONSORS`
- `WECHAT_QRCODE`
- `SOCIAL_MEDIA_QRCODE`
- `CAR_E47`
- `NEWS_2025_11_24`
- `NEWS_2025_12_11`
- `NEWS_2026_01_09`
- `NEWS_2026_01_12_1`

当前 `DOWNLOAD_URLS` 包括：

- `SPONSORSHIP_MANUAL_2026`
- `SPONSORSHIP_MANUAL_2026_GATEWAY`

### `app/utils/site.ts`

维护以下站点级资源与链接：

- `SITE_ASSETS.favicon`
- `SITE_ASSETS.brandLogo`
- `SITE_ASSETS.appleTouchIcon`
- `SITE_ASSETS.organizationLogo`
- `SITE_ASSETS.webManifest`
- `EXTERNAL_LINKS.telemetryMonitor`
- `EXTERNAL_LINKS.github`
- `EXTERNAL_LINKS.friend.*`
- `EXTERNAL_LINKS.beian`
- `EXTERNAL_LINKS.icp`

## 内容中的图片

正文图片、封面图等内容资源主要直接写在：

- `content/news/*.md`
- `content/events/*.md`
- `content/cars/*.md`

## 资源位置对应关系

- 图标 / Logo / favicon：`public/assets/images/`
- PWA manifest：`public/site.webmanifest`
- 字体：`public/fonts/`
- KaTeX：`public/assets/katex/`
- 首页轮播、二维码、赞助图、下载链接：`app/utils/data.ts`
- 站点外链与 favicon 配置：`app/utils/site.ts`
- Markdown 内容图片：`content/*/*.md`

## 相关文档

- 项目结构：`docs/ARCHITECTURE.md`
- 内容写法：`docs/CONTENT-GUIDE.md`
- 公开源码说明：`README.md`
