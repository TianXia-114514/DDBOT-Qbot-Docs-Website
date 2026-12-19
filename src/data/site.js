// 站点级公共信息：页脚、导航、链接集中在这里，方便维护。
export const site = {
  name: 'DDBOT 文档站',
  shortName: 'DDBOT',
  subtitle: '公开 QQ 机器人使用文档',
  description:
    '基于 DDBOT 的公开 QQ 机器人使用文档（非 DDBOT 官方站点）。当前仅开放 B 站直播与动态订阅；群管理员可以在这里了解添加机器人、开启主动消息、设置 @全体成员以及使用 B 站订阅的方法。',
  domain: 'ddbot.ocsp.vip',
  repoUrl: 'https://github.com/TianXia-114514/DDBOT-Qbot-Docs-Website',
  projectUrl: 'https://github.com/cnxysoft/DDBOT-WSa/tree/next-dev',
  upstreamDocsUrl: 'https://kizunerwe.github.io/DDBOT-WSa-docs/',
  issuesUrl: 'https://github.com/TianXia-114514/DDBOT-Qbot-Docs-Website/issues',
  // 公开机器人使用该 B 站 UID 获取推送信息；请勿在文档中展开服务端 B 站配置。
  bilibiliPushUid: '3747583379901085',
  groups: [
    { name: 'DD与BOT交流群 1', number: '755612788【满了，优先加2群】' },
    { name: 'DD与BOT交流群 2', number: '980848391' },
  ],
  groupNotice: '以上为 DD与BOT交流群，不是本站或本机器人的群。本站为 DD与BOT交流群内某两个管理脑子一抽所作。',
  disclaimer:
    '本站及本机器人服务由上海睿尔智创网络科技有限公司独立提供，与 DDBOT 项目及其作者、维护者不存在所属关系；仅面向不方便自行部署的用户提供公益性公开服务，不得用于盈利或违法违规用途。。',
  company: {
    name: '上海睿尔智创网络科技有限公司',
    url: 'https://www.rezcwl.cn',
  },
  icp: {
    number: '沪ICP备2025127306号-5',
    url: 'https://beian.miit.gov.cn/',
  },
}

// 顶栏导航。prefix 用于高亮整个文档分组。
export const headerNav = [
  { label: '首页', to: '/', icon: 'home', exact: true },
  { label: '使用入门', to: '/guide/quick-start', icon: 'book', prefix: '/guide' },
  { label: '平台指南', to: '/platforms/bilibili', icon: 'broadcast', prefix: '/platforms' },
  { label: '群内设置', to: '/settings/mentions', icon: 'sliders', prefix: '/settings' },
  { label: '关于与协议', to: '/legal/about', icon: 'shield', prefix: '/legal' },
]
