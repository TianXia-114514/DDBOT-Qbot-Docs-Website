import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// 使用相对 base + 前端 hash 路由，静态产物部署在 ESA Pages 的任意路径或自定义域名根目录都能正常加载。
export default defineConfig({
  base: './',
  plugins: [vue()],
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    chunkSizeWarningLimit: 900,
  },
})
