---
title: 小红书
description: 维护人员正在加紧接入：后续将支持小红书用户直播与笔记动态提醒（当前未开放）。
updated: 2026-12-19
order: 50
tags: 小红书, 直播, 动态
status: 维护人员正在加紧接入
---

> [!CAUTION]
> **维护人员正在加紧接入。** 小红书暂未开放，以下命令和说明仅作后续介绍，当前无法在本服务中使用。

小红书后续将支持在较新的 DDBOT 版本中订阅用户的直播和笔记动态。该能力仍在持续完善，实际是否可用取决于版本和站点开启情况。

## 常用命令

| 目的 | 命令 |
| --- | --- |
| 订阅直播 | `/watch -s xhs <用户ID>` |
| 订阅动态 | `/watch -s xhs -t news <用户ID>` |
| 取消订阅 | `/unwatch -s xhs <用户ID>` |
| 取消动态订阅 | `/unwatch -s xhs -t news <用户ID>` |
| 查看本群订阅 | `/list` |

例如：

```text
/watch -s xhs 123456789
/watch -s xhs -t news 123456789
```

## 注意事项

1. 小红书订阅使用用户的数字 ID，不是昵称，也不是任意一条笔记链接。
2. 如果命令提示“不支持”或订阅没有保存，说明当前版本尚未启用该来源；请以机器人实际回复为准。
3. 小红书内容更新可能受平台限制，推送存在延迟或失败的可能。
4. 直播提醒与动态提醒分开订阅；只订阅直播时不需要加 `-t news`。

## 提醒调整

- @全体成员或 @特定成员：[@ 提醒设置](/settings/mentions)
- 关键词过滤：[/settings/filters](/settings/filters)
- 开播通知相关开关：[/settings/notify-switches](/settings/notify-switches)

<!-- 指引图片预留（稍后提供）：xhs-profile-id.png —— 小红书用户主页 ID 位置示意；xhs-watch.png —— 小红书订阅命令与回复示意。提供后替换此注释为对应的 Markdown 图片。 -->
