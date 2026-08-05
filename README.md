# BITFSAE 官方网站

<p align="center">
  <a href="https://www.bitfsae.com">在线网站</a> ·
  <a href="./README.en.md">English</a>
</p>

<p align="center">
  <a href="https://opensource.org/licenses/MIT"><img src="https://img.shields.io/badge/License-MIT-yellow.svg" alt="License: MIT" /></a>
  <a href="https://nuxt.com/"><img src="https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt.js" alt="Nuxt 4" /></a>
  <a href="https://vuejs.org/"><img src="https://img.shields.io/badge/Vue-3-4FC08D?logo=vue.js" alt="Vue 3" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript" alt="TypeScript" /></a>
</p>

> BITFSAE（北京理工大学纯电动方程式赛车队）官方网站源码。

## 仓库关系

| 项目 | 地址 | 作用 |
| --- | --- | --- |
| 线上网站 | [www.bitfsae.com](https://www.bitfsae.com) | 官网访问入口 |
| 公共源码仓库 | [BITFSAE-team-portal](https://github.com/totok22/BITFSAE-team-portal) | 源码展示与公开协作 |
| 私有生产仓库 | [bitfsae-com](https://github.com/totok22/bitfsae-com) | 日常维护、Nuxt Studio 生产内容编辑和 GitHub Actions 部署 |

公共仓库与私有生产仓库的用途不同，内容不保证实时自动镜像。生产环境以私有仓库为准；公共仓库不包含生产 CI/CD、服务器配置或环境变量文件。

## 项目简介

这是一个基于 Nuxt 4 和 Nuxt Content v3 的内容驱动型双语网站，用于展示车队动态、赛事信息、历代赛车、赞助商和技术内容。

项目支持：

- 中文与英文页面
- Markdown + MDC 内容
- Nuxt Studio 可视化内容编辑
- SSR、预渲染与 SWR 混合渲染
- 页面级 SEO、Open Graph 和结构化数据
- 响应式布局与本地字体、KaTeX 资源

## 技术栈

| 分类 | 技术 |
| --- | --- |
| 框架 | Nuxt 4、Vue 3、TypeScript |
| 内容 | `@nuxt/content` v3、Nuxt Studio |
| UI | `@nuxt/ui`、`@nuxt/icon`、Auto Animate |
| 样式 | Tailwind CSS、全局 CSS、CSS Variables |
| 国际化 | `@nuxtjs/i18n` |
| SEO | `@nuxtjs/seo` |
| 图片 | `@nuxt/image`、Sharp |
| 数学公式 | `remark-math`、`rehype-katex` |

## 快速开始

环境要求：

- Node.js 22 或更高版本
- npm 10 或更高版本

安装依赖并启动开发服务器：

```bash
npm ci
npm run dev
```

默认访问地址：<http://localhost:3000>

其他常用命令：

```bash
npm run build
npm run preview
npm run generate
```

## Nuxt Studio

Nuxt Studio 在构建时按需启用，日常开发不需要设置 `NUXT_STUDIO`。

公共仓库中的 Studio 配置指向本仓库的 `main` 分支；生产内容编辑仍由私有生产仓库管理。如需在本地构建 Studio，可以使用自己的 GitHub OAuth 应用配置：

```bash
NUXT_STUDIO=true \
STUDIO_GITHUB_CLIENT_ID=... \
STUDIO_GITHUB_CLIENT_SECRET=... \
npm run build
```

实际 Client Secret 只能通过本地环境或仓库管理平台的 Secret 注入，不能提交到源码。

## 项目结构

```text
app/                  # 页面、组件、布局、组合式函数、样式和工具
content/              # 新闻、赛事、赛车等 Markdown 内容
i18n/                 # 中英文语言包
public/               # Logo、字体、KaTeX 和其他静态资源
server/               # Nitro API 与服务端内容查询逻辑
content.config.ts     # Nuxt Content 集合 schema
nuxt.config.ts        # Nuxt、i18n、SEO、Studio 和渲染配置
package.json          # 依赖与开发脚本
```

## 内容管理

内容优先维护在 `content/`：

| 集合 | 路径 | 内容 |
| --- | --- | --- |
| 新闻 | `content/news/` | 车队新闻、赛事报道和人物故事 |
| 赛事 | `content/events/` | 赛事介绍与相关信息 |
| 赛车 | `content/cars/` | 历代赛车和技术参数 |

Markdown 支持 MDC 组件和数学公式。新增或调整内容时，先参考现有文章的 frontmatter 和页面渲染方式。

## 文档

- [项目架构](docs/ARCHITECTURE.md)
- [内容编辑指南](docs/CONTENT-GUIDE.md)
- [资源维护说明](docs/assets.md)
- [赞助商与 Logo](docs/sponsors.md)

## 公开仓库注意事项

- `.env`、OAuth Secret、云服务密钥、SSH 私钥等敏感信息不得提交。
- 生产部署工作流、PM2 配置、服务器初始化文档和内部监控基础设施资料不放在本仓库。
- 图片和下载资源使用项目已有的公开地址；新增外部资源前请确认其公开展示和再分发权限。

## License

本项目基于 [MIT License](LICENSE) 开源。网站内容、品牌标识、赞助商 Logo 和第三方字体等资源可能受其各自的版权或授权条款约束。

<p align="center">
  <strong>BITFSAE · 北京理工大学纯电动方程式赛车队</strong>
</p>
