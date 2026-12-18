<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { SECTIONS, getAdjacentDoc, getDoc } from '../data/docs.js'
import { renderMarkdown } from '../utils/markdown.js'
import { copyText } from '../utils/clipboard.js'
import DocsSidebar from '../components/DocsSidebar.vue'
import Icon from '../components/Icon.vue'

const route = useRoute()
const sidebarOpen = ref(false)
const contentEl = ref(null)
const activeTocId = ref('')

let observer = null
const copyTimers = new Set()

const doc = computed(() => getDoc(route.path))
const rendered = computed(() =>
  doc.value ? renderMarkdown(doc.value.source) : { html: '', toc: [] },
)
const adjacent = computed(() =>
  doc.value ? getAdjacentDoc(doc.value.path) : { prev: null, next: null },
)
const sectionMeta = computed(() => SECTIONS.find((item) => item.id === doc.value?.section))

function setupObserver() {
  observer?.disconnect()
  observer = null
  const root = contentEl.value
  if (!root) return
  const headings = Array.from(root.querySelectorAll('h2, h3'))
  if (!headings.length) return

  activeTocId.value = headings[0].id
  observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
      if (visible.length) activeTocId.value = visible[0].target.id
    },
    { rootMargin: '-104px 0px -65% 0px', threshold: 0 },
  )
  headings.forEach((heading) => observer.observe(heading))
}

function scrollToToc(id) {
  const target = document.getElementById(id)
  if (!target) return
  activeTocId.value = id
  target.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

function scrollDocTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

async function onContentClick(event) {
  const button = event.target.closest?.('button.code-copy')
  if (!button || !contentEl.value?.contains(button)) return
  const code = button.closest('.code-block')?.querySelector('pre code')
  if (!code) return

  const success = await copyText(code.innerText)
  if (!success) return
  button.textContent = '已复制'
  button.classList.add('copied')
  const timer = window.setTimeout(() => {
    button.textContent = '复制'
    button.classList.remove('copied')
    copyTimers.delete(timer)
  }, 1600)
  copyTimers.add(timer)
}

watch(
  () => route.path,
  () => {
    sidebarOpen.value = false
  },
)

watch(
  doc,
  (value) => {
    document.title = value
      ? `${value.title} · DDBOT 文档站`
      : '文档未找到 · DDBOT 文档站'
    nextTick(setupObserver)
  },
  { immediate: true },
)

watch(
  () => rendered.value.html,
  () => {
    nextTick(setupObserver)
  },
)

onMounted(() => {
  nextTick(setupObserver)
})

onBeforeUnmount(() => {
  observer?.disconnect()
  copyTimers.forEach((timer) => window.clearTimeout(timer))
  copyTimers.clear()
})
</script>

<template>
  <div v-if="doc" class="doc-page">
    <div class="docs-mobile-bar">
      <button type="button" class="docs-mobile-toggle" @click="sidebarOpen = true">
        <Icon name="menu" :size="18" />
        文档目录
      </button>
      <span class="docs-mobile-current">{{ doc.sectionTitle }}</span>
    </div>

    <div class="docs-layout">
      <DocsSidebar :open="sidebarOpen" @close="sidebarOpen = false" />

      <div class="doc-main">
        <nav class="breadcrumbs" aria-label="面包屑导航">
          <RouterLink to="/">首页</RouterLink>
          <Icon name="chevron" :size="13" />
          <span>{{ doc.sectionTitle }}</span>
          <Icon name="chevron" :size="13" />
          <span class="current">{{ doc.title }}</span>
        </nav>

        <article class="doc-card">
          <header class="doc-header">
            <div class="doc-meta-row">
              <span class="doc-section-pill">
                <Icon :name="sectionMeta?.icon || 'book'" :size="14" />
                {{ doc.sectionTitle }}
              </span>
              <span class="doc-meta">
                <Icon name="clock" :size="14" />
                约 {{ doc.minutes }} 分钟
              </span>
              <span v-if="doc.updated" class="doc-meta">
                <Icon name="note" :size="14" />
                更新于 {{ doc.updated }}
              </span>
            </div>
            <h1>{{ doc.title }}</h1>
            <p v-if="doc.description" class="doc-lead">{{ doc.description }}</p>
            <div v-if="doc.tags.length" class="doc-tags">
              <span v-for="tag in doc.tags" :key="tag">#{{ tag }}</span>
            </div>
          </header>

          <div
            ref="contentEl"
            class="markdown-body doc-content"
            @click="onContentClick"
            v-html="rendered.html"
          />
        </article>

        <nav v-if="adjacent.prev || adjacent.next" class="doc-pager" aria-label="文档翻页">
          <RouterLink
            v-if="adjacent.prev"
            :to="adjacent.prev.path"
            class="pager-link pager-prev"
          >
            <span class="pager-label"><Icon name="chevron" :size="14" /> 上一篇</span>
            <span class="pager-title">{{ adjacent.prev.title }}</span>
          </RouterLink>
          <span v-else class="pager-spacer" />

          <RouterLink
            v-if="adjacent.next"
            :to="adjacent.next.path"
            class="pager-link pager-next"
          >
            <span class="pager-label">下一篇 <Icon name="chevron" :size="14" /></span>
            <span class="pager-title">{{ adjacent.next.title }}</span>
          </RouterLink>
        </nav>
      </div>

      <aside class="doc-toc" aria-label="本页目录">
        <p class="toc-title">本页目录</p>
        <nav v-if="rendered.toc.length" class="toc-nav">
          <button
            v-for="item in rendered.toc"
            :key="item.id"
            type="button"
            class="toc-link"
            :class="{ active: activeTocId === item.id, 'toc-sub': item.level === 3 }"
            @click="scrollToToc(item.id)"
          >
            {{ item.title }}
          </button>
        </nav>
        <p v-else class="toc-empty">本页没有小节</p>
        <a class="toc-top" href="#" @click.prevent="scrollDocTop">
          <Icon name="arrow-up" :size="14" />
          回到顶部
        </a>
      </aside>
    </div>
  </div>

  <div v-else class="not-found-card">
    <span class="not-found-icon"><Icon name="search" :size="28" /></span>
    <p class="not-found-code">404</p>
    <h1>没有找到这篇文档</h1>
    <p>链接可能已经更新，或者文档尚未发布。你可以回到首页，或从使用指南重新开始。</p>
    <div class="not-found-actions">
      <RouterLink class="btn btn-primary" to="/">
        <Icon name="home" :size="16" />
        返回首页
      </RouterLink>
      <RouterLink class="btn btn-soft" to="/guide/quick-start">
        <Icon name="book" :size="16" />
        使用指南
      </RouterLink>
    </div>
  </div>
</template>
