#!/usr/bin/env node
// 可选脚本：从 QQ 头像接口下载机器人头像到 public/images/bots/。
// 运行站点并不依赖它；已下载的头像会随仓库提交。新增机器人后如需更新头像，可执行 `npm run avatars`。
import { access, mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import { bots } from '../src/data/bots.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const force = process.argv.includes('--force')

function endpointsFor(bot) {
  return [
    `https://q1.qlogo.cn/g?b=qq&nk=${encodeURIComponent(bot.qq)}&s=640`,
    `https://q.qlogo.cn/headimg_dl?dst_uin=${encodeURIComponent(bot.qq)}&spec=640&img_type=jpg`,
  ]
}

async function exists(file) {
  try {
    await access(file)
    return true
  } catch {
    return false
  }
}

async function download(url) {
  const response = await fetch(url, {
    headers: {
      Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
      'User-Agent': 'Mozilla/5.0 (compatible; DDBOT-Docs-AvatarFetcher/1.0)',
    },
    redirect: 'follow',
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  const contentType = response.headers.get('content-type') || ''
  const buffer = Buffer.from(await response.arrayBuffer())
  if (buffer.length < 500 || contentType.startsWith('text/') || contentType.includes('json')) {
    throw new Error(`返回内容不是图片（content-type: ${contentType || 'unknown'}）`)
  }
  return buffer
}

for (const bot of bots) {
  if (!bot.qq || !bot.avatar) {
    console.error(`机器人 ${bot.id || '(未命名)'} 缺少 qq 或 avatar 字段。`)
    process.exitCode = 1
    continue
  }

  const target = path.join(root, 'public', bot.avatar)
  if (!force && (await exists(target))) {
    console.log(`跳过已存在的头像：public/${bot.avatar}（使用 --force 可覆盖）`)
    continue
  }

  let saved = false
  let lastError = null
  for (const url of endpointsFor(bot)) {
    try {
      const buffer = await download(url)
      await mkdir(path.dirname(target), { recursive: true })
      await writeFile(target, buffer)
      console.log(`头像已保存：${bot.qq} -> public/${bot.avatar}`)
      saved = true
      break
    } catch (error) {
      lastError = error
    }
  }
  if (!saved) {
    console.error(`无法获取 ${bot.qq} 的头像：${lastError?.message || '未知错误'}`)
    process.exitCode = 1
  }
}
