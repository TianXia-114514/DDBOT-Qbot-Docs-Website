<script setup>
import { RouterLink, useRoute } from 'vue-router'
import { docsBySection } from '../data/docs.js'
import { site } from '../data/site.js'
import Icon from './Icon.vue'

defineProps({
  open: { type: Boolean, default: false },
  toc: { type: Array, default: () => [] },
  activeTocId: { type: String, default: '' },
})
const emit = defineEmits(['close', 'toc-select', 'toc-top'])
const route = useRoute()

function close() {
  emit('close')
}
</script>

<template>
  <aside class="docs-sidebar" :class="{ open }" aria-label="文档目录">
    <div class="sidebar-head">
      <div class="sidebar-title-row">
        <span class="sidebar-kicker">DOCS</span>
        <button type="button" class="sidebar-close" aria-label="关闭文档目录" @click="close">
          <Icon name="close" :size="19" />
        </button>
      </div>
      <h2>使用文档</h2>
      <p>按主题查找功能说明与操作步骤。</p>
    </div>

    <nav class="sidebar-nav">
      <section v-for="section in docsBySection" :key="section.id" class="sidebar-section">
        <p class="sidebar-section-title">
          <Icon :name="section.icon" :size="15" />
          <span>{{ section.title }}</span>
        </p>
        <RouterLink
          v-for="doc in section.docs"
          :key="doc.path"
          :to="doc.path"
          class="sidebar-link"
          :class="{ active: route.path === doc.path }"
          @click="close"
        >
          {{ doc.title }}
        </RouterLink>
      </section>
    </nav>

    <section v-if="toc.length" class="sidebar-toc" aria-label="本页目录">
      <p class="sidebar-section-title">本页目录</p>
      <nav class="toc-nav">
        <button
          v-for="item in toc"
          :key="item.id"
          type="button"
          class="toc-link"
          :class="{ active: activeTocId === item.id, 'toc-sub': item.level === 3 }"
          @click="emit('toc-select', item.id); close()"
        >
          {{ item.title }}
        </button>
      </nav>
      <button type="button" class="toc-top" @click="emit('toc-top'); close()">
        <Icon name="arrow-up" :size="14" />
        回到顶部
      </button>
    </section>

    <div class="sidebar-foot">
      <a :href="site.projectUrl" target="_blank" rel="noopener noreferrer">
        <Icon name="github" :size="15" />
        开源项目
      </a>
      <a :href="site.repoUrl" target="_blank" rel="noopener noreferrer">
        <Icon name="external" :size="14" />
        站点源码
      </a>
    </div>
  </aside>

  <Teleport to="body">
    <Transition name="fade">
      <div v-if="open" class="sidebar-scrim" aria-hidden="true" @click="close" />
    </Transition>
  </Teleport>
</template>
