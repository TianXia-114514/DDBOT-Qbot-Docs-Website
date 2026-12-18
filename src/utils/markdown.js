import { marked } from 'marked'
import { assetUrl } from './assets.js'
import { iconSvg } from './icons.js'

// GitHub 风格 Markdown 告警（> [!NOTE] / [!WARNING] 等）。
const ALERTS = {
  NOTE: { label: '提示', tone: 'note', icon: 'note' },
  TIP: { label: '小技巧', tone: 'tip', icon: 'tip' },
  IMPORTANT: { label: '重要', tone: 'important', icon: 'important' },
  WARNING: { label: '注意', tone: 'warning', icon: 'warning' },
  CAUTION: { label: '警告', tone: 'caution', icon: 'caution' },
}

const ALERT_RE = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\]\s*/i
const UNSAFE_TAGS =
  'script,style,iframe,object,embed,form,input,button,textarea,select,option,meta,link,base'
const UNSAFE_ATTRS = new Set(['style', 'srcdoc', 'formaction', 'xlink:href'])

/** 读取文件头部的简单 key: value frontmatter。 */
export function parseFrontmatter(raw) {
  const text = String(raw ?? '').replace(/\r\n/g, '\n')
  const match = text.match(/^---\n([\s\S]*?)\n---\n?/)
  if (!match) return { data: {}, body: text }

  const data = {}
  for (const line of match[1].split('\n')) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const index = trimmed.indexOf(':')
    if (index === -1) continue
    const key = trimmed.slice(0, index).trim()
    let value = trimmed.slice(index + 1).trim()
    const quoted =
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    if (quoted) value = value.slice(1, -1)
    data[key] = value
  }
  return { data, body: text.slice(match[0].length) }
}

export function stripFrontmatter(raw) {
  return parseFrontmatter(raw).body
}

/** 去除 Markdown 语法，用来做站内搜索索引和阅读时长估计。 */
export function markdownToPlainText(raw) {
  return stripFrontmatter(raw)
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/```[^\n]*\n([\s\S]*?)```/g, ' $1 ')
    .replace(/~~~[^\n]*\n([\s\S]*?)~~~/g, ' $1 ')
    .replace(/`([^`]+)`/g, ' $1 ')
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, ' $1 ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, ' $1 ')
    .replace(/^>\s?\[![A-Z]+\]\s*$/gm, ' ')
    .replace(/^>\s?/gm, ' ')
    .replace(/^#{1,6}\s+/gm, ' ')
    .replace(/^\s*[-*+]\s+/gm, ' ')
    .replace(/^\s*\d+[.)]\s+/gm, ' ')
    .replace(/[*_~]{1,3}/g, ' ')
    .replace(/\|/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function slugify(text) {
  const value = String(text)
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
  return value || 'section'
}

function sanitize(root) {
  root.querySelectorAll(UNSAFE_TAGS).forEach((el) => el.remove())
  for (const el of root.querySelectorAll('*')) {
    for (const attr of [...el.attributes]) {
      const name = attr.name.toLowerCase()
      const value = attr.value.trim()
      if (name.startsWith('on') || UNSAFE_ATTRS.has(name)) {
        el.removeAttribute(attr.name)
      } else if (
        ['href', 'src', 'srcset'].includes(name) &&
        /^\s*(?:javascript|vbscript|data:text\/html)/i.test(value)
      ) {
        el.removeAttribute(attr.name)
      }
    }
  }
}

function enhanceAlerts(root) {
  for (const quote of [...root.querySelectorAll('blockquote')]) {
    const first = quote.querySelector(':scope > p')
    if (!first) continue
    const match = first.textContent.match(ALERT_RE)
    if (!match) continue

    const type = match[1].toUpperCase()
    const config = ALERTS[type]
    const firstChild = first.firstChild
    if (firstChild && firstChild.nodeType === Node.TEXT_NODE) {
      firstChild.textContent = firstChild.textContent.replace(ALERT_RE, '')
      if (!firstChild.textContent) firstChild.remove()
    }
    if (!first.textContent.trim() && first.children.length === 0) first.remove()

    const callout = document.createElement('div')
    callout.className = `callout callout-${config.tone}`
    callout.setAttribute('role', 'note')

    const head = document.createElement('div')
    head.className = 'callout-head'
    head.innerHTML = `${iconSvg(config.icon)}<span class="callout-label">${config.label}</span>`

    const body = document.createElement('div')
    body.className = 'callout-body'
    while (quote.firstChild) body.appendChild(quote.firstChild)

    callout.append(head, body)
    quote.replaceWith(callout)
  }
}

function enhanceHeadings(root) {
  const toc = []
  const used = new Map()
  for (const heading of root.querySelectorAll('h1, h2, h3, h4')) {
    const label = heading.textContent.replace(/\s+/g, ' ').trim()
    if (!label) continue
    const base = slugify(label)
    const count = used.get(base) || 0
    used.set(base, count + 1)
    const id = count ? `${base}-${count + 1}` : base
    heading.id = id
    const level = Number(heading.tagName.slice(1))
    if (level === 2 || level === 3) toc.push({ level, id, title: label })
  }
  return toc
}

function enhanceCodeBlocks(root) {
  for (const pre of [...root.querySelectorAll('pre')]) {
    const code = pre.querySelector('code')
    const language =
      code?.className.match(/\blanguage-([\w+#.-]+)/)?.[1] || 'text'

    const wrapper = document.createElement('div')
    wrapper.className = 'code-block'

    const head = document.createElement('div')
    head.className = 'code-head'

    const label = document.createElement('span')
    label.className = 'code-lang'
    label.textContent = language === 'text' ? '纯文本' : language

    const button = document.createElement('button')
    button.type = 'button'
    button.className = 'code-copy'
    button.setAttribute('aria-label', '复制代码')
    button.textContent = '复制'

    head.append(label, button)
    pre.replaceWith(wrapper)
    wrapper.append(head, pre)
  }
}

function enhanceLinksAndImages(root) {
  for (const anchor of root.querySelectorAll('a')) {
    const href = anchor.getAttribute('href') || ''
    if (!href) continue
    if (href.startsWith('/') && !href.startsWith('//')) {
      anchor.setAttribute('href', `#${href}`)
    } else if (/^(?:https?:)?\/\//i.test(href)) {
      anchor.setAttribute('target', '_blank')
      anchor.setAttribute('rel', 'noopener noreferrer')
    }
  }

  for (const image of root.querySelectorAll('img')) {
    const src = image.getAttribute('src') || ''
    if (src) image.setAttribute('src', assetUrl(src))
    image.setAttribute('loading', 'lazy')
    image.setAttribute('decoding', 'async')
  }
}

/**
 * Markdown -> 安全 HTML + 标题大纲。
 * 在浏览器中调用（依赖 DOM 做告警、标题 id、代码块和链接增强）。
 */
export function renderMarkdown(raw) {
  const html = marked.parse(String(raw ?? ''), { gfm: true, breaks: false })
  const template = document.createElement('template')
  template.innerHTML = html
  const root = template.content

  sanitize(root)
  enhanceAlerts(root)
  const toc = enhanceHeadings(root)
  enhanceCodeBlocks(root)
  enhanceLinksAndImages(root)

  return { html: template.innerHTML, toc }
}
