import { markdownToPlainText, parseFrontmatter } from '../utils/markdown.js'

// 所有文档都放在 /content 下，新增 Markdown 文件即可自动出现在侧栏和搜索里。
const modules = import.meta.glob('/content/**/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

export const SECTIONS = [
  {
    id: 'guide',
    title: '使用指南',
    icon: 'book',
    description: '从添加机器人到主动消息，第一次使用看这里。',
  },
  {
    id: 'platforms',
    title: '平台指南',
    icon: 'broadcast',
    description: '当前仅开放 B 站，其他平台接入进度与后续说明。',
  },
  {
    id: 'settings',
    title: '群内设置',
    icon: 'sliders',
    description: '过滤、@全体、消息开关等管理员设置。',
  },
  {
    id: 'legal',
    title: '关于与协议',
    icon: 'shield',
    description: '运营声明、服务协议、隐私说明及开源项目信息。',
  },
]

function sectionTitle(sectionId) {
  return SECTIONS.find((item) => item.id === sectionId)?.title || '其他'
}

function normalizePath(value) {
  const path = String(value || '').trim()
  if (!path) return ''
  const withSlash = path.startsWith('/') ? path : `/${path}`
  return withSlash.replace(/\/+$/, '')
}

function readingMinutes(text) {
  const cjk = (text.match(/[\u3400-\u9fff]/g) || []).length
  const latin = (text.replace(/[\u3400-\u9fff]/g, ' ').match(/[A-Za-z0-9]+/g) || []).length
  return Math.max(1, Math.round(cjk / 350 + latin / 200))
}

const parsedDocs = Object.entries(modules).map(([filePath, raw]) => {
  const { data, body } = parseFrontmatter(raw)
  const pathSegments = filePath.split('/').filter(Boolean)
  const fileSection = pathSegments[1] || 'guide'
  const fileSlug = (pathSegments.at(-1) || 'index').replace(/\.md$/i, '')
  const section = data.section || fileSection
  const path = normalizePath(data.path || `/${section}/${fileSlug}`)
  const plainText = markdownToPlainText(body)
  const tags = String(data.tags || '')
    .split(/[,，]/)
    .map((item) => item.trim())
    .filter(Boolean)

  return {
    path,
    section,
    sectionTitle: sectionTitle(section),
    slug: path.split('/').filter(Boolean).at(-1) || fileSlug,
    title: data.title || fileSlug,
    description: data.description || '',
    updated: data.updated || '',
    order: Number(data.order || 999),
    status: data.status || '',
    tags,
    source: body,
    plainText,
    minutes: readingMinutes(plainText),
  }
})

// 同一路径只保留一个条目；后加载的文件会覆盖先前的条目。
const byPath = new Map()
for (const doc of parsedDocs) byPath.set(doc.path, doc)

const sectionOrder = new Map(SECTIONS.map((item, index) => [item.id, index]))

export const allDocs = [...byPath.values()].sort((a, b) => {
  const sa = sectionOrder.get(a.section) ?? 99
  const sb = sectionOrder.get(b.section) ?? 99
  if (sa !== sb) return sa - sb
  if (a.order !== b.order) return a.order - b.order
  return a.title.localeCompare(b.title, 'zh-CN')
})

export const docsBySection = SECTIONS.map((section) => ({
  ...section,
  docs: allDocs.filter((doc) => doc.section === section.id),
})).filter((section) => section.docs.length > 0)

export function getDoc(path) {
  return byPath.get(normalizePath(path)) || null
}

export function getAdjacentDoc(path) {
  const index = allDocs.findIndex((doc) => doc.path === normalizePath(path))
  if (index === -1) return { prev: null, next: null }
  return {
    prev: index > 0 ? allDocs[index - 1] : null,
    next: index < allDocs.length - 1 ? allDocs[index + 1] : null,
  }
}

export function getSectionDocs(sectionId) {
  return allDocs.filter((doc) => doc.section === sectionId)
}

function makeSnippet(text, terms) {
  const lower = text.toLowerCase()
  let index = -1
  for (const term of terms) {
    const found = lower.indexOf(term)
    if (found !== -1 && (index === -1 || found < index)) index = found
  }
  if (index === -1) return `${text.slice(0, 96)}${text.length > 96 ? '…' : ''}`
  const start = Math.max(0, index - 42)
  const end = Math.min(text.length, index + 96)
  return `${start > 0 ? '…' : ''}${text.slice(start, end)}${end < text.length ? '…' : ''}`
}

export function searchDocs(query) {
  const q = String(query || '').trim().toLowerCase()
  if (!q) return []
  const terms = q.split(/\s+/).filter(Boolean)

  return allDocs
    .map((doc) => {
      const title = doc.title.toLowerCase()
      const description = doc.description.toLowerCase()
      const section = doc.sectionTitle.toLowerCase()
      const body = doc.plainText.toLowerCase()
      const haystack = `${title} ${description} ${section} ${doc.tags.join(' ').toLowerCase()} ${body}`

      if (!terms.every((term) => haystack.includes(term))) return null

      let score = 0
      if (title.includes(q)) score += 80
      if (description.includes(q)) score += 30
      for (const term of terms) {
        if (title.includes(term)) score += 22
        if (doc.tags.some((tag) => tag.toLowerCase().includes(term))) score += 12
        if (description.includes(term)) score += 8
        if (body.includes(term)) score += 2
      }
      return { doc, score, snippet: makeSnippet(doc.plainText, terms) }
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score || a.doc.order - b.doc.order)
    .slice(0, 24)
}
