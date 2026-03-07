# 文档总览

## 从哪里开始看

### 我想维护网站内容或前端

1. `../README.md`
2. `CONTENT-GUIDE.md`
3. `ARCHITECTURE.md`
4. `assets.md`

### 我想部署、迁移或接手服务器

1. `DEPLOYMENT.md`
2. `DEPLOYMENT (server).md`
3. `server-deployment-context.md`

## 文档索引

| 文档 | 适用对象 | 说明 |
|------|------|------|
| [`ARCHITECTURE.md`](ARCHITECTURE.md) | 网站维护者 | 代码结构、模块职责、渲染策略、维护注意事项 |
| [`assets.md`](assets.md) | 网站维护者 | 本地静态资源、图床资源、下载资源的维护入口 |
| [`CONTENT-GUIDE.md`](CONTENT-GUIDE.md) | 内容编辑者 | Markdown / MDC 写作规范与 frontmatter 说明 |
| [`BEIAN-MODE.md`](BEIAN-MODE.md) | 网站维护者 | 备案模式相关说明 |
| [`DEPLOYMENT.md`](DEPLOYMENT.md) | 部署者 / 交接者 | 网站、GitHub、CI/CD、服务器的完整复现手册 |
| [`DEPLOYMENT (server).md`](DEPLOYMENT%20(server).md) | 服务器维护者 | 服务器初始化、迁移、Nginx、证书、监控栈 |
| [`server-deployment-context.md`](server-deployment-context.md) | 服务器维护者 | 监控栈和历史服务器上下文 |

## 关键代码入口

| 文件 | 说明 |
|------|------|
| [`../nuxt.config.ts`](../nuxt.config.ts) | Nuxt 主配置、SEO、i18n、Studio、渲染策略 |
| [`../content.config.ts`](../content.config.ts) | Content collections schema |
| [`../ecosystem.config.cjs`](../ecosystem.config.cjs) | PM2 运行配置 |
| [`../.github/workflows/deploy.yml`](../.github/workflows/deploy.yml) | 自动部署工作流 |
| [`../.github/workflows/indexnow.yml`](../.github/workflows/indexnow.yml) | 手动 IndexNow 推送 |
| [`../app/utils/data.ts`](../app/utils/data.ts) | 外链图片、下载链接、首页轮播图资源 |
| [`../app/utils/site.ts`](../app/utils/site.ts) | 站点常量和外部链接 |

## 文档边界约定

- 部署总流程、Secrets、CI/CD：只写在 `DEPLOYMENT.md`
- 服务器初始化、Nginx、证书、监控栈：只写在 `DEPLOYMENT (server).md`
- 网站结构、渲染策略、SEO/i18n/主题：只写在 `ARCHITECTURE.md`
- 图片与资源维护：只写在 `assets.md`
- 内容编辑写法：只写在 `CONTENT-GUIDE.md`
