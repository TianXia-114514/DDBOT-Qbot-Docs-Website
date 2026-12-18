<script setup>
import { computed, onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import { allDocs } from '../data/docs.js'
import { bots } from '../data/bots.js'
import { site } from '../data/site.js'
import { assetUrl } from '../utils/assets.js'
import BotSlots from '../components/BotSlots.vue'
import Icon from '../components/Icon.vue'

const primaryBot = computed(() => bots[0] || null)
const platformDocs = computed(() => allDocs.filter((doc) => doc.section === 'platforms'))
const docCount = allDocs.length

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

const stats = [
  { value: String(bots.length), label: '当前开放机器人', hint: '扫码添加到群聊' },
  { value: String(site.groups.length), label: 'DDBOT 项目交流群', hint: '项目群，非本站官方群' },
  { value: String(docCount), label: '篇使用文档', hint: '按主题持续整理' },
  { value: '免费', label: '公开提供服务', hint: '不得用于盈利' },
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

onMounted(() => {
  document.title = 'DDBOT 文档站 · QQ 官方机器人使用文档'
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
          <li><Icon name="check" :size="15" />当前仅 B 站订阅</li>
          <li><Icon name="check" :size="15" />免费公益提供</li>
        </ul>
      </div>

      <aside v-if="primaryBot" class="hero-side" aria-label="当前开放机器人">
        <div class="hero-bot-card">
          <div class="hero-bot-top">
            <img
              class="hero-bot-avatar"
              :src="assetUrl(primaryBot.avatar)"
              :alt="`${primaryBot.name}头像`"
              width="58"
              height="58"
            />
            <div class="hero-bot-text">
              <span class="hero-bot-label">当前开放机器人</span>
              <h2>{{ primaryBot.name }}</h2>
              <p>QQ {{ primaryBot.qq }}</p>
            </div>
            <span class="hero-badge">已开放</span>
          </div>

          <div class="hero-qr-frame">
            <img
              :src="assetUrl(primaryBot.qr)"
              :alt="`扫码添加${primaryBot.name}到群聊`"
              width="184"
              height="184"
            />
          </div>
          <p class="hero-bot-tip">手机 QQ 扫码，添加到群聊</p>

          <div class="hero-bot-meta">
            <span>AppID {{ primaryBot.appid }}</span>
            <RouterLink to="/guide/add-bot">
              添加说明
              <Icon name="arrow-right" :size="14" />
            </RouterLink>
          </div>
        </div>
      </aside>
    </section>

    <section class="overview-card" aria-labelledby="overview-title">
      <div class="section-heading">
        <div class="section-heading-main">
          <span class="section-icon"><Icon name="sparkles" :size="19" /></span>
          <div>
            <p class="section-eyebrow">站点概览</p>
            <h2 id="overview-title">一眼了解本站推送服务</h2>
          </div>
        </div>
        <p class="section-note">使用前建议先阅读主动消息与群权限说明。</p>
      </div>

      <div class="stats-grid">
        <div v-for="item in stats" :key="item.label" class="stat-cell">
          <strong>{{ item.value }}</strong>
          <span>{{ item.label }}</span>
          <small>{{ item.hint }}</small>
        </div>
      </div>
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

    <section class="content-section relation-section" aria-labelledby="relation-title">
      <div class="relation-card">
        <span class="relation-icon"><Icon name="shield" :size="20" /></span>
        <div class="relation-copy">
          <span class="relation-eyebrow">独立运营声明</span>
          <h2 id="relation-title">本站与 DDBOT 项目相互独立</h2>
          <p>
            本站及本机器人服务由 <strong>{{ site.company.name }}</strong> 独立提供，
            与 DDBOT 项目及其作者、维护者不存在所属关系；仅面向不方便自行部署的用户提供公益性公开服务。
          </p>
          <p>
            本站不收取费用，也不得用于盈利。DDBOT 项目交流群属于 DDBOT 项目，
            不是本站或本机器人的官方群。
          </p>
          <RouterLink class="section-link relation-link" to="/legal/about">
            查看运营与独立性声明
            <Icon name="arrow-right" :size="15" />
          </RouterLink>
        </div>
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
