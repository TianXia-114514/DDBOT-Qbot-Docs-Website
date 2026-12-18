import { ref } from 'vue'

const STORAGE_KEY = 'ddbot-docs-theme'
const theme = ref('light')
let initialized = false

function applyTheme(value) {
  const next = value === 'dark' ? 'dark' : 'light'
  theme.value = next
  document.documentElement.setAttribute('data-theme', next)
  document.documentElement.style.colorScheme = next
}

function initTheme() {
  if (initialized || typeof document === 'undefined') return
  initialized = true
  applyTheme(document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light')
}

export function useTheme() {
  initTheme()

  function toggleTheme() {
    const next = theme.value === 'dark' ? 'light' : 'dark'
    applyTheme(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // 隐私模式下写不进去时，仅本次会话生效。
    }
  }

  return { theme, toggleTheme }
}
