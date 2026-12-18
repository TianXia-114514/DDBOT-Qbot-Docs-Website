---
title: B 站
description: 订阅 B 站主播的直播与动态，并使用 /watch 管理提醒。
updated: 2026-12-19
order: 10
tags: B站, 直播, 动态
status: 已开放
---

DDBOT 支持订阅 B 站主播的直播和动态提醒。每个群的订阅相互独立，订阅、取消和设置由群主/群管理员操作。

> [!IMPORTANT]
> 本服务使用 **UID 3747583379901085** 的 B 站账号获取公开推送信息。请勿拉黑该账号，拉黑后将无法正常推送。
>
> 该 UID 是服务的信息获取账号，不是你订阅的主播 UID；订阅主播时仍填写主播自己的 UID。

## 常用命令

| 目的 | 命令 |
| --- | --- |
| 订阅开播提醒 | `/watch <主播UID>` |
| 订阅动态提醒 | `/watch -t news <主播UID>` |
| 取消订阅 | `/unwatch <主播UID>` |
| 取消动态订阅 | `/unwatch -t news <主播UID>` |
| 查看本群订阅 | `/list` |

例如，订阅 UID 为 `123456` 的主播开播提醒：

```text
/watch 123456
```

再订阅该主播的动态：

```text
/watch -t news 123456
```

## 直播提醒

`/watch <主播UID>` 默认订阅直播提醒。主播开播时，机器人会发送开播消息；是否 @全体成员由单独设置决定，见[@ 提醒设置](/settings/mentions)。

## 动态提醒

`/watch -t news <主播UID>` 订阅主播的动态。B 站动态包含专栏、转发、投稿、文字、图片、直播分享等类型；你可以通过[内容过滤](/settings/filters)只保留感兴趣的类型，或屏蔽某些关键词。

## 提醒调整

- 开播时 @全体成员或 @特定成员：[@ 提醒设置](/settings/mentions)
- 标题变更重新推送、下播提醒、增强推送：[/settings/notify-switches](/settings/notify-switches)
- 按动态类型或关键词过滤：[/settings/filters](/settings/filters)

## 注意事项

1. 订阅使用的是 **主播 UID**，不是直播间号、昵称或房间链接。
2. 获取公开信息需要时间，开播和动态可能略有延迟。
3. 请不要拉黑 UID 3747583379901085；否则本服务可能无法获取该账号的公开信息。
4. 发现主播没有推送时，先检查 `/list`、内容过滤和[主动消息与群权限](/guide/active-messages)。

<!-- 指引图片预留（稍后提供）：bilibili-index.png —— 在 B 站主播主页确认 UID 的界面示意；bilibili-watch.png —— 订阅成功后的群内回复示意。提供后替换此注释为对应的 Markdown 图片。 -->
