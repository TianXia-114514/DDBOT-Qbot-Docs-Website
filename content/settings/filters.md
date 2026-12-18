---
title: 内容过滤
description: 按动态类型或关键词过滤提醒，减少不感兴趣的内容。
updated: 2026-12-19
order: 20
tags: 过滤, 动态, 关键词
---

DDBOT 支持对订阅对象的内容进行过滤。过滤主要作用于动态类提醒；当前仅开放 B 站订阅，其他平台的动态过滤将在接入后提供。具体以机器人实际回复为准。

> [!NOTE]
> 过滤设置按订阅对象保存。取消订阅或更换对象后，原来的过滤设置不会自动应用到新对象。

## 按类型过滤

只接收指定类型：

```text
/config filter type <主播ID> <类型...>
```

排除指定类型：

```text
/config filter not_type <主播ID> <类型...>
```

例如，只接收 B 站的专栏和投稿：

```text
/config filter type 123456 专栏 投稿
```

排除转发：

```text
/config filter not_type 123456 转发
```

常见动态类型包括：专栏、转发、投稿、文字、图片、音频、直播分享。部分类型可能随平台和版本变化。

## 按关键词过滤

只接收包含任一关键词的动态：

```text
/config filter text <主播ID> <关键词...>
```

排除包含任一关键词的动态：

```text
/config filter not_text <主播ID> <关键词...>
```

例如，只接收包含“开播通知”或“直播预告”的内容：

```text
/config filter text 123456 开播通知 直播预告
```

排除含“抽奖”的动态：

```text
/config filter not_text 123456 抽奖
```

## 查看与清除

查看当前过滤设置：

```text
/config filter show <主播ID>
```

清除全部过滤设置：

```text
/config filter clear <主播ID>
```

## 规则说明

- 同一项过滤规则中可以填写多个值，多个值之间是“或”的关系。
- 在较新版本中，类型过滤和文字过滤可以组合使用，不同规则之间是“与”的关系。
- 不同动态类型可能随版本变化；设置前可先观察该账号平时推送的内容类型。
- 过滤不会影响订阅本身，只会影响哪些内容会被发送。

> [!WARNING]
> 设置过滤后如果不再收到任何提醒，请先用 `/config filter show <主播ID>` 检查规则，必要时执行 `/config filter clear <主播ID>` 清除。

## 与推送排查的关系

如果订阅列表正常、主动消息也正常，但某个主播始终没有消息，过滤规则是最常见的排查对象。可以按以下顺序检查：

1. `/list` 确认订阅存在；
2. `/config filter show <主播ID>` 查看过滤；
3. `/config at <主播ID> show` 查看 @ 设置；
4. 参考[常见问题](/guide/faq)。

<!-- 指引图片预留（稍后提供）：filter-config.png —— 群内执行 filter type 或 filter show 的回复示意。提供后替换此注释为对应的 Markdown 图片。 -->
