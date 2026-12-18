<script setup>
import { onBeforeUnmount, ref } from 'vue'
import { bots, reservedBotSlots } from '../data/bots.js'
import { assetUrl } from '../utils/assets.js'
import { copyText } from '../utils/clipboard.js'
import Icon from './Icon.vue'

const copiedId = ref('')
let copyTimer = 0

async function copyQQ(bot) {
  const success = await copyText(bot.qq)
  if (!success) return
  copiedId.value = bot.id
  window.clearTimeout(copyTimer)
  copyTimer = window.setTimeout(() => {
    copiedId.value = ''
  }, 1800)
}

onBeforeUnmount(() => window.clearTimeout(copyTimer))
</script>

<template>
  <div class="bot-section">
    <p class="bot-section-note">
      目前开放 <strong>{{ bots.length }}</strong> 个机器人，并预留
      <strong>{{ reservedBotSlots }}</strong> 个展示席位；后续新增机器人会继续放在这里。
    </p>

    <div class="bot-grid">
      <article v-for="bot in bots" :key="bot.id" class="bot-card">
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
              <h3 class="bot-name">{{ bot.name }}</h3>
              <p class="bot-ids">QQ：{{ bot.qq }}<span class="dot">·</span>AppID：{{ bot.appid }}</p>
            </div>
          </div>

          <p class="bot-note">{{ bot.note }}</p>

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
            <button type="button" class="btn btn-ghost btn-small" @click="copyQQ(bot)">
              <Icon :name="copiedId === bot.id ? 'check' : 'copy'" :size="15" />
              {{ copiedId === bot.id ? '已复制 QQ 号' : '复制 QQ 号' }}
            </button>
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
      </article>

      <article v-for="slot in reservedBotSlots" :key="`slot-${slot}`" class="bot-card bot-placeholder">
        <span class="placeholder-icon"><Icon name="plus" :size="22" /></span>
        <div>
          <h3 class="bot-name">预留机器人席位</h3>
          <p>后续新增的机器人会展示在这里。</p>
        </div>
      </article>
    </div>
  </div>
</template>
