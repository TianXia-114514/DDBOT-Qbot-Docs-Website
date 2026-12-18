// 机器人入口配置。
// 新增机器人时：复制一个对象，修改 id / name / qq / appid / avatar / inviteUrl / qr，
// 然后运行 `npm run qr` 重新生成二维码即可。页面会自动展示所有机器人及预留席位。
export const bots = [
  {
    id: 'ddbot-main',
    // name 是单个机器人的展示昵称，后续机器人可分别设置不同昵称。
    name: 'zakou~',
    qq: '4012463783',
    appid: '1906746711',
    // 头像已通过 QQ 头像接口下载到本地，避免运行时依赖外部资源。
    // 如头像需要更换，直接替换 public/images/bots/4012463783.jpg 即可。
    avatar: 'images/bots/4012463783.jpg',
    // 用户扫码后，QQ 会打开机器人添加到群聊的页面。
    inviteUrl:
      'https://qun.qq.com/qunpro/robot/qunshare?robot_appid=1906746711&robot_uin=4012463783',
    qr: 'images/bots/4012463783-qr.svg',
    notes: ['当前仅开放 B 站直播与动态订阅。', '其他平台由维护人员正在加紧接入。'],
  },
]

// 当前只开放了一个机器人，额外预留两个展示位；后续有新的 BOT 时自动填充到卡片网格中。
export const reservedBotSlots = 2
