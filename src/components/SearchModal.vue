<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { RouterLink, useRouter } from 'vue-router'
import { searchDocs } from '../data/docs.js'
import Icon from './Icon.vue'

const props = defineProps({
  open: { type: Boolean, default: false },
})
const emit = defineEmits(['close'])
const router = useRouter()

const query = ref('')
const activeIndex = ref(0)
const inputEl = ref(null)
const resultEls = ref([])
const results = computed(() => searchDocs(query.value))

const hotQueries = ['B 站订阅', '主动消息', '@全体', '平台接入', '管理员权限', '隐私协议']
const sectionIcons = {
  guide: 'book',
  platforms: 'broadcast',
  settings: 'sliders',
  legal: 'shield',
}

function setResultEl(element, index) {
  if (element) resultEls.value[index] = element
}

function setScrollLock(locked) {
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

function focusInput() {
  nextTick(() => {
    inputEl.value?.focus()
    inputEl.value?.select()
  })
}

function openSession() {
  query.value = ''
  activeIndex.value = 0
  resultEls.value = []
  setScrollLock(true)
  focusInput()
}

function close() {
  emit('close')
}

function go(path) {
  close()
  router.push(path)
}

function searchFor(value) {
  query.value = value
  focusInput()
}

function scrollActiveIntoView() {
  nextTick(() => {
    resultEls.value[activeIndex.value]?.scrollIntoView({ block: 'nearest' })
  })
}

function onKeydown(event) {
  if (!props.open) return

  if (event.key === 'Escape') {
    event.preventDefault()
    close()
    return
  }

  if (!results.value.length) return

  if (event.key === 'ArrowDown') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value + 1) % results.value.length
    scrollActiveIntoView()
    return
  }

  if (event.key === 'ArrowUp') {
    event.preventDefault()
    activeIndex.value = (activeIndex.value - 1 + results.value.length) % results.value.length
    scrollActiveIntoView()
    return
  }

  if (event.key === 'Enter' && event.target === inputEl.value && !event.isComposing) {
    event.preventDefault()
    const result = results.value[activeIndex.value]
    if (result) go(result.doc.path)
  }
}

watch(
  () => props.open,
  (value) => {
    if (value) openSession()
    else setScrollLock(false)
  },
)

watch(query, () => {
  activeIndex.value = 0
  resultEls.value = []
})

onMounted(() => window.addEventListener('keydown', onKeydown))

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  setScrollLock(false)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="search-modal">
      <div
        v-if="open"
        class="modal-layer search-layer"
        role="dialog"
        aria-modal="true"
        aria-label="搜索文档"
        @mousedown.self="close"
      >
        <div class="search-card">
          <div class="search-bar">
            <Icon name="search" :size="20" />
            <input
              ref="inputEl"
              v-model="query"
              class="search-input"
              type="search"
              placeholder="搜索文档、平台或命令…"
              aria-label="搜索文档内容"
              autocomplete="off"
              spellcheck="false"
            />
            <kbd class="search-esc">Esc</kbd>
            <button type="button" class="search-close" aria-label="关闭搜索" @click="close">
              <Icon name="close" :size="18" />
            </button>
          </div>

          <div class="search-content">
            <template v-if="!query.trim()">
              <p class="search-hint-title">试试这些关键词</p>
              <div class="search-chips">
                <button
                  v-for="item in hotQueries"
                  :key="item"
                  type="button"
                  class="search-chip"
                  @click="searchFor(item)"
                >
                  {{ item }}
                </button>
              </div>
              <p class="search-hint">支持搜索文档标题、描述、正文和标签，也可以按 Ctrl / ⌘ + K 随时打开。</p>
            </template>

            <template v-else-if="results.length">
              <p class="search-summary">找到 {{ results.length }} 篇相关文档</p>
              <div class="search-results">
                <RouterLink
                  v-for="(result, index) in results"
                  :key="result.doc.path"
                  :ref="(element) => setResultEl(element, index)"
                  :to="result.doc.path"
                  class="search-result"
                  :class="{ active: index === activeIndex }"
                  @mouseenter="activeIndex = index"
                  @click="close"
                >
                  <span class="search-result-icon">
                    <Icon :name="sectionIcons[result.doc.section] || 'book'" :size="18" />
                  </span>
                  <span class="search-result-main">
                    <span class="search-result-title">{{ result.doc.title }}</span>
                    <span class="search-result-snippet">{{ result.snippet }}</span>
                    <span class="search-result-meta">
                      {{ result.doc.sectionTitle }}<span class="dot">·</span>{{ result.doc.minutes }} 分钟阅读
                    </span>
                  </span>
                  <Icon name="chevron" :size="17" class="search-result-arrow" />
                </RouterLink>
              </div>
            </template>

            <template v-else>
              <div class="search-empty">
                <span class="search-empty-icon"><Icon name="search" :size="24" /></span>
                <p class="search-empty-title">没有找到相关文档</p>
                <p class="search-hint">换一个更短的关键词试试，或直接查看下面的文档目录。</p>
                <div class="search-chips">
                  <button
                    v-for="item in hotQueries.slice(0, 4)"
                    :key="item"
                    type="button"
                    class="search-chip"
                    @click="searchFor(item)"
                  >
                    {{ item }}
                  </button>
                </div>
              </div>
            </template>
          </div>

          <div class="search-foot">
            <span><kbd>↑</kbd><kbd>↓</kbd> 选择</span>
            <span><kbd>Enter</kbd> 打开</span>
            <span><kbd>Esc</kbd> 关闭</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
