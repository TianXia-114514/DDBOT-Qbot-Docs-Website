<script setup>
import { bots, reservedBotSlots } from '../data/bots.js'
import BotCard from './BotCard.vue'
import Icon from './Icon.vue'
</script>

<template>
  <div class="bot-section">
    <div class="bot-grid">
      <BotCard v-for="bot in bots" :key="bot.id" :bot="bot" />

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
