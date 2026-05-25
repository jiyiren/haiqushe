# 海趣社（haiqushe）

收录有趣、实用网站与 AIGC 工具的导航站，基于 [Astro](https://astro.build/) 构建的静态站点。

## 技术栈

- **框架**：Astro 5（静态输出）
- **搜索**：[Pagefind](https://pagefind.app/)（构建时生成索引）
- **站点地图**：`@astrojs/sitemap`
- **数据**：`src/data/*.json`（分类、网站、榜单等）

## 本地开发

**环境要求**：Node.js 20+，npm 9+

```bash
# 安装依赖
npm ci

# 启动开发服务器（默认 http://localhost:4321）
npm run dev
```

## 构建

```bash
npm run build
```

构建流程包含三步：

1. `astro check` — TypeScript 类型检查
2. `astro build` — 生成静态站点到 `dist/`
3. `pagefind --site dist` — 生成全站搜索索引（输出到 `dist/pagefind/`）

本地预览构建结果：

```bash
npm run preview
```

> 仅运行 `astro build` 不会生成搜索索引，`/search` 页面将无法正常工作。请始终使用 `npm run build`。

## 部署到 Vercel

本项目为**纯静态站点**，无需 `@astrojs/vercel` 适配器。仓库根目录的 [`vercel.json`](./vercel.json) 已声明构建与输出配置，Vercel 导入项目后会自动读取。

### vercel.json 说明

| 字段 | 值 | 说明 |
|------|-----|------|
| `framework` | `astro` | 使用 Astro 预设，便于平台识别 |
| `installCommand` | `npm ci` | 按 `package-lock.json` 安装依赖 |
| `buildCommand` | `npm run build` | 含类型检查、静态构建与 Pagefind 索引 |
| `outputDirectory` | `dist` | Astro 静态产物目录 |

### 方式一：通过 Git 仓库（推荐）

1. 将代码推送到 GitHub / GitLab / Bitbucket。
2. 登录 [Vercel](https://vercel.com)，点击 **Add New → Project**，导入该仓库。
3. Vercel 会检测到 Astro 并读取 `vercel.json`；确认以下设置与仓库一致即可：
   - **Framework Preset**：Astro
   - **Build Command**：`npm run build`
   - **Output Directory**：`dist`
   - **Install Command**：`npm ci`
4. 点击 **Deploy**，等待构建完成。
5. （可选）在 **Settings → Domains** 绑定自定义域名（如 `www.haiqushe.com`）。
6. 若生产域名与 [`astro.config.mjs`](./astro.config.mjs) 中的 `site` 不一致，请修改 `site` 为最终访问地址，以保证 sitemap、canonical 等链接正确：

   ```js
   export default defineConfig({
     site: "https://www.haiqushe.com",
     // ...
   });
   ```

**分支与预览**：推送到非生产分支会生成 Preview Deployment；合并到生产分支（通常为 `main`）会触发生产部署。

### 方式二：Vercel CLI

```bash
# 安装 CLI（全局，仅需一次）
npm install -g vercel

# 在项目根目录登录并部署
vercel login
vercel

# 首次交互时，若询问是否覆盖项目设置，选择 N，使用 vercel.json 中的配置
# 生产环境部署
vercel --prod
```

### 环境变量

当前项目**不需要**配置 Vercel 环境变量。若后续接入分析、API 等，可在 Vercel 项目 **Settings → Environment Variables** 中添加，并在代码中通过 `import.meta.env` 读取。

### 常见问题

| 现象 | 处理 |
|------|------|
| `/search` 无结果或提示索引未生成 | 确认构建命令为 `npm run build`，且日志中有 Pagefind 步骤 |
| 构建失败于 `astro check` | 本地执行 `npm run build` 查看类型错误并修复 |
| sitemap / 绝对链接域名不对 | 检查 `astro.config.mjs` 的 `site` 是否与生产域名一致 |
| Node 版本不兼容 | 在 Vercel 项目 **Settings → General → Node.js Version** 设为 **20.x** |

## 项目结构（简要）

```
├── astro.config.mjs    # Astro 与站点 URL 配置
├── vercel.json         # Vercel 构建与输出配置
├── public/             # 静态资源（原样复制到 dist）
├── src/
│   ├── data/           # JSON 数据（分类、网站、榜单）
│   ├── pages/          # 路由页面
│   ├── components/     # 组件
│   └── lib/content.ts  # 数据读取与筛选
└── dist/               # 构建输出（勿提交到 Git）
```

## 脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 本地开发 |
| `npm run build` | 生产构建（含搜索索引） |
| `npm run preview` | 预览 `dist` 构建结果 |
