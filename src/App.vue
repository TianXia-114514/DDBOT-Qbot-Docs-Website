<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { site } from './data/site.js'
import TheHeader from './components/TheHeader.vue'
import NoticeModal from './components/NoticeModal.vue'
import SearchModal from './components/SearchModal.vue'
import Icon from './components/Icon.vue'

const route = useRoute()
const searchOpen = ref(false)
const showBackTop = ref(false)
const year = new Date().getFullYear()

function openSearch() {
  searchOpen.value = true
}

function closeSearch() {
  searchOpen.value = false
}

function onGlobalKeydown(event) {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault()
    searchOpen.value = true
  }
}

function onScroll() {
  showBackTop.value = window.scrollY > 520
}

function backToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' })
}

onMounted(() => {
  window.addEventListener('keydown', onGlobalKeydown)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onGlobalKeydown)
  window.removeEventListener('scroll', onScroll)
})
</script>

<template>
  <div class="app-shell">
    <TheHeader @open-search="openSearch" />

    <main class="site-main">
      <RouterView v-slot="{ Component }">
        <Transition name="page" mode="out-in">
          <component :is="Component" :key="route.fullPath" />
        </Transition>
      </RouterView>
    </main>

    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-left">
          <span>
            © {{ year }}
            <a :href="site.company.url" target="_blank" rel="noopener noreferrer">
              {{ site.company.name }}
            </a>
          </span>
          <span class="footer-sep" aria-hidden="true">·</span>
          <span>{{ site.name }}</span>
        </div>

        <a
          class="footer-beian"
          :href="site.icp.url"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ site.icp.number }}
        </a>

        <nav class="footer-links" aria-label="页脚链接">
          <a :href="site.projectUrl" target="_blank" rel="noopener noreferrer">开源项目</a>
          <a :href="site.repoUrl" target="_blank" rel="noopener noreferrer">站点源码</a>
          <a :href="site.upstreamDocsUrl" target="_blank" rel="noopener noreferrer">
            原始文档
          </a>
          <RouterLink to="/legal/privacy">隐私协议</RouterLink>
          <RouterLink to="/legal/terms">服务协议</RouterLink>
          <RouterLink to="/legal/about">运营声明</RouterLink>
        </nav>
      </div>

      <div class="footer-extra">
        <span>{{ site.disclaimer }}</span>
        <span class="footer-groups">
          <span class="footer-group-note">{{ site.groupNotice }}</span>
          <span v-for="group in site.groups" :key="group.number" class="footer-group">
            {{ group.name }}：{{ group.number }}
          </span>
        </span>
      </div>
    </footer>

    <button
      v-show="showBackTop"
      type="button"
      class="back-top"
      aria-label="回到页面顶部"
      title="回到顶部"
      @click="backToTop"
    >
      <Icon name="arrow-up" :size="20" />
    </button>

    <NoticeModal />
    <SearchModal :open="searchOpen" @close="closeSearch" />
  </div>
</template>
