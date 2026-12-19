#!/usr/bin/env node
// 发布前的内容自检：文档结构、站内链接、本地图片、页脚/协议关键信息和外部资源依赖。
import { readdir, readFile, stat } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const errors = []
let linkCount = 0
let imageCount = 0

function fail(message) {
  errors.push(message)
}

async function exists(target) {
  try {
    await stat(target)
    return true
  } catch {
    return false
  }
}

async function walk(directory) {
  const entries = await readdir(directory, { withFileTypes: true })
  const files = []
  for (const entry of entries) {
    const full = path.join(directory, entry.name)
    if (entry.isDirectory()) files.push(...(await walk(full)))
    else files.push(full)
  }
  return files
}

function parseFrontmatter(raw) {
  const match = raw.replace(/\r\n/g, '\n').match(/^---\n([\s\S]*?)\n---\n?/)
  if (!match) return { data: {}, body: raw }
  const data = {}
  for (const line of match[1].split('\n')) {
    const index = line.indexOf(':')
    if (index === -1) continue
    const key = line.slice(0, index).trim()
    let value = line.slice(index + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    data[key] = value
  }
  return { data, body: raw.replace(/\r\n/g, '\n').slice(match[0].length) }
}

function visibleMarkdown(body) {
  return body
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/~~~[\s\S]*?~~~/g, ' ')
    .replace(/`[^`]*`/g, ' ')
}

const contentDir = path.join(root, 'content')
const contentFiles = (await walk(contentDir)).filter((file) => file.endsWith('.md'))
const docs = []

for (const file of contentFiles) {
  const relative = path.relative(contentDir, file).replaceAll('\\', '/')
  const [section, filename] = relative.split('/')
  const slug = filename.replace(/\.md$/i, '')
  const { data, body } = parseFrontmatter(await readFile(file, 'utf8'))
  const docPath = data.path || `/${section}/${slug}`
  docs.push({ file, relative, section, slug, docPath, data, body })
}

const docPaths = new Set(docs.map((doc) => doc.docPath))
const requiredDocs = [
  '/guide/quick-start',
  '/guide/add-bot',
  '/guide/active-messages',
  '/guide/first-push',
  '/guide/faq',
  '/platforms/bilibili',
  '/platforms/weibo',
  '/platforms/douyin',
  '/platforms/youtube',
  '/platforms/xiaohongshu',
  '/platforms/other-platforms',
  '/settings/mentions',
  '/settings/filters',
  '/settings/notify-switches',
  '/settings/permissions',
  '/legal/privacy',
  '/legal/terms',
  '/legal/open-source',
  '/legal/about',
]

for (const required of requiredDocs) {
  if (!docPaths.has(required)) fail(`缺少必需文档：${required}`)
}
if (docPaths.size !== docs.length) fail('存在重复的文档路径。')

for (const doc of docs) {
  if (!doc.data.title) fail(`${doc.relative} 缺少 frontmatter title。`)
  if (!doc.data.description) fail(`${doc.relative} 缺少 frontmatter description。`)
  if (!doc.data.updated) fail(`${doc.relative} 缺少 frontmatter updated。`)
  if (!/^\d{4}-\d{2}-\d{2}$/.test(doc.data.updated || '')) {
    fail(`${doc.relative} 的 updated 应为 YYYY-MM-DD。`)
  }
  if (!Number.isFinite(Number(doc.data.order)) || !doc.data.order) {
    fail(`${doc.relative} 缺少 frontmatter order。`)
  }
  if (doc.section === 'platforms') {
    const expectedStatus = doc.slug === 'bilibili' ? '已开放' : '维护人员正在加紧接入'
    if (doc.data.status !== expectedStatus) {
      fail(`${doc.relative} 的 status 应为“${expectedStatus}”。`)
    }
  }

  const visible = visibleMarkdown(doc.body)
  if (/^#\s+/m.test(visible)) fail(`${doc.relative} 正文不应使用一级标题，标题由页面统一渲染。`)
  if (doc.section === 'platforms' && doc.slug !== 'bilibili' && !visible.includes('维护人员正在加紧接入')) {
    fail(`${doc.relative} 缺少醒目的“维护人员正在加紧接入”提示。`)
  }

  const linksOnly = visible.replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
  for (const match of linksOnly.matchAll(/\]\((\/[^)#?\s]+)(?:[?#][^)]*)?\)/g)) {
    linkCount += 1
    const target = match[1].replace(/\/+$/, '') || '/'
    if (!docPaths.has(target)) fail(`${doc.relative} 的站内链接不存在：${target}`)
  }

  for (const match of visible.matchAll(/!\[[^\]]*\]\((\/[^)\s]+)\)/g)) {
    imageCount += 1
    const target = match[1].replace(/^\//, '')
    if (!(await exists(path.join(root, 'public', target)))) {
      fail(`${doc.relative} 引用的图片不存在：/${target}`)
    }
  }
}

const joinedContent = docs.map((doc) => `${doc.data.title}\n${doc.data.description}\n${doc.body}`).join('\n')
const requiredPhrases = [
  '主动消息',
  '管理员',
  '3747583379901085',
  '拉黑',
  '不得用于盈利',
  'AI',
  '违法违规',
  '维护人员正在加紧接入',
  '不存在所属关系',
  '公益性公开服务',
  'DD与BOT交流群',
  '上海睿尔智创网络科技有限公司',
]
for (const phrase of requiredPhrases) {
  if (!joinedContent.includes(phrase)) fail(`文档内容缺少关键说明：${phrase}`)
}

const siteSource = await readFile(path.join(root, 'src/data/site.js'), 'utf8')
for (const value of [
  'ddbot.ocsp.vip',
  '沪ICP备2025127306号-5',
  '980848391',
  '755612788',
  'https://github.com/cnxysoft/DDBOT-WSa/tree/next-dev',
  'https://github.com/TianXia-114514/DDBOT-Qbot-Docs-Website',
  '上海睿尔智创网络科技有限公司',
  '不存在所属关系',
  '公益性公开服务',
]) {
  if (!siteSource.includes(value)) fail(`site.js 缺少必要信息：${value}`)
}
if (joinedContent.includes('DDBOT 社群')) {
  fail('文档中不应再使用“DDBOT 社群”作为服务主体，应写运营公司或 DDBOT 项目。')
}
if (/DDBOT\s*(?:项目)?交流群/.test(joinedContent)) {
  fail('交流群应写作“DD与BOT交流群”，并注明其属于 DDBOT 项目。')
}

const botsSource = await readFile(path.join(root, 'src/data/bots.js'), 'utf8')
if (!botsSource.includes('4012463783') || !botsSource.includes('1906746711')) {
  fail('bots.js 缺少当前机器人 QQ 号或 AppID。')
}
for (const asset of ['images/bots/4012463783.jpg', 'images/bots/4012463783-qr.svg']) {
  if (!(await exists(path.join(root, 'public', asset)))) fail(`机器人资源不存在：public/${asset}`)
}
if (!(await exists(path.join(root, 'public/images/guides')))) {
  fail('缺少 public/images/guides 目录。')
}

const esaConfigPath = path.join(root, 'esa.jsonc')
if (!(await exists(esaConfigPath))) {
  fail('缺少 esa.jsonc（阿里云 ESA Pages 构建配置）。')
} else {
  let config
  try {
    config = JSON.parse(await readFile(esaConfigPath, 'utf8'))
  } catch (error) {
    fail(`esa.jsonc 不是有效的 JSON：${error.message}`)
  }
  if (config) {
    if (config.name !== 'ddbot-qbot-docs-website') {
      fail('esa.jsonc 的 name 应为 ddbot-qbot-docs-website。')
    }
    if (config.installCommand !== 'npm ci') {
      fail('esa.jsonc 的 installCommand 应为 npm ci。')
    }
    if (config.buildCommand !== 'npm run build') {
      fail('esa.jsonc 的 buildCommand 应为 npm run build。')
    }
    if (config.assets?.directory !== './dist') {
      fail('esa.jsonc 的 assets.directory 应为 ./dist。')
    }
    if (config.assets?.notFoundStrategy !== 'singlePageApplication') {
      fail('esa.jsonc 的 assets.notFoundStrategy 应为 singlePageApplication。')
    }
  }
}

if (await exists(path.join(root, 'public/CNAME'))) {
  fail('public/CNAME 是 GitHub Pages 专用配置，本项目使用阿里云 ESA Pages，不应存在。')
}
if (await exists(path.join(root, '.github/workflows/pages.yml'))) {
  fail('不应保留 GitHub Pages 部署工作流 .github/workflows/pages.yml。')
}

const resourceFiles = [
  'index.html',
  ...(await walk(path.join(root, 'src'))).filter((file) => /\.(vue|css|js|html)$/.test(file)),
]
for (const file of resourceFiles) {
  const source = await readFile(file, 'utf8')
  const relative = path.relative(root, file)
  if (/@import\s+(?:url\()?['"]?https?:/i.test(source) || /url\(\s*['"]?https?:/i.test(source)) {
    fail(`${relative} 引用了外部 CSS 资源。`)
  }
  if (/<(?:script|link|img|iframe)\b[^>]*(?:src|href)=["']https?:/i.test(source)) {
    fail(`${relative} 引用了外部脚本、样式或图片资源。`)
  }
}

if (errors.length) {
  console.error(`内容检查失败，共 ${errors.length} 项：`)
  for (const error of errors) console.error(`- ${error}`)
  process.exitCode = 1
} else {
  console.log(
    `内容检查通过：${docs.length} 篇文档，${linkCount} 个站内链接，${imageCount} 张本地图片引用，未发现外部静态资源依赖。`,
  )
}
