# BITFSAE 网站完整部署与复现手册

这份文档的目标是：给后续维护者一份“从零到上线”的单一入口，覆盖本项目源码、GitHub 仓库、CI/CD、服务器运行方式与日常维护。

## 先看这两份主文档与一份补充上下文

- 本文档：**全链路总手册**，说明仓库、环境、Secrets、CI/CD、上线与回滚。
- `docs/DEPLOYMENT (server).md`：**服务器侧操作手册**。其中关于服务器初始化、宿主机 Nginx、Docker Compose、证书、迁移等内容，以这份为准。
- `docs/server-deployment-context.md`：**历史背景与监控栈上下文**。主要保留 MQTT / InfluxDB / Telegraf / Grafana 的来源说明，便于理解老环境。

如果三者有冲突：

1. 服务器具体命令以 `docs/DEPLOYMENT (server).md` 为准。
2. 仓库配置、环境变量、CI/CD 行为以实际代码为准。
3. 本文档负责把两者串起来，避免重复和遗漏。

---

## 1. 当前线上架构

结合仓库代码与现有服务器文档，当前线上架构如下：

- 网站源码仓库：当前仓库 `bitfsae-nuxt`
- 技术栈：`Nuxt 4` + `@nuxt/content v3` + `@nuxtjs/i18n` + `@nuxtjs/seo`
- Node 版本：`Node.js 22`
- 包管理器：`npm`
- Web 运行方式：**GitHub Actions 构建**，将 `.output` 和 `ecosystem.config.cjs` 打包后上传到服务器
- Web 进程管理：服务器宿主机 `pm2`
- Web 入口：`/opt/bitfsae/.output/server/index.mjs`
- 反向代理：服务器宿主机 `nginx`
- 监控相关：`docker compose` 运行 `mosquitto`、`influxdb`、`telegraf`、`grafana`
- 线上主域名：`https://bitfsae.xin`

这也意味着：

- 服务器**不是**在本机执行 `git pull && npm run build`
- 服务器上的 Web 目录主要保存**构建产物**，而不是完整源码仓库
- CI 构建时会开启 Nuxt Studio；运行时由 PM2 托管 SSR 服务

---

## 2. 仓库里真正生效的部署配置

下面这些文件是复现网站时必须理解的核心配置：

- `package.json`
  - 开发：`npm run dev`
  - 构建：`npm run build`
  - 预览：`npm run preview`
  - 静态生成：`npm run generate`
- `nuxt.config.ts`
  - `i18n.baseUrl` 固定为 `https://bitfsae.xin`
  - locale 已配置 `language: 'zh-CN'` 与 `language: 'en-US'`
  - `runtimeConfig.public.siteUrl` 固定为 `https://bitfsae.xin`
  - `NUXT_STUDIO==='true'` 时才注入 `studio` 配置
  - `indexnowKey` / `indexnowSyncSecret` 在这里定义
  - `routeRules` 定义了 prerender、SWR 与 `_ipx` 排除逻辑
- `ecosystem.config.cjs`
  - PM2 应用名：`bitfsae`
  - 运行入口：`./.output/server/index.mjs`
  - `exec_mode: 'cluster'`
  - `instances: 'max'`
  - 明确注明：**运行时不要设置 `NUXT_STUDIO`**
- `.github/workflows/deploy.yml`
  - `push` 到 `main`、`beian-mode` 时自动部署
  - 构建环境安装 `jemalloc`
  - 构建产物打包为 `release.tar.gz`
  - 使用 `appleboy/scp-action` 上传服务器
  - 使用 `appleboy/ssh-action` 解压、写入 `.env`、重启 PM2
- `.github/workflows/indexnow.yml`
  - 手动触发 IndexNow 推送
- `.github/workflows/lockfile-check.yml`
  - PR 到 `main` 时校验 `package-lock.json`

---

## 3. 本项目的环境要求

### 本地开发环境

根据 `package.json` 与仓库说明：

- `Node.js >= 22`
- `npm >= 10`
- 推荐系统：Windows、macOS、Linux 均可

首次拉仓库后：

```bash
npm ci
```

开发启动：

```bash
npm run dev
```

说明：

- `dev` 脚本实际是 `nuxt dev --host 0.0.0.0`
- Windows 下为了避免 `nuxt-component-meta` 的路径问题，Nuxt Studio 仅在 `NUXT_STUDIO=true` 时启用
- 日常本地开发通常**不需要**启用 Studio

### 本地开发时与生产不同的点

- `NUXT_STUDIO` 默认不启用
- `routeRules` 中新闻页与部分 API 的 SWR 在开发环境下会被禁用，避免缓存影响调试
- 生产站点 URL 仍然写死为 `https://bitfsae.xin`，因此本地环境主要用于开发与内容预览

---

## 4. GitHub 仓库需要配置什么

### 4.1 分支与触发规则

当前工作流约定：

- `main`：自动部署分支
- `beian-mode`：也会触发自动部署
- Pull Request 到 `main`：会执行 `lockfile-check.yml`

因此，复现仓库时至少要保留：

- 默认分支策略
- Actions 权限
- 仓库 Secrets

### 4.2 必须配置的 GitHub Secrets

已知当前仓库使用这些 Secrets：

| Secret | 用途 | 是否必须 |
|---|---|---|
| `NUXT_INDEXNOW_SYNC_SECRET` | 保护站内 `/api/indexnow` 接口，并供工作流触发 IndexNow | 建议必须 |
| `SERVER_HOST` | 部署目标服务器地址 | 自动部署必须 |
| `SERVER_SSH_KEY` | GitHub Actions 登录服务器的 SSH 私钥 | 自动部署必须 |
| `SERVER_USER` | 服务器 SSH 用户名 | 自动部署必须 |
| `STUDIO_GITHUB_CLIENT_ID` | Nuxt Studio 的 GitHub OAuth，供 CI 构建注入 | 使用 Studio 必须 |
| `STUDIO_GITHUB_CLIENT_SECRET` | Nuxt Studio 的 GitHub OAuth，供 CI 构建注入 | 使用 Studio 必须 |

### 4.3 这些 Secrets 在哪里被使用

#### 部署工作流 `deploy.yml`

- `SERVER_HOST` / `SERVER_USER` / `SERVER_SSH_KEY`
  - 用于 `scp` 上传 `release.tar.gz`
  - 用于 `ssh` 登录服务器执行解压与 PM2 重启
- `NUXT_INDEXNOW_SYNC_SECRET`
  - 传给 GitHub Actions 的环境变量 `INDEXNOW_SYNC_SECRET`
  - 再通过 SSH 脚本写入服务器 `/opt/bitfsae/.env`
  - 部署成功后调用站内 `/api/indexnow`
- `STUDIO_GITHUB_CLIENT_ID` / `STUDIO_GITHUB_CLIENT_SECRET`
  - 只在 `npm run build` 时注入环境变量
  - 对应 `nuxt.config.ts` 中的 `studio.auth.github`

#### 手动 IndexNow 工作流 `indexnow.yml`

- 只使用 `NUXT_INDEXNOW_SYNC_SECRET`

---

## 5. Nuxt Studio 与 GitHub OAuth 的真实关系

当前项目的 Nuxt Studio 配置来源于 `nuxt.config.ts`：

- 只有在 `NUXT_STUDIO=true` 时才会把 `studio` 模块配置注入构建
- 仓库信息固定为：
  - provider: `github`
  - owner: `totok22`
  - repo: `bitfsae-nuxt`
  - branch: `main`
  - private: `true`
- GitHub OAuth client 取自：
  - `STUDIO_GITHUB_CLIENT_ID`
  - `STUDIO_GITHUB_CLIENT_SECRET`

### 当前正确理解

- **CI 构建时**必须提供 `STUDIO_GITHUB_CLIENT_ID/SECRET`
- **运行时 PM2** 不应设置 `NUXT_STUDIO=true`
- 当前自动部署脚本**不会**把 `STUDIO_GITHUB_CLIENT_ID/SECRET` 写进服务器 `.env`

这说明当前线上是按“**构建时注入 Studio 配置**”来工作的，而不是依赖服务器运行时再读这两个值。

### GitHub OAuth App 如何创建

如果要重建 Studio 登录：

1. 在 GitHub 创建 OAuth App
2. Homepage URL 填：`https://bitfsae.xin`
3. Authorization callback URL 填：`https://bitfsae.xin/__nuxt_studio/auth/github`
4. 记录生成的 Client ID / Client Secret
5. 分别写入仓库 Secrets：
   - `STUDIO_GITHUB_CLIENT_ID`
   - `STUDIO_GITHUB_CLIENT_SECRET`

如果未来域名更换，这个回调地址也必须同步改。

---

## 6. 服务器应该如何准备

服务器详细命令请直接执行 `docs/DEPLOYMENT (server).md`，这里仅总结本项目当前需要的目标状态。

### 6.1 服务器最终应具备的组件

- 宿主机：Ubuntu 22.04（现有文档按此整理）
- 已安装：`nginx`、`node 22`、`npm`、`pm2`、`docker`、`docker compose`
- Web 目录：`/opt/bitfsae`
- 宿主机 Nginx 负责 `80/443`
- PM2 托管 Nuxt 站点，反代目标为 `127.0.0.1:3000`
- Docker Compose 托管监控栈

### 6.2 服务器文档里哪些内容要继续保留

以下内容不要丢，因为复现完整环境时确实需要：

- swap 设置
- Docker / Compose 安装
- Grafana 的 `GF_SERVER_DOMAIN` 与 `GF_SERVER_ROOT_URL`
- 宿主机 Nginx 配置
- 证书申请与续签
- 历史数据迁移目录
- 域名迁移时的检查点

这些内容已经保留在 `docs/DEPLOYMENT (server).md` 中，不在本文重复抄写。

### 6.3 服务器上 Web 目录的关键文件

部署完成后，`/opt/bitfsae` 至少应该有：

- `.output/`
- `ecosystem.config.cjs`
- `.env`

其中：

- `.output/` 来自 GitHub Actions 构建产物
- `ecosystem.config.cjs` 由仓库直接打包上传
- `.env` 由服务器手工维护 + CI 自动补写部分键

---

## 7. 服务器 `.env` 到底需要哪些键

### 7.1 当前自动部署真实写入的键

`deploy.yml` 通过 SSH 在服务器执行：

```bash
sed -i '/^NUXT_INDEXNOW_SYNC_SECRET=/d' /opt/bitfsae/.env
echo "NUXT_INDEXNOW_SYNC_SECRET=$NUXT_INDEXNOW_SYNC_SECRET" >> /opt/bitfsae/.env
```

也就是说，**当前 CI 只会自动同步一个键**：

- `NUXT_INDEXNOW_SYNC_SECRET`

### 7.2 当前运行时明确需要的键

结合 `ecosystem.config.cjs` 与 `nuxt.config.ts`，当前线上至少建议确认：

```bash
NUXT_INDEXNOW_SYNC_SECRET=<自定义随机字符串>
NUXT_PUBLIC_SITE_URL=https://bitfsae.xin
```

说明：

- `NUXT_PUBLIC_SITE_URL` 已在 `ecosystem.config.cjs` 中写死为 `https://bitfsae.xin`
- 如果域名迁移，应同步修改：
  - `nuxt.config.ts` 中的 `i18n.baseUrl`
  - `nuxt.config.ts` 中的 `runtimeConfig.public.siteUrl`
  - `nuxt.config.ts` 中的 `site.url`
  - `ecosystem.config.cjs` 中的 `NUXT_PUBLIC_SITE_URL`
  - GitHub OAuth 回调地址
  - Nginx / 证书 / Grafana 域名配置

### 7.3 如果改成“服务器本机直接构建”才会额外需要的键

如果你放弃当前的 GitHub Actions 构建，改成服务器执行 `npm run build`，那构建环境还需要：

```bash
NUXT_STUDIO=true
STUDIO_GITHUB_CLIENT_ID=...
STUDIO_GITHUB_CLIENT_SECRET=...
```

但这**不是当前线上方案**。

---

## 8. 当前 CI/CD 的完整流程

### 8.1 自动部署流程

当 `main` 或 `beian-mode` 收到 push 时：

1. GitHub Actions checkout 代码
2. 安装 Node 22
3. 执行 `npm ci`
4. 额外执行 `npm install --platform=linux --arch=x64 sharp`
5. 安装 `libjemalloc2`
6. 以生产环境变量执行 `npm run build`
7. 打包 `.output` 和 `ecosystem.config.cjs`
8. 上传到服务器 `/tmp/release.tar.gz`
9. SSH 登录服务器，进入 `/opt/bitfsae`
10. 删除旧 `.output`
11. 解压新产物
12. 将 `NUXT_INDEXNOW_SYNC_SECRET` 写入 `/opt/bitfsae/.env`
13. `pm2 delete bitfsae || true`
14. `pm2 start ecosystem.config.cjs`
15. `pm2 save`
16. 调用站内 `/api/indexnow`

### 8.2 为什么 CI 里要安装 `jemalloc`

`deploy.yml` 已明确说明：

- `sharp/libvips` 在 CI 预渲染阶段可能与 glibc 默认分配器出现 native 内存释放问题
- 表现之一是：`munmap_chunk(): invalid pointer`
- 解决方式是在构建时安装 `libjemalloc2` 并通过 `LD_PRELOAD` 使用它

因此，重建 CI 时不要删掉这段。

### 8.3 为什么 CI 里要重新安装 Linux 版 `sharp`

当前仓库本地开发可能在 Windows；但 GitHub Actions 是 `ubuntu-latest`。为了确保构建环境使用正确平台的 `sharp` 二进制，工作流里额外执行：

```bash
npm install --platform=linux --arch=x64 sharp
```

这也是当前工作流的一部分，不建议省略。

---

## 9. 手动部署与故障兜底

### 9.1 自动部署失败时先看什么

优先检查：

1. GitHub Actions 的 `deploy.yml` 日志
2. 服务器上 `/opt/bitfsae/.output` 是否已替换
3. `pm2 status`
4. `pm2 logs bitfsae`
5. `nginx -t` 与 Nginx 错误日志

### 9.2 手动重启线上 Web

```bash
cd /opt/bitfsae
pm2 restart bitfsae
pm2 save
```

### 9.3 如果只想重新加载构建产物

```bash
cd /opt/bitfsae
tar -xzf /tmp/release.tar.gz -C /opt/bitfsae
pm2 delete bitfsae || true
pm2 start ecosystem.config.cjs
pm2 save
```

### 9.4 回滚思路

当前工作流没有内建版本化回滚脚本，因此建议至少保留一份上一次成功部署的 `.output` 备份包。

简单做法：

- 每次部署前先把旧 `.output` 打成时间戳包
- 回滚时替换回旧包并重启 PM2

如果后续要完善，可以单独增加：

- 带时间戳的 release 包归档目录
- 手动 `workflow_dispatch` 回滚工作流

---

## 10. IndexNow 是怎么接进来的

当前仓库有两部分：

### 10.1 站内 API

`server/api/indexnow.post.ts` 的行为：

- 校验查询参数中的 `secret`
- 读取 `runtimeConfig.indexnowSyncSecret`
- 读取 `runtimeConfig.indexnowKey`
- 只允许提交与当前站点同 host 的 URL
- 依次尝试：
  - `https://api.indexnow.org/indexnow`
  - `https://www.bing.com/indexnow`

### 10.2 GitHub Actions 调用

- 自动部署完成后，`deploy.yml` 会提交默认核心路由
- `indexnow.yml` 支持手动输入路由列表再提交

### 10.3 复现时别漏掉的东西

- 仓库 Secret：`NUXT_INDEXNOW_SYNC_SECRET`
- 运行时 `.env` 中要有同名键
- 域名迁移时要同步检查 `public.siteUrl`
- 根路径下要能访问 `/<indexnowKey>.txt`（如后续有变更请一起核对）

---

## 11. 首次从零复现的推荐顺序

下面是一套适合交给后续同学的实际顺序。

### 阶段 A：拿到仓库并本地跑起来

1. 安装 Node 22 / npm 10+
2. 克隆仓库
3. 执行 `npm ci`
4. 执行 `npm run dev`
5. 核对内容目录、图片外链、i18n 页面是否正常

### 阶段 B：准备 GitHub 仓库能力

1. 开启 GitHub Actions
2. 添加 6 个仓库 Secrets
3. 如果要用 Studio，创建 GitHub OAuth App
4. 确认 `main` / `beian-mode` 分支策略

### 阶段 C：准备服务器

1. 按 `docs/DEPLOYMENT (server).md` 初始化服务器
2. 安装 Nginx、Node 22、PM2、Docker、Compose
3. 配好域名、证书、防火墙
4. 准备 `/opt/bitfsae`
5. 启动监控栈

### 阶段 D：打通首次上线

1. push 一次到 `main`
2. 观察 `deploy.yml` 是否成功
3. 登录服务器检查 `pm2 status`
4. 访问 `https://bitfsae.xin`
5. 检查 `https://bitfsae.xin/en`
6. 检查 `https://bitfsae.xin/news`
7. 检查 `https://bitfsae.xin/monitor/`
8. 如启用 Studio，检查 `https://bitfsae.xin/__nuxt_studio/`

### 阶段 E：上线后验收

1. 首页、新闻页、英文页可访问
2. `robots.txt` 与 `sitemap.xml` 正常
3. 页面源码中 alternate/canonical 正常
4. PM2 无异常重启
5. Nginx 配置通过
6. Grafana 可经 `/monitor/` 访问

---

## 12. 域名迁移时必须同时改哪些地方

这是最容易漏的部分，集中列一次。

### 仓库代码

- `nuxt.config.ts`
  - `i18n.baseUrl`
  - `runtimeConfig.public.siteUrl`
  - `site.url`
  - `robots.sitemap`
- `ecosystem.config.cjs`
  - `NUXT_PUBLIC_SITE_URL`
- 任何硬编码站点 URL 的文案或 SEO 数据

### GitHub / OAuth / CI

- GitHub OAuth App 的 Homepage URL
- GitHub OAuth App 的 callback URL
- 如有外部白名单，也要改为新域名

### 服务器

- Nginx `server_name`
- 证书文件名与申请命令
- Grafana `GF_SERVER_DOMAIN`
- Grafana `GF_SERVER_ROOT_URL`
- DNS 解析

### 验收

- 中文与英文页面
- `/monitor/`
- Studio 登录
- IndexNow 提交

---

## 13. 常见误区

### 误区 1：运行时给 PM2 设置 `NUXT_STUDIO=true`

不要这样做。`ecosystem.config.cjs` 已明确说明：

- Nuxt 会把 `NUXT_` 前缀环境变量映射到 runtimeConfig
- 如果运行时把 `NUXT_STUDIO='true'` 塞进去，可能把 `runtimeConfig.studio` 对象覆盖成字符串
- 结果会导致 Studio 配置异常

正确做法：

- 只在**构建时**设置 `NUXT_STUDIO=true`

### 误区 2：服务器一定要保存完整源码

当前方案不是。服务器只需要：

- `.output`
- `ecosystem.config.cjs`
- `.env`

### 误区 3：Studio OAuth 一定要放进服务器 `.env`

按当前 CI 行为，不是必须。当前自动部署只在构建时注入这两个 Secret。

### 误区 4：文档里提到的所有变量都已经实际启用

不是。比如：

- `NUXT_OAUTH_GITHUB_CLIENT_ID`
- `NUXT_OAUTH_GITHUB_CLIENT_SECRET`
- `NUXT_SESSION_PASSWORD`

目前只是代码里预留，并非现网必须项。

---

## 14. 交接时建议一起保存的资料

为了真正能复现，除了代码仓库，还建议在交接材料中明确保存：

- GitHub 仓库管理员权限归属
- GitHub OAuth App 管理员账号归属
- 域名注册商账号 / DNS 管理权限
- 服务器登录方式与 SSH 私钥管理方式
- 图床 / CDN 管理方式
- Grafana 初始账号与数据目录备份方式
- 当前线上 `.env` 的实际内容备份

---

## 15. 最后的最小清单

只看这一段，也应能知道完整复现需要什么：

1. 有源码仓库 `bitfsae-nuxt`
2. 本地 Node 22 + `npm ci`
3. GitHub 仓库配置 6 个 Secrets
4. 创建 Nuxt Studio 对应的 GitHub OAuth App
5. 按 `docs/DEPLOYMENT (server).md` 配好服务器
6. 服务器准备 `/opt/bitfsae`
7. push 到 `main` 触发 `deploy.yml`
8. CI 上传 `.output` + `ecosystem.config.cjs`
9. 服务器 PM2 启动 `bitfsae`
10. Nginx 反代到 `127.0.0.1:3000`
11. 验证主站、英文页、新闻页、`/monitor/`、Studio、IndexNow

做到这一步，基本就完成了网站项目、GitHub、CI/CD、服务器与监控环境的完整复现。


