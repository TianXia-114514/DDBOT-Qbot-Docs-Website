<div align="center">

# DDBOT 文档站

**基于 DDBOT 的公开 QQ 机器人使用文档**<br>
Vue 3 · Vite · 阿里云 ESA Pages

[文档站](https://ddbot.ocsp.vip) · [站点仓库](https://github.com/TianXia-114514/DDBOT-Qbot-Docs-Website) · [DDBOT 项目](https://github.com/cnxysoft/DDBOT-WSa/tree/next-dev) · [上游文档](https://kizunerwe.github.io/DDBOT-WSa-docs/)

---

</div>

> [!IMPORTANT]
> **本站不是 DDBOT 官方文档站。** 本站及本机器人服务由上海睿尔智创网络科技有限公司独立提供，与 DDBOT 项目及其作者、维护者不存在所属关系；仅面向不方便自行部署的用户提供公益性公开服务，不得用于盈利或违法违规用途。

## 简介

本仓库是 [ddbot.ocsp.vip](https://ddbot.ocsp.vip) 的源代码与文档内容，面向公开 QQ 机器人的群主、管理员和普通用户。内容覆盖添加机器人、主动消息与群权限、B 站订阅、群内设置、常见问题以及运营协议。

本站是纯静态站点，不包含 DDBOT 服务端、机器人后端或其他第三方平台的登录配置；文档内容整理自 [DDBOT 上游文档](https://kizunerwe.github.io/DDBOT-WSa-docs/)，并按公开 QQ 机器人的实际使用方式重新组织。

## 当前状态

| 项目 | 状态 |
| --- | --- |
| 已开放平台 | **B 站**直播、B 站动态 |
| 接入中平台 | 微博、抖音、YouTube、小红书及其他平台（维护人员正在加紧接入） |
| 当前公开机器人 | 昵称 `zakou~`，QQ `4012463783`，另有 2 个预留机器人席位 |
| 推送前提 | 机器人侧需开启**主动消息**；`@全体成员` 需群主将机器人设为**群管理员** |

## 特性

- 使用 Markdown 编写文档，自动生成侧栏、站内搜索、文章目录、阅读时长和上一篇/下一篇导航。
- 兼容常用 Markdown 强调、列表、表格、引用、代码块、图片及 GitHub 风格提示块。
- 提供可确认的公告弹窗，支持“我知道了”、不再弹出以及公告内容更新后重新提示。
- 机器人卡片、头像和二维码全部保存在本地；页面不依赖第三方字体、统计脚本、CDN 或运行时接口。
- 支持浅色/深色主题、移动端适配和纯静态构建，可直接发布到阿里云 ESA Pages。
- 站点无后端、无访客统计；主题和公告偏好只保存在浏览器本地。

## 快速开始

环境要求：Node.js 22.x（[package.json](./package.json) 的 `engines.node` 供 ESA Pages 选择构建版本）。

```bash
git clone https://github.com/TianXia-114514/DDBOT-Qbot-Docs-Website.git
cd DDBOT-Qbot-Docs-Website
npm install
npm run dev
```

> 本仓库是独立 Git 仓库。在当前 DDBOT-WSa 工作区中，本站位于 `docs-website/`；请在该目录内独立维护，不要合并或推送到上层 DDBOT 仓库。

常用命令：

| 命令 | 说明 |
| --- | --- |
| `npm run dev` | 启动本地开发服务器 |
| `npm run build` | 生成机器人二维码并构建到 `dist/` |
| `npm run preview` | 预览 `dist/` 中的静态产物 |
| `npm run check` | 检查文档结构、站内链接、图片、页脚信息和外部资源依赖 |
| `npm run verify` | 执行 `check` 后构建，发布前推荐运行 |
| `npm run qr` | 按 `src/data/bots.js` 重新生成机器人二维码 |
| `npm run avatars` | 从 QQ 头像接口同步头像到本地（需要联网，日常构建不执行） |

## 文档维护

文档位于 `content/`，分成四个分组：

| 目录 | 内容 |
| --- | --- |
| `content/guide/` | 快速开始、添加机器人、主动消息、首次推送、常见问题 |
| `content/platforms/` | B 站及各接入中平台的订阅说明 |
| `content/settings/` | @ 提醒、内容过滤、通知开关、权限 |
| `content/legal/` | 运营与独立性声明、隐私协议、服务协议、开源与社群 |

新增或修改 `.md` 文件后，侧栏、搜索、文章目录和相邻文档会自动更新。页面路径由文件位置决定，例如 `content/guide/new-topic.md` 对应 `#/guide/new-topic`。

每篇文档使用 frontmatter：

```markdown
---
title: 快速开始
description: 从添加机器人到收到第一条推送。
updated: 2026-12-19
order: 10
tags: 入门, 主动消息
---
```

编辑时遵循以下约定：

- `order` 越小越靠前，同一分组内按该顺序排列。
- 正文不写一级标题（`# `），页面会用 `title` 渲染统一的一级标题。
- 站内链接使用绝对路径，例如 `[主动消息](/guide/active-messages)`。
- 图片放在 `public/images/` 下，并使用 `/images/...` 引用；不要引用外部图片。
- 平台文档使用 `status` 字段：当前仅 `bilibili.md` 为 `已开放`，其他平台为 `维护人员正在加紧接入`。
- 文档会经过 HTML 清理，不支持的标签、脚本、内联事件会被移除。

支持以下 GitHub 风格提示块，分别显示为提示、小技巧、重要、注意、警告：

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

修改后运行 `npm run check`；发布前运行 `npm run verify`。

### 公告

公告正文位于 `src/data/notice.md`，使用与文档相同的 Markdown 渲染器，支持上述提示块和站内链接。修改后重新构建即可发布。

- “我知道了”：关闭本次公告，重新进入站点后仍会显示。
- “不再弹出”：记住当前公告内容，内容未变化时不再自动弹出；公告内容更新后会重新出现。
- 站点只保存公告内容的本地指纹，不依赖后端。

### 机器人卡片

机器人配置位于 `src/data/bots.js`。当前开放 1 个机器人，并预留 2 个展示席位。

- 新增机器人时，复制配置项并填写 `id`、`name`、`qq`、`appid`、`avatar`、`inviteUrl`、`qr`、`notes`。
- `name` 只控制该机器人自身的展示昵称，不是站点全局名称；后续机器人请各自填写昵称。
- 头像放在 `public/images/bots/` 下，也可以直接替换现有文件。
- 扫码添加链接变化时，同时更新 `inviteUrl` 并运行 `npm run qr` 重新生成二维码。

二维码与头像均在本地生成或保存，站点运行时不请求二维码服务或 QQ 头像接口。

### 待补充的指引图片

部分操作说明中的指引图片尚未提供，文档里已用不可见的 `<!-- 指引图片预留（稍后提供）：... -->` 注释预留位置。补充图片时：

1. 把图片放到 `public/images/guides/`。
2. 找到对应 Markdown 文件中的预留注释，替换为图片，例如：

```markdown
![群内发送订阅命令后的回复示例](/images/guides/watch-command-reply.png)
```

3. 运行 `npm run check` 确认图片存在，再运行 `npm run verify`。

## 项目结构

```text
docs-website/
├─ content/                  文档源文件（Markdown）
│  ├─ guide/                 使用指南
│  ├─ platforms/             平台指南
│  ├─ settings/              群内设置
│  └─ legal/                 运营声明、隐私协议、服务协议、开源与社群
├─ public/                   原样复制的静态资源
│  ├─ images/bots/           机器人头像和二维码
│  ├─ images/guides/         后续补充的指引图片
│  └─ favicon.svg            站点图标
├─ scripts/
│  ├─ generate-qr.mjs        生成本地二维码
│  ├─ fetch-avatars.mjs      同步本地头像
│  └─ check-site.mjs         发布前内容检查
├─ src/
│  ├─ components/            顶部导航、搜索、公告、机器人卡片等
│  ├─ data/                  站点信息、机器人配置、公告
│  ├─ utils/                 Markdown 渲染与图标
│  ├─ views/                 首页与文档页
│  └─ styles.css             全站主题和组件样式
├─ esa.jsonc                 阿里云 ESA Pages 构建与路由配置
├─ vite.config.js            Vite 构建配置
└─ package.json              项目依赖与脚本
```

## 构建与部署

本项目使用**阿里云 ESA（边缘安全加速）Pages**，不使用 GitHub Pages。GitHub 仅用于托管代码，ESA Pages 从仓库拉取源码并构建。

`vite.config.js` 使用相对资源路径 `base: './'`，路由采用 hash 模式，因此静态产物可在测试域名、自定义域名或任意子路径下正常加载和刷新。

仓库根目录的 [`esa.jsonc`](./esa.jsonc) 是构建配置：

| 配置 | 值 |
| --- | --- |
| 安装命令 | `npm ci` |
| 构建命令 | `npm run build` |
| 静态资源目录 | `./dist` |
| 路由回退 | `singlePageApplication` |

发布步骤：

1. 确认改动已推送到 `main`，并已在本地执行 `npm run verify`。
2. 登录 [ESA 控制台](https://esa.console.alibabacloud.com/)，进入 **边缘计算和 AI → 函数和 Pages → 创建**，按提示导入 `TianXia-114514/DDBOT-Qbot-Docs-Website` 仓库。
3. 生产分支选择 `main`；仓库已有 `esa.jsonc` 时，ESA Pages 会读取其中的构建配置。若控制台要求填写 Node.js 版本，请选择 22.x。
4. 在 Pages 详情的“域名”页签绑定 `ddbot.ocsp.vip`。该域名需要归属于当前账号下可用的 ESA 站点；NS 接入会自动添加 DNS 记录，CNAME 接入则按控制台提示到域名 DNS 服务商添加记录。

推送 `main` 后会自动触发重新构建。相关官方文档：

- [使用 Pages 部署](https://www.alibabacloud.com/help/zh/edge-security-acceleration/esa/user-guide/build-pages#1)
- [关联 GitHub 仓库](https://www.alibabacloud.com/help/zh/edge-security-acceleration/esa/user-guide/connect-pages-to-github)
- [绑定自定义域名](https://www.alibabacloud.com/help/zh/edge-security-acceleration/esa/user-guide/domain-binding#1)

## 运营与协议

- 运营主体：上海睿尔智创网络科技有限公司（[www.rezcwl.cn](https://www.rezcwl.cn)）
- 备案号：沪ICP备2025127306号-5
- [运营与独立性声明](./content/legal/about.md)
- [隐私协议](./content/legal/privacy.md)
- [服务协议](./content/legal/terms.md)
- [开源与社群](./content/legal/open-source.md)

运营与隐私条款涵盖数据收集与处理、内容可能由 AI 处理、第三方能力、数据保留与删除、禁止违法违规内容、免费公开不得盈利，以及本站与 DDBOT 项目的关系。

## 交流与反馈

- 站点与文档问题：[GitHub Issues](https://github.com/TianXia-114514/DDBOT-Qbot-Docs-Website/issues)
- DDBOT 项目交流群：`980848391`（推荐）；`755612788`（已满）
- DDBOT-WSa 项目：[cnxysoft/DDBOT-WSa](https://github.com/cnxysoft/DDBOT-WSa)
- DDBOT 原项目：[Sora233/DDBOT](https://github.com/Sora233/DDBOT)

> 以上两个交流群属于 **DDBOT 项目**，不是本站或本机器人的官方群。DDBOT 功能、上游文档或开源项目问题，请同时参考上游项目的 Issues 与文档。

## 致谢

本站使用 [DDBOT-WSa](https://github.com/cnxysoft/DDBOT-WSa) 的公开能力与文档资料，感谢 DDBOT 项目及所有上游贡献者。

DDBOT 项目以 AGPL-3.0 许可开源，本站为独立维护的第三方文档站点，不包含 DDBOT 服务端程序代码。
