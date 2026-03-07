# BITFSAE Nuxt 项目架构

> 本文档描述当前仓库中 Nuxt 项目的实际代码结构、模块分层、数据流与运行关系。部署、服务器与交接请看 `docs/DEPLOYMENT.md`。

## 1. 项目总览

BITFSAE 官网是一个基于 `Nuxt 4` 的内容驱动型站点，核心由以下几部分组成：

- `app/`：前端应用层，包含页面、布局、组件、样式、类型与工具函数
- `content/`：Markdown 内容源，交由 `@nuxt/content` 管理
- `server/`：Nitro 服务端 API 与服务端工具逻辑
- `public/`：静态资源、字体、KaTeX 资源、站点验证文件
- `i18n/`：中英文语言包
- 根目录配置文件：Nuxt、Content、PM2、Tailwind、package、TypeScript、GitHub Actions 等

## 2. 总体架构图

```text
┌─────────────────────────────────────────────────────────────┐
│                        GitHub Actions                       │
│              构建 Nuxt 并产出 .output / PM2 配置            │
└─────────────────────────────┬───────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     Nuxt 4 / Nitro Runtime                  │
│                                                             │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                     app/ 应用层                       │  │
│  │  pages / layouts / components / composables / utils   │  │
│  └───────────────────────┬───────────────────────────────┘  │
│                          │                                  │
│                          │ query / fetch                    │
│                          ▼                                  │
│  ┌───────────────────────────────────────────────────────┐  │
│  │                 server/ 服务端接口层                  │  │
│  │  news / cars / events / downloads / indexnow APIs     │  │
│  └───────────────────────┬───────────────────────────────┘  │
│                          │                                  │
│        ┌─────────────────┴─────────────────┐                │
│        ▼                                   ▼                │
│  ┌───────────────┐                 ┌───────────────────┐    │
│  │  content/     │                 │   public/         │    │
│  │ Markdown 内容 │                 │ 静态资源 / 字体   │    │
│  └───────────────┘                 └───────────────────┘    │
│                                                             │
│  i18n/ 提供语言文案，nuxt.config.ts 统一配置运行行为          │
└─────────────────────────────────────────────────────────────┘
```

## 3. 根目录结构

```text
bitfsae-nuxt/
├── .github/                     # GitHub Actions 工作流
├── app/                         # Nuxt 应用层
├── content/                     # Markdown 内容源
├── docs/                        # 项目文档
├── i18n/                        # 国际化语言包
├── public/                      # 静态资源
├── server/                      # Nitro 服务端代码
├── content.config.ts            # Content collections schema
├── ecosystem.config.cjs         # PM2 运行配置
├── nuxt.config.ts               # Nuxt 主配置
├── package.json                 # 依赖与脚本
├── tailwind.config.ts           # Tailwind 配置
├── tsconfig.json                # TypeScript 配置
├── README.md                    # 仓库入口文档
└── todo.md                      # 任务单
```

## 4. `app/` 应用层结构

### 4.1 目录树

```text
app/
├── app.config.ts
├── app.vue
├── assets/
│   └── styles/
│       ├── global.css
│       ├── studio-light.css
│       ├── ui.css
│       └── variables.css
├── components/
│   ├── AppFooter.vue
│   ├── AppHeader.vue
│   ├── LoginModal.vue
│   ├── MobileMenu.vue
│   ├── ScrollToTopButton.vue
│   ├── SponsorshipManualDownload.vue
│   └── content/
│       ├── Center.vue
│       ├── ImageGallery.vue
│       ├── Left.vue
│       ├── MSpan.vue
│       ├── Right.vue
│       └── Span.vue
├── composables/
│   ├── useCarousel.ts
│   ├── useLoginModal.ts
│   ├── useMobileMenu.ts
│   ├── useScrollAnimation.ts
│   └── useTheme.ts
├── layouts/
│   └── default.vue
├── pages/
│   ├── about.vue
│   ├── cars.vue
│   ├── events.vue
│   ├── index.vue
│   ├── sponsors.vue
│   └── news/
│       ├── index.vue
│       └── [...slug].vue
├── plugins/
│   └── seo.ts
├── types/
│   ├── api.ts
│   ├── content.ts
│   ├── index.ts
│   └── news.ts
└── utils/
    ├── data.ts
    └── site.ts
```

### 4.2 文件职责

#### `app.vue`

Nuxt 应用根组件，负责承接全局应用壳。

#### `app.config.ts`

应用级配置文件，主要服务于 Nuxt UI / Prose 相关配置。

#### `assets/styles/`

- `ui.css`：样式入口
- `variables.css`：主题变量
- `global.css`：全局样式
- `studio-light.css`：Nuxt Studio 编辑界面的浅色覆盖样式

#### `components/`

站点级通用组件：

- `AppHeader.vue`：顶部导航
- `AppFooter.vue`：页脚
- `LoginModal.vue`：登录弹窗
- `MobileMenu.vue`：移动端菜单
- `ScrollToTopButton.vue`：返回顶部按钮
- `SponsorshipManualDownload.vue`：赞助手册下载入口组件

#### `components/content/`

MDC 组件目录，组件被全局注册，可直接在 Markdown 中使用：

- `Center.vue`
- `Left.vue`
- `Right.vue`
- `Span.vue`
- `MSpan.vue`
- `ImageGallery.vue`

#### `composables/`

交互逻辑抽离层：

- `useCarousel.ts`：首页轮播逻辑
- `useLoginModal.ts`：登录弹窗状态
- `useMobileMenu.ts`：移动菜单状态
- `useScrollAnimation.ts`：滚动入场动画
- `useTheme.ts`：主题切换

#### `layouts/default.vue`

默认布局，负责组合 Header / 主内容 / Footer。

#### `pages/`

Nuxt 文件路由页面层：

- `index.vue`：首页
- `about.vue`：关于页
- `cars.vue`：赛车页
- `events.vue`：赛事页
- `sponsors.vue`：赞助页
- `news/index.vue`：新闻列表页
- `news/[...slug].vue`：新闻详情页

#### `plugins/seo.ts`

全局 SEO 默认值与 `Organization` 结构化数据注入。

#### `types/`

前端与 API 共享的 TypeScript 类型定义。

#### `utils/`

- `data.ts`：图片、二维码、下载链接、轮播图等站点资源常量
- `site.ts`：站点基础链接、外链、favicon 等常量

## 5. `content/` 内容层结构

### 5.1 目录树

```text
content/
├── cars/
│   └── 2025-e47.md
├── events/
│   └── fsec-2025.md
└── news/
    ├── battery-box-story.md
    ├── competition-complete.md
    ├── dao-ge-story.md
    ├── mdc-test.md
    ├── national-award.md
    └── website-launch-2026.md
```

### 5.2 内容集合定义

内容 schema 统一由 `content.config.ts` 定义，当前集合包括：

- `news`
- `cars`
- `events`
- `sponsors`

其中：

- `news`、`events`、`cars` 已有内容文件
- `sponsors` 已定义 schema，但当前仓库中没有实际 Markdown 文件

### 5.3 内容与页面关系

- 新闻详情页读取 `news` 集合内容
- 赛车页读取 `cars` 集合内容
- 赛事页读取 `events` 集合内容
- 赞助页对应 `sponsors` 集合

## 6. `server/` 服务端结构

### 6.1 目录树

```text
server/
├── tsconfig.json
├── api/
│   ├── cars.ts
│   ├── events.ts
│   ├── indexnow.post.ts
│   ├── news.ts
│   ├── downloads/
│   │   └── sponsorship-manual.get.ts
│   └── news/
│       └── [slug].get.ts
└── utils/
    └── news-index.ts
```

### 6.2 API 职责

- `api/news.ts`：新闻列表查询接口
- `api/news/[slug].get.ts`：新闻详情接口
- `api/cars.ts`：赛车列表接口
- `api/events.ts`：赛事列表接口
- `api/downloads/sponsorship-manual.get.ts`：赞助手册下载网关
- `api/indexnow.post.ts`：IndexNow 提交接口

### 6.3 服务端工具

- `utils/news-index.ts`：新闻索引、缓存、文本聚合与文件回退逻辑

## 7. `public/` 静态资源结构

### 7.1 目录树

```text
public/
├── _robots.txt
├── favicon.ico
├── fc0dc79414c346beba9e3e0272dce1c5.txt
├── sw.js
├── assets/
│   ├── images/
│   │   ├── beian-icon.png
│   │   ├── bitfsae.svg
│   │   ├── date.svg
│   │   ├── email.svg
│   │   ├── link-icon.svg
│   │   ├── location.svg
│   │   ├── silver-shark.svg
│   │   └── telegraf.svg
│   └── katex/
│       ├── katex.min.css
│       └── fonts/...
└── fonts/
    ├── Inter/
    └── Outfit/
```

### 7.2 资源类型

- `assets/images/`：图标、Logo、备案图标等本地静态图形资源
- `assets/katex/`：数学公式渲染样式和字体
- `fonts/`：本地字体资源
- `fc0dc79414c346beba9e3e0272dce1c5.txt`：IndexNow 验证文件
- `sw.js`：静态 Service Worker 占位文件

## 8. `i18n/` 国际化结构

### 8.1 目录树

```text
i18n/
└── locales/
    ├── en.json
    └── zh.json
```

### 8.2 作用

- `zh.json`：中文文案
- `en.json`：英文文案

国际化行为由 `nuxt.config.ts` 中的 `@nuxtjs/i18n` 配置控制。

## 9. 根配置文件关系

### 9.1 `package.json`

定义依赖和脚本：

- `dev`
- `build`
- `generate`
- `preview`
- `postinstall`

### 9.2 `nuxt.config.ts`

项目核心运行配置，包含：

- 模块注册
- Markdown / KaTeX / 高亮配置
- 组件自动注册
- 字体配置
- i18n 配置
- runtimeConfig
- Studio 配置
- routeRules
- sitemap / robots / site 配置
- Vite 与 Nitro 相关行为

### 9.3 `content.config.ts`

定义 Content collections 与 frontmatter schema。

### 9.4 `ecosystem.config.cjs`

定义 PM2 应用：

- 应用名
- 入口脚本
- cluster 模式
- 实例数
- 运行时环境变量

### 9.5 `tailwind.config.ts`

Tailwind 相关配置。

### 9.6 `tsconfig.json`

TypeScript 配置入口。

## 10. 运行时数据流

### 10.1 页面渲染数据流

```text
content/*.md / app/utils/*.ts / i18n/*.json
                │
                ▼
        server/api/* 或页面直接读取
                │
                ▼
          app/pages/*.vue 渲染
                │
                ▼
         layouts + components 组合输出
```

### 10.2 新闻模块数据流

```text
content/news/*.md
       │
       ▼
server/utils/news-index.ts
       │
       ├── news.ts              -> 新闻列表
       └── news/[slug].get.ts   -> 新闻详情
                                │
                                ▼
                    app/pages/news/*.vue
```

### 10.3 SEO 数据流

```text
nuxt.config.ts + app/plugins/seo.ts + page useSeoMeta()
                           │
                           ▼
                 页面 head / Open Graph / JSON-LD
```

## 11. 路由与渲染结构

### 11.1 页面路由

当前页面路由包括：

- `/`
- `/about`
- `/cars`
- `/events`
- `/sponsors`
- `/news`
- `/news/:slug...`
- 国际化前缀版本（如 `/en/...`）

### 11.2 渲染策略

`routeRules` 中定义了当前站点的混合渲染行为：

- 首页、关于页、赞助页、赛车页：`prerender`
- 新闻页与新闻详情页：生产环境下 `swr`
- `sw.js`：静态处理
- `/_ipx/**`：排除 prerender

## 12. 与文档系统的关系

- 部署、GitHub、CI/CD、服务器：`docs/DEPLOYMENT.md`
- 服务器初始化与监控栈：`docs/DEPLOYMENT (server).md`
- 内容编写：`docs/CONTENT-GUIDE.md`
- 资源维护：`docs/assets.md`
