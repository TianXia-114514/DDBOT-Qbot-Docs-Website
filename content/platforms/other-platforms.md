---
title: 其他平台
description: 维护人员正在加紧接入：AcFun、斗鱼、虎牙、Twitter/X、Twitch、小黑盒、TwitCasting 等平台的后续接入说明。
updated: 2026-12-19
order: 60
tags: 平台汇总, 直播, 动态
status: 维护人员正在加紧接入
---

> [!CAUTION]
> **维护人员正在加紧接入。** 除 B 站外，下列平台暂未开放，以下命令和说明仅作后续介绍，当前无法在本服务中使用。

除了独立的 B 站页面，其他平台也将在后续逐步接入。使用方式相同，通过 `-s` 指定站点，后面跟着该平台的账号标识。

## 命令格式

```text
/watch -s <站点> <账号标识>
/watch -s <站点> -t news <账号标识>
/unwatch -s <站点> <账号标识>
/list
```

不加 `-s` 时默认按 B 站处理；不加 `-t` 时使用平台的默认提醒类型。

## 平台一览

| 平台 | 站点参数 | 订阅对象 | 默认提醒 | 说明 |
| --- | --- | --- | --- | --- |
| AcFun | `acfun` | 主播 ID | 直播 | 使用主播 ID，不是昵称 |
| 斗鱼 | `douyu` | 房间号 | 直播 | 可直接填房间号 |
| 虎牙 | `huya` | 房间号 | 直播 | 可直接填房间号 |
| Twitter/X | `twitter` | 用户名（不带 `@`） | 动态 | 及时关注账号更新 |
| Twitch | `twitch` | 频道登录名 | 直播 | 较新版本支持 |
| 小黑盒 | `xhh` | 用户 ID | 动态 | 较新版本支持 |
| TwitCasting | `twitcasting` | 用户 ID | 直播 | 使用用户 ID |

> [!NOTE]
> 站点支持情况会随版本变化，这里列出的是文档编写时已知的能力。若命令返回“不支持”或“站点不存在”，说明当前机器人尚未启用该来源，请以实际回复为准。

## 示例

订阅斗鱼房间 `6655` 的直播：

```text
/watch -s douyu 6655
```

订阅 Twitter/X 用户 `example` 的动态：

```text
/watch -s twitter example
```

订阅 Twitch 频道 `example` 的直播：

```text
/watch -s twitch example
```

取消订阅：

```text
/unwatch -s douyu 6655
```

## 统一设置

以下设置命令同样适用于这些平台，把 `<id>` 换成对应的订阅对象标识即可：

- [@ 提醒设置](/settings/mentions)
- [内容过滤](/settings/filters)
- [通知开关](/settings/notify-switches)
- [权限说明](/settings/permissions)

## 注意事项

1. 不同平台的对象标识格式不同：房间号、主播 ID、用户名、频道名不要混用。
2. 动态提醒通常在较新版本中支持，直播提醒则以平台和版本为准。
3. 使用 Twitter/X、Twitch、YouTube 等平台时，上游访问可能受网络环境影响，推送可能延迟或失败。

<!-- 指引图片预留（稍后提供）：other-platform-command.png —— 在群内使用 -s 参数订阅非 B 站平台的回复示意。提供后替换此注释为对应的 Markdown 图片。 -->
