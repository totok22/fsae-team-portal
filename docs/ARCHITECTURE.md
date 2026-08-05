# 项目架构

这是 BITFSAE 官网的公开源码镜像。线上网站为 <https://www.bitfsae.com>；生产内容编辑、部署和运行环境由私有仓库 [bitfsae-com](https://github.com/totok22/bitfsae-com) 管理。

## 目录结构

```text
app/
├── components/       站点组件、内容组件和交互弹窗
├── composables/      轮播、菜单、滚动动画和页面交互
├── layouts/          默认布局
├── pages/            Nuxt 文件路由页面
├── plugins/          全局 SEO 和结构化数据
├── types/            前后端共享类型
└── utils/            站点常量、外部资源和赞助商数据

content/
├── cars/             赛车资料
├── events/           赛事资料
└── news/             新闻和专题内容

i18n/locales/         中文与英文语言包
public/               Logo、字体、KaTeX 和静态资源
server/               Nitro API 与服务端内容查询
```

## 内容与页面

`content.config.ts` 定义 `news`、`cars`、`events` 和 `sponsors` 集合 schema。

- 新闻列表和详情页使用 `server/utils/news-index.ts` 建立索引、搜索和文件回退。
- 赛车、赛事页面通过 Nuxt Content 查询 Markdown 内容。
- 赞助商展示由 `app/utils/data.ts` 的共享数据提供。
- `i18n/locales/zh.json` 和 `i18n/locales/en.json` 提供界面文案。

## 服务端接口

| 接口 | 作用 |
| --- | --- |
| `/api/news` | 新闻搜索、筛选和分页 |
| `/api/news/:slug` | 新闻详情与上一篇、下一篇导航 |
| `/api/cars` | 赛车数据查询 |
| `/api/events` | 赛事数据查询 |
| `/api/downloads/sponsorship-manual` | 赞助手册下载跳转 |
| `/api/downloads/tidoc-core` | 根据设备选择 Tidoc 下载包 |

## 运行与渲染

`nuxt.config.ts` 统一配置 Nuxt 模块、Markdown、KaTeX、i18n、SEO、Nuxt Studio 与路由渲染策略：

- 首页、关于、赛车和赛事页在生产构建中预渲染。
- 新闻页和内容 API 使用 SWR 缓存。
- Nuxt Studio 仅在 `NUXT_STUDIO=true` 时加载。
- 本公开仓库的 Studio 配置指向 `BITFSAE-team-portal/main`；生产 Studio 配置由私有仓库维护。

## 公开范围

本仓库只包含可公开的前端、内容、静态资源和通用服务端逻辑。不包含生产 CI/CD、服务器配置、环境变量、部署脚本或私有监控基础设施。
