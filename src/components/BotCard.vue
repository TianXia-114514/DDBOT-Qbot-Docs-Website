<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { assetUrl } from '../utils/assets.js'
import { copyText } from '../utils/clipboard.js'
import Icon from './Icon.vue'

const props = defineProps({
  bot: { type: Object, required: true },
})

const copied = ref(false)
let copyTimer = 0

async function copyQQ() {
  const success = await copyText(props.bot.qq)
  if (!success) return
  copied.value = true
  window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copied.value = false
  }, 1800)
}

onBeforeUnmount(() => window.clearTimeout(copyTimer))
</script>

<template>
  <article class="bot-card">
    <div class="bot-main">
      <div class="bot-head">
        <img
          class="bot-avatar"
          :src="assetUrl(bot.avatar)"
          :alt="`${bot.name}的头像`"
          width="64"
          height="64"
          loading="lazy"
        />
        <div class="bot-identity">
          <span class="status-pill"><i class="status-dot" />已开放</span>
          <h3 class="bot-name"><span class="bot-field-label">昵称：</span>{{ bot.name }}</h3>
          <p class="bot-ids">QQ：{{ bot.qq }}</p>
        </div>
      </div>
    </div>

    <figure class="bot-qr">
      <img
        :src="assetUrl(bot.qr)"
        :alt="`扫码将${bot.name}添加到 QQ 群聊`"
        width="148"
        height="148"
        loading="lazy"
      />
      <figcaption>使用 QQ 扫码，添加到群聊</figcaption>
    </figure>

    <div v-if="bot.notes?.length" class="bot-notes">
      <span class="bot-notes-title">注意事项</span>
      <ol>
        <li v-for="(note, index) in bot.notes" :key="index">{{ note }}</li>
      </ol>
    </div>

    <div class="bot-actions">
      <a
        class="btn btn-primary btn-small"
        :href="bot.inviteUrl"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon name="plus" :size="16" />
        打开邀请链接
      </a>
      <button type="button" class="btn btn-ghost btn-small" @click="copyQQ">
        <Icon :name="copied ? 'check' : 'copy'" :size="15" />
        {{ copied ? '已复制 QQ 号' : '复制 QQ 号' }}
      </button>
    </div>
  </article>
</template>
