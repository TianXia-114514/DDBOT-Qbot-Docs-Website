// 站点级公共信息：页脚、导航、链接集中在这里，方便维护。
export const site = {
  name: 'DDBOT 文档站',
  shortName: 'DDBOT',
  subtitle: 'QQ 官方机器人使用文档',
  description:
    'DDBOT 公开 QQ 官方机器人使用文档。群管理员可以在这里了解添加机器人、开启主动消息、设置 @全体成员以及订阅 B 站、微博、抖音等平台的方法。',
  domain: 'ddbot.ocsp.vip',
  repoUrl: 'https://github.com/TianXia-114514/DDBOT-Qbot-Docs-Website',
  projectUrl: 'https://github.com/cnxysoft/DDBOT-WSa/tree/next-dev',
  upstreamDocsUrl: 'https://kizunerwe.github.io/DDBOT-WSa-docs/',
  issuesUrl: 'https://github.com/TianXia-114514/DDBOT-Qbot-Docs-Website/issues',
  // 公开机器人使用该 B 站 UID 获取推送信息；请勿在文档中展开服务端 B 站配置。
  bilibiliPushUid: '3747583379901085',
  groups: [
    { name: 'DDBOT 交流群 1', number: '980848391' },
    { name: 'DDBOT 交流群 2', number: '755612788' },
  ],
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
  { label: '协议', to: '/legal/terms', icon: 'shield', prefix: '/legal' },
]
