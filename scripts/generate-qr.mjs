#!/usr/bin/env node
// 根据 src/data/bots.js 为每个机器人生成邀请二维码（SVG，保存在 public 下，构建时无需联网）。
import { mkdir, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import path from 'node:path'
import QRCode from 'qrcode'
import { bots } from '../src/data/bots.js'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

if (!Array.isArray(bots) || bots.length === 0) {
  console.error('未找到任何机器人配置（src/data/bots.js）。')
  process.exit(1)
}

for (const bot of bots) {
  if (!bot.inviteUrl) {
    console.error(`机器人 ${bot.id || bot.name || '(未命名)'} 缺少 inviteUrl。`)
    process.exitCode = 1
    continue
  }
  if (!bot.qr) {
    console.error(`机器人 ${bot.id || bot.name || '(未命名)'} 缺少 qr 输出路径。`)
    process.exitCode = 1
    continue
  }

  const svg = await QRCode.toString(bot.inviteUrl, {
    type: 'svg',
    errorCorrectionLevel: 'M',
    margin: 2,
    width: 512,
    color: {
      dark: '#16324a',
      light: '#ffffff',
    },
  })
  const output = path.join(root, 'public', bot.qr)
  await mkdir(path.dirname(output), { recursive: true })
  await writeFile(output, svg, 'utf8')
  console.log(`QR 已生成：${bot.id} -> public/${bot.qr}`)
}
