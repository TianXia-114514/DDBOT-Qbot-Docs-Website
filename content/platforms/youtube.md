---
title: YouTube
description: 维护人员正在加紧接入：后续将支持 YouTube 频道直播与视频动态提醒（当前未开放）。
updated: 2026-12-19
order: 40
tags: YouTube, 直播, 视频
status: 维护人员正在加紧接入
---

> [!CAUTION]
> **维护人员正在加紧接入。** YouTube 暂未开放，以下命令和说明仅作后续介绍，当前无法在本服务中使用。

YouTube 后续将支持订阅频道。订阅对象可以是频道的 `UC` 开头的频道 ID，也可以是 `@handle` 形式的频道标识。

## 常用命令

| 目的 | 命令 |
| --- | --- |
| 订阅直播 | `/watch -s youtube <频道ID或@handle>` |
| 订阅视频动态 | `/watch -s youtube -t news <频道ID或@handle>` |
| 取消订阅 | `/unwatch -s youtube <频道ID或@handle>` |
| 查看本群订阅 | `/list` |

例如：

```text
/watch -s youtube UCxxxxxxxxxxxxxxxxxxxxxx
/watch -s youtube @examplechannel
/watch -s youtube -t news @examplechannel
```

## 如何找到频道标识

- 打开目标频道的 YouTube 页面，地址中的 `/channel/UC...` 部分就是频道 ID。
- 如果频道地址使用 `@handle`，也可以直接填写 `@handle`。
- 不要填写视频链接或普通昵称；这些不等于频道 ID。

## 提醒调整

- @全体成员或 @特定成员：[@ 提醒设置](/settings/mentions)
- 关键词过滤：[/settings/filters](/settings/filters)

## 注意事项

1. YouTube 的访问和内容获取可能受网络环境限制，推送可能延迟或失败。
2. 直播和视频是两类提醒，请分别订阅；是否需要视频提醒可使用 `-t news` 查看。
3. 频道改名后，`@handle` 可能变化，长期订阅建议使用频道 ID。
4. 实际支持情况以机器人回复为准。

<!-- 指引图片预留（稍后提供）：youtube-channel-id.png —— YouTube 频道地址中 UC 频道 ID 的位置示意；youtube-subscribe.png —— 订阅成功后的群内回复示意。提供后替换此注释为对应的 Markdown 图片。 -->
