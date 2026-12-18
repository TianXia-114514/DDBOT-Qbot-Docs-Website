<script setup>
import { onMounted } from 'vue'
import { RouterLink } from 'vue-router'
import Icon from '../components/Icon.vue'

onMounted(() => {
  document.title = '页面未找到 · DDBOT 文档站'
})
</script>

<template>
  <div class="not-found-card">
    <span class="not-found-icon"><Icon name="search" :size="28" /></span>
    <p class="not-found-code">404</p>
    <h1>这个页面不存在</h1>
    <p>链接可能已经变更，或者页面尚未发布。你可以回到首页，或从使用指南重新开始。</p>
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
