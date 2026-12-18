<script setup>
// 站点公告弹窗，沿用参考站的交互约定：
//   · 「我知道了」只关闭本次会话，下次重新打开页面仍会提示
//   · 「不再弹出」记录当前公告的内容指纹；公告内容变化后会再次提示
import { computed, nextTick, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { notice } from '../data/notice.js'
import { renderMarkdown } from '../utils/markdown.js'
import Icon from './Icon.vue'

const MUTE_KEY = 'ddbot-docs-notice-mute'
const open = ref(false)
const dismissed = ref(false)
const bodyEl = ref(null)
const html = computed(() => renderMarkdown(notice.content).html)

function fingerprint(text) {
  const value = String(text)
  let hash = 5381
  for (let i = 0; i < value.length; i += 1) {
    hash = ((hash << 5) + hash + value.charCodeAt(i)) >>> 0
  }
  return `n${hash.toString(36)}-${value.length}`
}

function mutedValue() {
  try {
    return localStorage.getItem(MUTE_KEY) || ''
  } catch {
    return ''
  }
}

function setScrollLock(locked) {
  const root = document.documentElement
  if (locked) {
    const gap = window.innerWidth - root.clientWidth
    root.style.overflow = 'hidden'
    if (gap > 0) root.style.paddingRight = `${gap}px`
  } else {
    root.style.overflow = ''
    root.style.paddingRight = ''
  }
}

function swallowScroll(event) {
  if (bodyEl.value && bodyEl.value.contains(event.target)) return
  event.preventDefault()
}

function maybeOpen() {
  if (!notice.content || dismissed.value) return
  if (mutedValue() === fingerprint(notice.content)) return
  open.value = true
  setScrollLock(true)
  nextTick(() => {
    if (bodyEl.value) bodyEl.value.scrollTop = 0
  })
}

watch(() => notice.content, maybeOpen, { immediate: true })

function close() {
  if (!open.value) return
  open.value = false
  dismissed.value = true
  setScrollLock(false)
}

function muteForever() {
  try {
    localStorage.setItem(MUTE_KEY, fingerprint(notice.content))
  } catch {
    // 隐私模式下无法写入时，退化成仅本次关闭。
  }
  close()
}

function onKeydown(event) {
  if (event.key === 'Escape' && open.value) close()
}

function onBodyClick(event) {
  const anchor = event.target.closest?.('a')
  if (!anchor) return
  const href = anchor.getAttribute('href') || ''
  if (href.startsWith('#/')) close()
}

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown)
  document.documentElement.style.overflow = ''
  document.documentElement.style.paddingRight = ''
})
</script>

<template>
  <Teleport to="body">
    <Transition name="notice">
      <div
        v-if="open"
        class="notice-layer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="notice-title"
        @wheel="swallowScroll"
        @touchmove="swallowScroll"
      >
        <div class="notice-scrim" @click="close" />
        <div class="notice-card">
          <header class="notice-head">
            <span class="notice-icon"><Icon name="message" :size="19" /></span>
            <h2 id="notice-title" class="notice-title">{{ notice.title }}</h2>
            <button type="button" class="notice-x" aria-label="关闭公告" @click="close">
              <Icon name="close" :size="18" />
            </button>
          </header>

          <div ref="bodyEl" class="notice-body markdown-body" @click="onBodyClick" v-html="html" />

          <footer class="notice-foot">
            <button type="button" class="notice-ok" @click="close">我知道了</button>
            <button type="button" class="notice-mute" @click="muteForever">不再弹出</button>
          </footer>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
