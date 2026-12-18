# 基于 DDBOT 的公开 QQ 机器人文档站

面向公开使用的 QQ 官方机器人用户的静态文档站，使用 Vue 3 + Vite 构建，通过阿里云 ESA Pages 发布。

本站及本机器人服务由上海睿尔智创网络科技有限公司独立运营，与 DDBOT 项目及其作者、维护者不存在所属关系；仅面向不方便自行部署的用户提供公益性公开服务。

- 站点域名：`https://ddbot.ocsp.vip`
- 文档内容：`content/` 下的 Markdown
- 页面框架：仿照 ACG API 项目的浅色/深色卡片式布局
- 站点源码：<https://github.com/TianXia-114514/DDBOT-Qbot-Docs-Website>
- 开源项目：<https://github.com/cnxysoft/DDBOT-WSa/tree/next-dev>

本目录是**独立的 Git 仓库**。请只在本目录内提交，不要把 `docs-website/` 提交到上层的 DDBOT 仓库。

## 本地开发

环境要求：Node.js 22.x（`package.json` 的 `engines.node` 会供 ESA Pages 选择构建版本）；本项目在 Node.js 24.21.0 上也能正常构建和检查（npm 可能提示 `EBADENGINE` 警告，但不影响使用）。npm 11 可直接使用。

```bash
npm install
npm run dev
```

常用命令：

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动本地开发服务器 |
| `npm run build` | 生成前先更新二维码，再构建到 `dist/` |
| `npm run preview` | 预览已构建的静态站点（不要用 `npm run preview -- --port N` 传参，可直接运行 `npx vite preview --host 127.0.0.1 --port 4173`） |
| `npm run check` | 检查文档结构、站内链接、图片、页脚信息和外部资源依赖 |
| `npm run verify` | 执行 `check` 后构建，是发布前推荐使用的完整检查 |
| `npm run qr` | 按 `src/data/bots.js` 重新生成机器人二维码 |
| `npm run avatars` | 从 QQ 头像接口重新下载机器人头像到本地（需要联网；日常构建不执行） |

## 目录结构

```text
docs-website/
├─ content/                 文档源文件（Markdown）
│  ├─ guide/                使用指南
│  ├─ platforms/            平台指南
│  ├─ settings/             群内设置
│  └─ legal/                运营声明、隐私协议、服务协议、开源与社群
├─ public/                  原样复制的静态资源
│  ├─ images/bots/          机器人头像和二维码
│  ├─ images/guides/        后续补充的指引图片
│  └─ favicon.svg           站点图标
├─ scripts/
│  ├─ generate-qr.mjs       本地生成二维码
│  ├─ fetch-avatars.mjs     下载机器人头像
│  └─ check-site.mjs        发布前内容检查
├─ esa.jsonc                阿里云 ESA Pages 构建与路由配置
├─ src/
│  ├─ components/           顶部导航、搜索、公告、机器人卡片等
│  ├─ data/                 站点信息、机器人配置、公告
│  ├─ utils/                Markdown 渲染与图标
│  ├─ views/                首页与文档页
│  └─ styles.css            全站主题和组件样式
└─ vite.config.js           Vite 构建配置
```

## 编辑文档

新增或修改文档不需要改 Vue 组件。在 `content/<分组>/` 下新增 `.md` 文件，侧栏、上一篇/下一篇、搜索和文章目录会自动更新。文件路径决定访问路径，例如：

```text
content/guide/new-topic.md  →  #/guide/new-topic
```

每篇文档开头保留 frontmatter：

```markdown
---
title: 快速开始
description: 从添加机器人到收到第一条推送。
updated: 2026-12-19
order: 10
tags: 入门, 主动消息
---
```

规则：

- `order` 越小越靠前；同一分组内按 `order` 排序。
- 正文不要写一级标题（`# `）；页面会用 `title` 渲染统一的一级标题。
- 站内文档链接写绝对路径，例如 `[主动消息](/guide/active-messages)`。
- 本地图片放在 `public/images/` 下，并用 `/images/...` 引用。
- 修改文档后运行 `npm run check`，再运行 `npm run build` 或 `npm run verify`。
- 平台文档可使用 frontmatter 的 `status` 字段：`已开放` 或 `维护人员正在加紧接入`。当前仅 `bilibili.md` 应为 `已开放`，其余平台页面必须同时包含醒目的 `维护人员正在加紧接入` 提示。

## Markdown 与提示块

站点使用 `marked` 渲染 Markdown，支持常用强调、列表、表格、引用、代码块、行内代码、图片和链接。另兼容 GitHub 风格的提示块：

```markdown
> [!NOTE]
> 补充说明。

> [!TIP]
> 操作建议。

> [!IMPORTANT]
> 重要信息。

> [!WARNING]
> 可能出错或造成数据影响的操作。

> [!CAUTION]
> 高风险操作。
```

`<!-- ... -->` HTML 注释不会显示在页面上，当前用于标记稍后补充的指引图片位置。不要在文档中放置脚本或内联事件；这些内容会在渲染时被过滤。

## 公告弹窗

公告正文在 `src/data/notice.md`，使用与文档相同的 Markdown 渲染器，支持强调、列表、链接、引用、代码以及 `> [!NOTE]` / `> [!TIP]` / `> [!IMPORTANT]` / `> [!WARNING]` / `> [!CAUTION]` 提示块。修改并重新构建即可发布；公告内容改动后，即使访客此前点过“不再弹出”，页面也会按新的公告内容重新展示。

交互逻辑与参考站 `E:\acgpic-master` 的公告弹窗保持一致：

- 点击“我知道了”：关闭本次公告；刷新或重新进入站点后仍会再次展示。
- 点击“不再弹出”：把当前公告内容的指纹保存到浏览器 `localStorage`，之后同一内容不再自动弹出；公告内容变化后重新弹出。
- 点击右上角关闭、遮罩或按 `Esc` 与“我知道了”等价；按钮在桌面端与移动端的排列也沿用参考站。
- 公告内容只保存在静态文件中，不依赖后端或第三方服务。

本站的存储键为 `ddbot-docs-notice-mute`（参考站为 `vh-notice-mute`），以免同一浏览器下不同站点互相影响。指纹算法与参考站相同。

公告中的站内链接使用路由格式，例如 `[快速开始](#/guide/quick-start)`。

## 机器人卡片与二维码

机器人配置在 `src/data/bots.js`。当前公开 1 个机器人（QQ `4012463783`，AppID `1906746711`），并预留了 3 个后续席位。

当前二维码的添加链接是：

<https://qun.qq.com/qunpro/robot/qunshare?robot_appid=1906746711&robot_uin=4012463783>

新增机器人时：

1. 在 `bots` 数组复制一项，填写 `id`、`name`、`qq`、`appid`、`avatar`、`inviteUrl`、`qr`。
2. 把头像放到 `public/images/bots/`。现有头像 `public/images/bots/4012463783.jpg` 由 QQ 头像接口下载并转成 JPEG 后保存在本地；也可以直接替换同名文件。
3. 运行 `npm run qr`，生成 `qr` 字段指定的 SVG 二维码。
4. 如果用于添加的链接变化，同时更新 `inviteUrl` 和 `qr`。

二维码在本地由 `qrcode` 生成成 SVG，站点运行时不加载任何二维码服务或外部图片。新增机器人后请检查 `bot` 字段与二维码内容对应，再提交生成出来的 SVG。

## 后续补充指引图片

目前拿到的需求说明中，操作指引图片稍后提供；文档中已经用不可见的 HTML 注释预留了位置，页面上暂时不会出现破图。图片请放到 `public/images/guides/`，命名建议如下：

| 文档 | 预留图片名 |
| --- | --- |
| `guide/quick-start.md` | `overview-flow.png` |
| `guide/add-bot.md` | `add-bot-step1.png`、`add-bot-group.png`、`group-admin-set-bot.png` |
| `guide/active-messages.md` | `active-message-notice.png` |
| `guide/first-push.md` | `watch-command-reply.png`、`list-result.png` |
| `guide/faq.md` | `faq-push-check.png`、`faq-at-all.png` |
| `platforms/bilibili.md` | `bilibili-index.png`、`bilibili-watch.png` |
| `platforms/weibo.md` | `weibo-uid.png`、`weibo-subscribe.png` |
| `platforms/douyin.md` | `douyin-id.png`、`douyin-watch.png` |
| `platforms/youtube.md` | `youtube-channel-id.png`、`youtube-subscribe.png` |
| `platforms/xiaohongshu.md` | `xhs-profile-id.png`、`xhs-watch.png` |
| `platforms/other-platforms.md` | `other-platform-command.png` |
| `settings/mentions.md` | `at-all-config.png`、`group-admin-entry.png` |
| `settings/filters.md` | `filter-config.png` |
| `settings/notify-switches.md` | `notify-switches.png` |
| `settings/permissions.md` | `permission-denied.png` |

找到对应 Markdown 文件末尾类似的注释：

```markdown
<!-- 指引图片预留（稍后提供）：watch-command-reply.png —— ... -->
```

把注释替换为图片即可（按需要调整替代文字）：

```markdown
![在群内发送订阅命令后的回复示例](/images/guides/watch-command-reply.png)
```

图片补充完成后运行 `npm run check`，检查图片文件是否存在，再运行 `npm run verify`。

## 站点信息、页脚与协议

- 页脚备案号、公司、域名、GitHub 地址、DDBOT 开源地址、上游文档地址和两个交流群：`src/data/site.js`。
- 隐私协议：`content/legal/privacy.md`。
- 服务协议：`content/legal/terms.md`。
- 开源与社群信息：`content/legal/open-source.md`。
- 运营与独立性声明：`content/legal/about.md`。

当前页脚保留的备案信息为：`沪ICP备2025127306号-5`，主体为上海睿尔智创网络科技有限公司。本站及本机器人服务与 DDBOT 项目及其作者、维护者不存在所属关系；DDBOT 项目交流群为 `980848391` 和 `755612788`，属于 DDBOT 项目，不是本站或本机器人的官方群。

运营声明、隐私协议和服务协议已覆盖数据隐私、AI 处理、第三方服务、安全与保留期限、用户权利、免费公开不得盈利、禁止违法违规内容、与 DDBOT 项目的关系和当前仅开放 B 站等主题。这些内容涉及运营信息，修改前请确认与实际服务一致。

## 构建与阿里云 ESA Pages 部署

本项目使用**阿里云 ESA（边缘安全加速）的“函数和 Pages”**发布，不使用 GitHub Pages。仓库中不保留 GitHub Pages 工作流或 `public/CNAME`；GitHub 仅用于托管代码，ESA Pages 从该仓库拉取代码并按根目录的 `esa.jsonc` 构建。

`npm run build` 输出到 `dist/`。`vite.config.js` 使用相对资源路径 `base: './'`，路由使用 hash 模式，因此静态产物在 ESA Pages 的测试域名、自定义域名或任意子路径下都可以正常加载和刷新。

仓库根目录的 `esa.jsonc` 是正式构建配置（优先级高于 ESA 控制台）：

| 配置项 | 值 | 说明 |
| --- | --- | --- |
| `name` | `ddbot-qbot-docs-website` | ESA Pages 项目名，可在控制台沿用该名称 |
| `installCommand` | `npm ci` | 按 `package-lock.json` 确定性安装依赖 |
| `buildCommand` | `npm run build` | 构建产出到 `dist/` |
| `assets.directory` | `./dist` | 静态资源目录 |
| `assets.notFoundStrategy` | `singlePageApplication` | 未匹配路径回退到 `index.html` |

这是纯静态站点，不需要边缘函数，因此没有配置 `entry`。构建产物使用带哈希的资源文件名，更新文档后重新部署即可，不需要手动修改资源路径。

### 发布步骤

1. 确认代码已推送到 GitHub 的 `main` 分支。
2. 登录 [ESA 控制台](https://esa.console.alibabacloud.com/)，在左侧进入 **边缘计算和 AI → 函数和 Pages → 创建**，按控制台提示授权并导入 `TianXia-114514/DDBOT-Qbot-Docs-Website` 仓库。
3. 生产分支选择 `main`。仓库已有 `esa.jsonc` 时，ESA 会自动读取其中的构建配置；如果控制台此时仍要求查看或填写，请与上表保持一致（静态资源目录 `./dist`，Node.js 版本 `22.x`）。
4. 点击开始部署并等待构建完成。首次通过后，ESA 会提供仅供测试的公共域名；按控制台要求附加 access token（有效期约 60 分钟）后才能访问，正式访问请绑定自定义域名。
5. 在 Pages 详情的“域名”页签选择“添加域名”，填写 `ddbot.ocsp.vip`。该域名需要归属于当前账号下的可用 ESA 站点。NS 接入时，ESA 会自动添加 DNS 记录，通常约 1 分钟生效；CNAME 接入时，需要到域名 DNS 服务商处添加控制台给出的 CNAME 记录，并等待 CNAME 状态变为已配置。自定义域名会继承站点配置，HTTPS 取决于站点是否已启用 SSL/TLS。
6. 部署后用浏览器检查首页、`/#/guide/quick-start`、公告弹窗和机器人二维码。之后每次推送到 `main` 都会自动触发 ESA Pages 重新构建。

正式发布前建议在本地执行一次 `npm run verify`，确认文档、站内链接和静态资源检查全部通过。修改内容后，如果没有上传指引图片，原有占位注释不会影响页面显示。

## GPG 签名与敏感信息

提交应使用本机已有的 GPG 密钥签名；仓库中不保存任何私钥、公钥文件、token、密码或 `.env`。配置只写在本机 Git 配置里，例如：

```bash
git config --local commit.gpgsign true
git config --local user.signingkey <你的 GPG 密钥指纹>
git config --local user.name <提交者名称>
git config --local user.email <提交邮箱>
```

提交前确认：

```bash
git status
git grep -nE '(BEGIN PGP PRIVATE KEY|ghp_|github_pat_|sk-[A-Za-z0-9])' || true
```

不应提交的文件已在 `.gitignore` 中忽略：`node_modules/`、`dist/`、`.npm-cache/`、`.preview/`、`.env*`、本机浏览器配置、`.DS_Store`、`Thumbs.db`。

## 资源与隐私原则

站点不加载外部字体、统计脚本、CDN 或第三方 JavaScript，所有页面资源来自构建产物；只有用户主动点击的外部链接才会离开站点。图标使用内联 SVG，机器人头像和二维码已保存到本地。`npm run avatars` 是维护时可选执行的联网脚本，不会在页面运行时调用 QQ 头像接口。

站点本身不收集访客数据；公告关闭偏好、主题选择等只保存在浏览器 `localStorage` 中。QQ 机器人服务的数据处理说明见[隐私协议](https://ddbot.ocsp.vip/#/legal/privacy)和 `content/legal/privacy.md`。
