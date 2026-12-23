# 🛒 Supermarket App

[![CI](https://github.com/sky666svip-beep/supermarket/actions/workflows/ci.yml/badge.svg)](https://github.com/sky666svip-beep/supermarket/actions/workflows/ci.yml)
![Node.js](https://img.shields.io/badge/Node.js-22-brightgreen)
![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)
![Vue 3](https://img.shields.io/badge/Vue-3-41B883?logo=vuedotjs&logoColor=white)
![Hono](https://img.shields.io/badge/Hono-FF6B00?logo=hono&logoColor=white)
![PWA](https://img.shields.io/badge/PWA-ready-5A0FC8?logo=pwa)

<p align="center">
  <img src="frontend/src/assets/image/Greeting.jpg" alt="Supermarket App 欢迎横幅" width="100%" />
</p>

一个面向商超的移动端服务 PWA：门店信息、公告活动、社区互动、顾客反馈、购物清单/备忘、停车计费、客流上报与招聘展示。包含顾客前台与管理后台，基于 Vue 3 + Hono 构建。

## 🌟 特性

- **移动端优先**：Vue 3 Composition API + Vant UI + Tailwind CSS v4，响应式布局。
- **高性能后端**：Hono + better-sqlite3 + Drizzle ORM，单文件数据库，部署简单。
- **PWA 支持**：可安装到桌面或主屏幕；大体积宣传图/视频按需加载，不进入预缓存。
- **业务功能**：
  - 用户系统：注册登录、邮件验证码、密码找回、个人中心。
  - 顾客服务：门店地图导航、商品备忘录、购物清单、投诉反馈、停车费计算、客流分析、加入我们。
  - 社区交流：帖子发布/浏览、评论、点赞收藏、举报、求职互助版块。
  - 后台管理：用户管理、内容审核、公告管理、活动管理、客诉处理。
- **安全**：密码使用 bcryptjs 加密；登录签发 HMAC-SHA256 Token（`Authorization: Bearer <token>`）；服务端校验身份与角色，不再信任客户端传入的用户 ID。

## 📱 界面预览

移动端主要页面与管理后台设计预览（点击图片查看大图）：

| 首页 | 门店查询 | 购物清单 |
| :---: | :---: | :---: |
| [<img src="./backend/data/asset/ui/%E9%A6%96%E9%A1%B5/screen.png" alt="首页" width="180" />](./backend/data/asset/ui/%E9%A6%96%E9%A1%B5/screen.png) | [<img src="./backend/data/asset/ui/%E9%97%A8%E5%BA%97%E6%9F%A5%E8%AF%A2/screen.png" alt="门店查询" width="180" />](./backend/data/asset/ui/%E9%97%A8%E5%BA%97%E6%9F%A5%E8%AF%A2/screen.png) | [<img src="./backend/data/asset/ui/%E8%B4%AD%E7%89%A9%E6%B8%85%E5%8D%95/screen.png" alt="购物清单" width="180" />](./backend/data/asset/ui/%E8%B4%AD%E7%89%A9%E6%B8%85%E5%8D%95/screen.png) |

| 社区 | 停车计费 | 商场后台管理 |
| :---: | :---: | :---: |
| [<img src="./backend/data/asset/ui/%E7%A4%BE%E5%8C%BA/screen.png" alt="社区" width="180" />](./backend/data/asset/ui/%E7%A4%BE%E5%8C%BA/screen.png) | [<img src="./backend/data/asset/ui/%E5%81%9C%E8%BD%A6%E8%AE%A1%E8%B4%B9/screen.png" alt="停车计费" width="180" />](./backend/data/asset/ui/%E5%81%9C%E8%BD%A6%E8%AE%A1%E8%B4%B9/screen.png) | [<img src="./backend/data/asset/ui/%E5%95%86%E5%9C%BA%E5%90%8E%E5%8F%B0%E7%AE%A1%E7%90%86/screen.png" alt="商场后台管理" width="180" />](./backend/data/asset/ui/%E5%95%86%E5%9C%BA%E5%90%8E%E5%8F%B0%E7%AE%A1%E7%90%86/screen.png) |

## 🛠️ 技术栈

| 层 | 技术 |
|---|---|
| 前端 | Vue 3、TypeScript、Vite、Vant UI、Tailwind CSS v4、Pinia、Vue Router、Leaflet、vite-plugin-pwa |
| 后端 | Node.js、Hono、better-sqlite3、Drizzle ORM、bcryptjs、nodemailer、sharp |
| 部署 | PM2、Caddy、Cloudflare Tunnel（可选） |

**Node.js 版本**：建议 22（见 `.nvmrc`），最低需支持 Vite 8 的 Node 20.19+。

## 📁 目录结构

```text
supermarket/
├── frontend/                 # 前端 Vue 3 + Vite
│   ├── public/asset/         # 招聘宣传图片与视频（已入库，按需静态分发）
│   └── src/                  # 页面、API 封装、路由、工具
├── backend/                  # 后端 Hono + SQLite
│   ├── data/                 # 运行时数据库与上传文件（勿入库）
│   ├── drizzle/              # 数据库迁移 SQL
│   ├── scripts/              # 初始化与数据导入脚本
│   └── src/                  # 路由、数据库、定时任务
├── Caddyfile                 # 反向代理与静态站点配置
├── ecosystem.config.cjs      # PM2 进程配置
├── start.bat / stop.bat / update.bat  # Windows 运维脚本
└── .env.example              # 各目录均有对应模板
```

## 🚀 快速开始（开发）

```bash
git clone <your-repository-url>
cd supermarket
npm run install:all
```

### 1. 配置环境变量

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

至少设置：

- `backend/.env` 中的 `AUTH_SECRET`：任意长随机字符串，生产环境必填。
- 如需邮件验证码/找回密码，填写 `MAIL_USERNAME`、`MAIL_PASSWORD`。
- 如需自动定位，填写至少一个地图服务 Key（`VITE_AMAP_KEY` 等）。

### 2. 初始化数据库

```bash
cd backend
npm run db:push
npx tsx scripts/create_admin.ts
npx tsx scripts/import_stores.ts
npx tsx scripts/seed_parking.ts
cd ..
```

> `create_admin.ts` 默认创建 `admin / admin123`。**首次登录后请立即修改密码**，或在部署前修改脚本中的默认值。

### 3. 启动开发服务器

```bash
npm run dev
```

- 前端：`http://localhost:5173`
- 后端：`http://localhost:3000`

## 📦 生产部署

### 前置依赖

- Node.js 22（或 20.19+）
- PM2：`npm i -g pm2`
- Caddy：安装在 PATH 中，或放在项目根目录作为 `caddy.exe` / `caddy`
- Cloudflare Tunnel（可选）：安装为 `cloudflared` / `cloudflared.exe`，并设置 `TUNNEL_TOKEN`

### 步骤

```bash
# 1. 构建
cd frontend && npm run build && cd ..
cd backend && npm run build && cd ..

# 2. 初始化数据库（首次部署，命令见上文）

# 3. 启动
# Linux/macOS
TUNNEL_TOKEN=<你的token> pm2 start ecosystem.config.cjs
# Windows
set TUNNEL_TOKEN=<你的token>
start.bat
```

未设置 `TUNNEL_TOKEN` 时，PM2 只启动后端和 Caddy，不会启动隧道进程。

Caddy 默认监听 `:8080`，前端目录默认为 `./frontend/dist`，可通过环境变量 `SITE_ROOT` 覆盖。若需公网访问，将 Cloudflare Tunnel 指向 `http://localhost:8080`。

### 安全提醒

- 生产环境必须设置 `AUTH_SECRET`，否则后端会拒绝启动。
- 不要将真实 `.env`、`TUNNEL_TOKEN` 或任何密钥提交到仓库。
- 若此仓库曾公开过含 token 的旧版本配置，请在 Cloudflare 侧撤销并轮换该 token。
- 管理接口均已在服务端校验 Token 与 `admin` 角色；前端路由守卫仅用于交互体验，不作为安全边界。

## 🤝 参与贡献

欢迎通过 [Bug 反馈](./.github/ISSUE_TEMPLATE/bug_report.yml)、[功能建议](./.github/ISSUE_TEMPLATE/feature_request.yml) 或 Pull Request 参与项目；提交 PR 前请按 [PR 模板](./.github/PULL_REQUEST_TEMPLATE.md) 完成自检，CI 会自动校验前后端构建。

## 📄 许可证

[ISC License](./LICENSE)
