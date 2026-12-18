<script setup>
import { ref, watch } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { headerNav, site } from '../data/site.js'
import { useTheme } from '../composables/useTheme.js'
import Icon from './Icon.vue'

const emit = defineEmits(['open-search'])
const route = useRoute()
const { theme, toggleTheme } = useTheme()
const mobileOpen = ref(false)

function isActive(item) {
  if (item.exact) return route.path === item.to
  if (item.prefix) return route.path.startsWith(item.prefix)
  return route.path === item.to
}

function openSearch() {
  mobileOpen.value = false
  emit('open-search')
}

watch(
  () => route.fullPath,
  () => {
    mobileOpen.value = false
  },
)
</script>

<template>
  <header class="site-header">
    <div class="header-inner">
      <RouterLink class="brand" to="/" aria-label="返回首页">
        <span class="brand-mark"><Icon name="message" :size="22" /></span>
        <span class="brand-text">
          <span class="brand-name">{{ site.name }}</span>
          <span class="brand-sub">{{ site.subtitle }}</span>
        </span>
      </RouterLink>

      <nav class="desktop-nav" aria-label="主导航">
        <RouterLink
          v-for="item in headerNav"
          :key="item.to"
          :to="item.to"
          class="nav-link"
          :class="{ active: isActive(item) }"
        >
          <Icon :name="item.icon" :size="17" />
          <span>{{ item.label }}</span>
        </RouterLink>
      </nav>

      <div class="header-actions">
        <button type="button" class="search-trigger" aria-label="搜索文档" @click="openSearch">
          <Icon name="search" :size="17" />
          <span class="search-trigger-label">搜索文档</span>
          <kbd>Ctrl K</kbd>
        </button>

        <button
          type="button"
          class="icon-btn"
          :aria-label="theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'"
          :title="theme === 'dark' ? '切换到浅色主题' : '切换到深色主题'"
          @click="toggleTheme"
        >
          <Icon :name="theme === 'dark' ? 'sun' : 'moon'" :size="19" />
        </button>

        <a
          class="icon-btn header-github"
          :href="site.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub 仓库"
          title="GitHub 仓库"
        >
          <Icon name="github" :size="19" />
        </a>

        <button
          type="button"
          class="icon-btn menu-btn"
          :aria-expanded="mobileOpen"
          aria-label="打开导航菜单"
          @click="mobileOpen = !mobileOpen"
        >
          <Icon :name="mobileOpen ? 'close' : 'menu'" :size="21" />
        </button>
      </div>
    </div>

    <Transition name="mobile-nav">
      <nav v-if="mobileOpen" class="mobile-nav" aria-label="移动端导航">
        <RouterLink
          v-for="item in headerNav"
          :key="item.to"
          :to="item.to"
          class="mobile-nav-link"
          :class="{ active: isActive(item) }"
        >
          <Icon :name="item.icon" :size="18" />
          <span>{{ item.label }}</span>
          <Icon name="chevron" :size="16" class="mobile-nav-chevron" />
        </RouterLink>
        <button type="button" class="mobile-search" @click="openSearch">
          <Icon name="search" :size="17" />
          搜索文档
        </button>
      </nav>
    </Transition>
  </header>
</template>
