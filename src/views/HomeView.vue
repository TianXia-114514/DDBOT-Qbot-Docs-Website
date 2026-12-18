<script setup>
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink } from 'vue-router'
import { allDocs } from '../data/docs.js'
import { bots } from '../data/bots.js'
import { site } from '../data/site.js'
import { assetUrl } from '../utils/assets.js'
import BotSlots from '../components/BotSlots.vue'
import Icon from '../components/Icon.vue'

const platformDocs = computed(() => allDocs.filter((doc) => doc.section === 'platforms'))
const HERO_MIN_SLIDES = 3

const heroSlides = computed(() => {
  const placeholderCount = Math.max(0, HERO_MIN_SLIDES - bots.length)
  const placeholdersBefore = Math.ceil(placeholderCount / 2)
  const placeholders = Array.from({ length: placeholderCount }, (_, index) => ({
    key: `hero-slot-${index}`,
    type: 'placeholder',
  }))
  return [
    ...placeholders.slice(0, placeholdersBefore),
    ...bots.map((bot) => ({ key: `hero-bot-${bot.id}`, type: 'bot', bot })),
    ...placeholders.slice(placeholdersBefore),
  ]
})

const heroStartIndex = computed(() => {
  const index = heroSlides.value.findIndex((slide) => slide.type === 'bot')
  return index >= 0 ? index : 0
})

const guideLinks = [
  {
    title: '快速开始',
    description: '用最短的步骤完成添加机器人、开启主动消息和第一次推送。',
    to: '/guide/quick-start',
    icon: 'book',
    tone: 'blue',
  },
  {
    title: '添加机器人',
    description: '使用手机 QQ 扫码，把机器人添加到群聊，并确认邀请结果。',
    to: '/guide/add-bot',
    icon: 'qr',
    tone: 'cyan',
  },
  {
    title: '主动消息与权限',
    description: '了解正常推送的前提，以及 @全体成员 为什么需要管理员权限。',
    to: '/guide/active-messages',
    icon: 'message',
    tone: 'violet',
  },
  {
    title: '常见问题',
    description: '收不到推送、无法 @全体、平台支持情况等问题集中解答。',
    to: '/guide/faq',
    icon: 'info',
    tone: 'green',
  },
]

const essentials = [
  {
    title: '开启主动消息',
    description:
      '正常推送依赖机器人侧的主动消息能力。未开启或可用额度不足时，开播、动态等提醒可能无法送达。',
    to: '/guide/active-messages',
    icon: 'message',
    tone: 'blue',
    label: '推送前提',
  },
  {
    title: '群主授予管理员',
    description:
      '只有群主将机器人设为群管理员后，@全体成员 才会生效；同一主播每 2 小时内只提醒一次。',
    to: '/settings/mentions',
    icon: 'users',
    tone: 'violet',
    label: '@全体成员',
  },
  {
    title: 'B 站推送 UID',
    description:
      '服务使用 UID 3747583379901085 的账号获取公开推送信息。拉黑该账号后，将无法正常推送。',
    to: '/platforms/bilibili',
    icon: 'broadcast',
    tone: 'cyan',
    label: 'B 站说明',
  },
]

function platformIcon(slug) {
  const icons = {
    bilibili: 'broadcast',
    weibo: 'message',
    douyin: 'sparkles',
    youtube: 'broadcast',
    xiaohongshu: 'book',
    'other-platforms': 'plus',
  }
  return icons[slug] || 'broadcast'
}

function isPlatformOpen(doc) {
  return doc.status === '已开放'
}

function platformStatus(doc) {
  return doc.status || '维护人员正在加紧接入'
}

function scrollToBots() {
  document.getElementById('bots')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

const carouselEl = ref(null)
const isDragging = ref(false)

let dragState = null
let suppressClick = false
let suppressClickTimer = 0
let coverflowFrame = 0

function getCarouselCards() {
  return carouselEl.value ? Array.from(carouselEl.value.querySelectorAll('.hero-bot-card')) : []
}

function centerOffset(card) {
  const el = carouselEl.value
  if (!el) return 0
  return card.offsetLeft + card.offsetWidth / 2 - (el.scrollLeft + el.clientWidth / 2)
}

function nearestCardIndex() {
  const cards = getCarouselCards()
  let nearestIndex = 0
  let nearestDistance = Number.POSITIVE_INFINITY
  cards.forEach((card, index) => {
    const distance = Math.abs(centerOffset(card))
    if (distance < nearestDistance) {
      nearestDistance = distance
      nearestIndex = index
    }
  })
  return nearestIndex
}

function centerCard(index, behavior = 'smooth') {
  const el = carouselEl.value
  const cards = getCarouselCards()
  if (!el || !cards.length) return
  const card = cards[Math.min(Math.max(index, 0), cards.length - 1)]
  el.scrollTo({
    left: card.offsetLeft - (el.clientWidth - card.offsetWidth) / 2,
    behavior,
  })
}

function updateCoverflow() {
  const el = carouselEl.value
  if (!el) return
  const center = el.scrollLeft + el.clientWidth / 2
  getCarouselCards().forEach((card) => {
    const delta = (card.offsetLeft + card.offsetWidth / 2 - center) / card.offsetWidth
    const offset = Math.max(-2, Math.min(2, delta))
    const depth = Math.min(2, Math.abs(offset))
    const angle = Math.max(-42, Math.min(42, offset * 30))
    const scale = 1 - depth * 0.055
    card.style.transform = `translateZ(${(-depth * 46).toFixed(1)}px) rotateY(${angle.toFixed(2)}deg) scale(${scale.toFixed(3)})`
    card.style.zIndex = String(20 - Math.round(depth * 4))
  })
}

function scheduleCoverflowUpdate() {
  if (coverflowFrame) return
  coverflowFrame = window.requestAnimationFrame(() => {
    coverflowFrame = 0
    updateCoverflow()
  })
}

function scrollCarousel(direction) {
  centerCard(nearestCardIndex() + direction)
}

function stopPointerTracking() {
  window.removeEventListener('pointermove', onPointerMove)
  window.removeEventListener('pointerup', onPointerEnd)
  window.removeEventListener('pointercancel', onPointerEnd)
}

function onPointerDown(event) {
  if (event.pointerType !== 'mouse' || event.button !== 0 || !carouselEl.value || dragState) return
  window.clearTimeout(suppressClickTimer)
  suppressClickTimer = 0
  suppressClick = false
  dragState = {
    pointerId: event.pointerId,
    startX: event.clientX,
    startScroll: carouselEl.value.scrollLeft,
    moved: false,
  }
  window.addEventListener('pointermove', onPointerMove, { passive: false })
  window.addEventListener('pointerup', onPointerEnd)
  window.addEventListener('pointercancel', onPointerEnd)
}

function onPointerMove(event) {
  if (!dragState || event.pointerId !== dragState.pointerId) return
  const delta = event.clientX - dragState.startX
  if (!dragState.moved && Math.abs(delta) < 5) return
  if (!dragState.moved) {
    dragState.moved = true
    isDragging.value = true
  }
  event.preventDefault()
  if (carouselEl.value) carouselEl.value.scrollLeft = dragState.startScroll - delta
  scheduleCoverflowUpdate()
}

function onPointerEnd(event) {
  if (!dragState || event.pointerId !== dragState.pointerId) return
  const moved = dragState.moved
  dragState = null
  isDragging.value = false
  stopPointerTracking()
  if (!moved) return
  suppressClick = true
  window.clearTimeout(suppressClickTimer)
  suppressClickTimer = window.setTimeout(() => {
    suppressClick = false
    suppressClickTimer = 0
  }, 250)
  centerCard(nearestCardIndex())
}

function onWindowClickCapture(event) {
  if (!suppressClick) return
  event.preventDefault()
  event.stopPropagation()
  suppressClick = false
  window.clearTimeout(suppressClickTimer)
  suppressClickTimer = 0
}

onMounted(async () => {
  document.title = 'DDBOT 文档站 · QQ 官方机器人使用文档'
  await nextTick()
  centerCard(heroStartIndex.value, 'auto')
  updateCoverflow()
  window.addEventListener('resize', scheduleCoverflowUpdate)
  window.addEventListener('click', onWindowClickCapture, true)
})

onBeforeUnmount(() => {
  stopPointerTracking()
  window.removeEventListener('resize', scheduleCoverflowUpdate)
  window.removeEventListener('click', onWindowClickCapture, true)
  window.clearTimeout(suppressClickTimer)
  if (coverflowFrame) window.cancelAnimationFrame(coverflowFrame)
})
</script>

<template>
  <div class="home-page">
    <section class="hero-card">
      <div class="hero-copy">
        <span class="eyebrow">
          <span class="eyebrow-dot" />
          公开使用 · 免费提供
        </span>
        <h1>
          DDBOT QQ 机器人
          <span class="gradient-text">使用文档</span>
        </h1>
        <p class="hero-lead">
          从添加机器人、开启主动消息，到订阅 B 站主播的直播与动态提醒，
          这里整理了群管理员日常使用需要的内容。当前仅开放 B 站订阅，其他平台由维护人员正在加紧接入。
        </p>

        <div class="hero-actions">
          <button type="button" class="btn btn-primary btn-large" @click="scrollToBots">
            <Icon name="qr" :size="18" />
            扫码添加机器人
          </button>
          <RouterLink class="btn btn-soft btn-large" to="/guide/quick-start">
            <Icon name="book" :size="18" />
            快速开始
          </RouterLink>
          <a
            class="hero-link"
            :href="site.projectUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            开源项目
            <Icon name="external" :size="14" />
          </a>
        </div>

        <ul class="hero-points">
          <li><Icon name="check" :size="15" />QQ 官方机器人</li>
          <li><Icon name="check" :size="15" />订阅推送</li>
          <li><Icon name="check" :size="15" />免费公益提供</li>
        </ul>
      </div>

      <aside class="hero-side" aria-label="公开机器人展示">
        <div
          ref="carouselEl"
          class="hero-carousel"
          :class="{ 'is-dragging': isDragging }"
          role="region"
          aria-label="公开机器人展示，可左右拖动或使用方向键查看"
          tabindex="0"
          @scroll.passive="scheduleCoverflowUpdate"
          @pointerdown="onPointerDown"
          @dragstart.prevent
          @keydown.left.prevent="scrollCarousel(-1)"
          @keydown.right.prevent="scrollCarousel(1)"
        >
          <article
            v-for="slide in heroSlides"
            :key="slide.key"
            class="hero-bot-card"
            :class="{ 'hero-bot-placeholder': slide.type === 'placeholder' }"
          >
            <template v-if="slide.type === 'bot'">
              <div class="hero-bot-top">
                <img
                  class="hero-bot-avatar"
                  :src="assetUrl(slide.bot.avatar)"
                  :alt="`${slide.bot.name}头像`"
                  width="58"
                  height="58"
                  draggable="false"
                />
                <div class="hero-bot-text">
                  <span class="hero-bot-label">当前开放机器人</span>
                  <h2><span class="hero-bot-field-label">昵称：</span>{{ slide.bot.name }}</h2>
                  <p>QQ 号：{{ slide.bot.qq }}</p>
                </div>
                <span class="hero-badge">已开放</span>
              </div>

              <div class="hero-qr-frame">
                <img
                  :src="assetUrl(slide.bot.qr)"
                  :alt="`扫码添加${slide.bot.name}到群聊`"
                  width="184"
                  height="184"
                  draggable="false"
                />
              </div>
              <p class="hero-bot-tip">手机 QQ 扫码，添加到群聊</p>

              <div class="hero-bot-meta">
                <span>AppID：{{ slide.bot.appid }}</span>
                <RouterLink to="/guide/add-bot">
                  添加说明
                  <Icon name="arrow-right" :size="14" />
                </RouterLink>
              </div>
            </template>

            <template v-else>
              <span class="placeholder-icon"><Icon name="plus" :size="24" /></span>
              <span class="hero-bot-label">预留席位</span>
              <h2>等待新机器人</h2>
              <p>后续新增的公开机器人会展示在这里。</p>
            </template>
          </article>
        </div>

      </aside>
    </section>

    <section class="content-section" aria-labelledby="start-title">
      <div class="section-heading">
        <div class="section-heading-main">
          <span class="section-icon"><Icon name="book" :size="19" /></span>
          <div>
            <p class="section-eyebrow">新手指南</p>
            <h2 id="start-title">从这里开始</h2>
          </div>
        </div>
        <RouterLink class="section-link" to="/guide/quick-start">
          查看使用指南
          <Icon name="arrow-right" :size="15" />
        </RouterLink>
      </div>

      <div class="entry-grid">
        <RouterLink
          v-for="item in guideLinks"
          :key="item.to"
          :to="item.to"
          class="entry-card"
          :class="`tone-${item.tone}`"
        >
          <div class="entry-card-top">
            <span class="entry-icon"><Icon :name="item.icon" :size="21" /></span>
            <Icon name="arrow-right" :size="17" class="entry-arrow" />
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
        </RouterLink>
      </div>
    </section>

    <section
      class="content-section essential-section"
      aria-labelledby="essential-title"
    >
      <div class="section-heading">
        <div class="section-heading-main">
          <span class="section-icon section-icon-warm"><Icon name="warning" :size="19" /></span>
          <div>
            <p class="section-eyebrow">使用前请确认</p>
            <h2 id="essential-title">这些设置会影响推送是否正常</h2>
          </div>
        </div>
      </div>

      <div class="essential-grid">
        <RouterLink
          v-for="item in essentials"
          :key="item.title"
          :to="item.to"
          class="essential-card"
          :class="`tone-${item.tone}`"
        >
          <div class="essential-head">
            <span class="essential-icon"><Icon :name="item.icon" :size="18" /></span>
            <span class="essential-label">{{ item.label }}</span>
          </div>
          <h3>{{ item.title }}</h3>
          <p>{{ item.description }}</p>
          <span class="essential-link">
            查看说明
            <Icon name="arrow-right" :size="14" />
          </span>
        </RouterLink>
      </div>
    </section>

    <section class="content-section platform-section" aria-labelledby="platform-title">
      <div class="section-heading">
        <div class="section-heading-main">
          <span class="section-icon"><Icon name="broadcast" :size="19" /></span>
          <div>
            <p class="section-eyebrow">平台指南</p>
            <h2 id="platform-title">选择要订阅的平台</h2>
          </div>
        </div>
        <p class="section-note">
          当前仅开放 B 站订阅；微博、抖音等其他平台由维护人员正在加紧接入。
        </p>
      </div>

      <div class="platform-grid">
        <RouterLink
          v-for="doc in platformDocs"
          :key="doc.path"
          :to="doc.path"
          class="platform-card"
          :class="{ 'is-upcoming': !isPlatformOpen(doc) }"
        >
          <div class="platform-card-top">
            <span class="platform-icon"><Icon :name="platformIcon(doc.slug)" :size="20" /></span>
            <span class="platform-card-meta">
              <span
                class="platform-status"
                :class="isPlatformOpen(doc) ? 'is-open' : 'is-coming'"
              >
                {{ platformStatus(doc) }}
              </span>
              <Icon name="arrow-right" :size="16" class="platform-arrow" />
            </span>
          </div>
          <h3>{{ doc.title }}</h3>
          <p>{{ doc.description }}</p>
          <div v-if="doc.tags.length" class="card-tags">
            <span v-for="tag in doc.tags.slice(0, 4)" :key="tag">{{ tag }}</span>
          </div>
        </RouterLink>
      </div>
    </section>

    <section id="bots" class="content-section bots-panel" aria-labelledby="bots-title">
      <div class="section-heading">
        <div class="section-heading-main">
          <span class="section-icon"><Icon name="qr" :size="19" /></span>
          <div>
            <p class="section-eyebrow">开始使用</p>
            <h2 id="bots-title">扫码添加机器人</h2>
          </div>
        </div>
        <p class="section-note">使用手机 QQ 扫描二维码，按页面提示添加到群聊。</p>
      </div>

      <BotSlots />
    </section>

    <section class="help-strip" aria-label="帮助与反馈">
      <div class="help-strip-main">
        <span class="section-icon"><Icon name="message" :size="19" /></span>
        <div>
          <h2>还有问题？</h2>
          <p>
            先查看常见问题，或到 DDBOT 项目交流群交流；该群属于 DDBOT 项目，不是本站官方群。
          </p>
        </div>
      </div>
      <div class="help-actions">
        <RouterLink class="btn btn-primary btn-small" to="/guide/faq">
          常见问题
        </RouterLink>
        <RouterLink class="btn btn-soft btn-small" to="/legal/open-source">
          开源与致谢
        </RouterLink>
      </div>
    </section>
  </div>
</template>
