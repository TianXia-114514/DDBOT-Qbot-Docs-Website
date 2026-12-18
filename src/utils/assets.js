// 把站内资源路径解析到当前部署基址下，兼容自定义域名和子路径部署。
export function assetUrl(path) {
  if (!path) return ''
  const value = String(path)
  if (/^(?:[a-z][a-z0-9+.-]*:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:')) {
    return value
  }
  const base = import.meta.env.BASE_URL || '/'
  return `${base}${value.replace(/^\/+/, '')}`
}
