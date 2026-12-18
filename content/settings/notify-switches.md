---
title: 通知开关
description: 控制标题变更、下播和增强推送等额外通知。
updated: 2026-12-19
order: 30
tags: 通知开关, 标题变更, 下播
---

除了开播和动态提醒，DDBOT 还提供若干额外通知开关。它们默认关闭，需要时再开启即可。

## 标题变更时重新推送

```text
/config title_notify <主播ID> on
```

关闭：

```text
/config title_notify <主播ID> off
```

开启后，主播的直播标题发生变化时，机器人会重新推送一次直播提醒。适合用标题提示直播内容的场景。

## 下播提醒

```text
/config offline_notify <主播ID> on
```

关闭：

```text
/config offline_notify <主播ID> off
```

开启后，主播下播时机器人会发送下播通知。下播状态需要依赖上游平台的检测，某些情况下可能延迟或无法识别。

## 增强推送

```text
/config extend_notify <主播ID> on
```

关闭：

```text
/config extend_notify <主播ID> off
```

增强推送是较新版本提供的开关。根据当前文档，B 站直播较新版本和小红书直播的 next-dev 版本可能支持该能力，其他平台开启后可能没有效果。实际是否生效请以机器人回复和平台支持为准。

> [!NOTE]
> 这里的“增强推送”不是延长直播时长或延长推送时间，不建议把它当成定时续播开关。

## 开关之间的关系

- 这些开关都针对单个订阅对象，切换主播时需要分别设置。
- 标题变更和下播提醒是叠加在基础推送上的额外消息；关闭它们不会取消订阅本身。
- 增强推送的上游支持情况可能变化，遇到“不支持”时继续使用基础提醒即可。
- 发送这些命令默认需要群管理员权限，详见[权限说明](/settings/permissions)。

## 示例

```text
/config title_notify 123456 on
/config offline_notify 123456 on
/config extend_notify 123456 on
```

## 相关页面

- [B 站](/platforms/bilibili)
- [内容过滤](/settings/filters)
- [@ 提醒设置](/settings/mentions)
- [常见问题](/guide/faq)

<!-- 指引图片预留（稍后提供）：notify-switches.png —— 标题变更或下播提醒开关的命令回复示意。提供后替换此注释为对应的 Markdown 图片。 -->
