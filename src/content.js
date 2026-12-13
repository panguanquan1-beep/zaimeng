/** 只收录参考服页面上读到的句子。不含参考服玩家、国家和角色存档。 */

export const ZONE = "幻想西游(内测区)";

export const GIFT_BANNER = "等级达到10级即可领取绝版法宝";
export const GIFT_BANNER_20 = "等级达到20级即可领取【天宫仙丹（血）】x30";

export const SLOGAN = "古典神话网游，持神兵利器，降五爪金龙，携爱再走西游路~";

export const ITEMS = {
  rice: { name: "饭团", cat: "药", use: "heal", power: 380, effect: "使用后生命+380", w: 1 },
  wine: { name: "清酒", cat: "药", use: "mana", w: 1 },
  sword: { name: "短剑", cat: "装备", slot: "weapon", kind: "兵器-剑", blurb: "普通的短剑。", atkLo: 9, atkHi: 13, need: 1, w: 3 },
  scarf: { name: "鱼巾", cat: "装备", slot: "head", kind: "防具-头戴", defLo: 5, defHi: 7, need: 1, w: 2 },
  gift1: { name: "新手礼包（1级）", cat: "其它", use: "gift1", w: 1 },
  gift10: { name: "新手礼包（10级）", cat: "其它", use: "later", w: 1 },
  peach: { name: "【小蟠桃】", cat: "其它", use: "later", w: 3 },
  scroll: { name: "回城卷", cat: "其它", use: "town", w: 0 },
  petexp: { name: "【宠物经验卷（小）】", cat: "其它", use: "later", w: 1 },
  whitepill: { name: "〖白嫖丹〗", cat: "药", use: "later", w: 1 },
  bundle: { name: "藏起来的包袱", cat: "任务", use: "later", w: 1 },
  luckhp: { name: "【幸运仙丹(血)】", cat: "药", use: "later", w: 1 },
  claw: { name: "蟹钳", cat: "任务", use: "later", w: 1 },
  boots: { name: "破皮靴", cat: "装备", slot: "feet", kind: "防具-脚穿", blurb: "一双老旧的皮靴。", defLo: 7, defHi: 10, need: 3, w: 2 },
  cap: { name: "牛皮帽", cat: "装备", slot: "head", kind: "防具-头戴", defLo: 12, defHi: 17, need: 5, w: 3 },
  knife: { name: "剥鱼刀", cat: "装备", slot: "weapon", kind: "兵器-刀", atkLo: 27, atkHi: 39, w: 5 },
  fork: { name: "铁叉", cat: "装备", slot: "weapon", kind: "兵器-叉", atkLo: 18, atkHi: 26, magLo: 2, magHi: 2, need: 10, w: 3 },
  dragonfork: { name: "五龙叉（40）", cat: "装备", slot: "weapon", kind: "兵器-叉", atkLo: 185, atkHi: 268, magLo: 80, magHi: 116, need: 40, w: 20 },
  icebody: { name: "〖玄冰战甲〗", cat: "装备", slot: "body", kind: "防具-身穿", atkLo: 35, atkHi: 50, defLo: 190, defHi: 275, magLo: 65, magHi: 94, need: 10, w: 5 },
  icehead: { name: "〖玄冰头盔〗", cat: "装备", slot: "head", kind: "防具-头戴", w: 2 },
  icefeet: { name: "〖玄冰战靴〗", cat: "装备", slot: "feet", kind: "防具-脚穿", blurb: "（装备绑定）冰的力量！", atkLo: 97, atkHi: 140, defLo: 78, defHi: 113, magLo: 85, magHi: 123, need: 10, w: 5 },
  iceguard: { name: "〖玄冰守护〗", cat: "装备", slot: "wear", kind: "防具-佩戴", atkLo: 72, atkHi: 104, defLo: 106, defHi: 153, magLo: 122, magHi: 176, need: 10, w: 5 },
  icewrist: { name: "〖玄冰手镯〗", cat: "装备", slot: "wrist", kind: "防具-手饰", atkLo: 28, atkHi: 40, defLo: 76, defHi: 110, magLo: 85, magHi: 123, need: 10, w: 5 },
  bracelet: { name: "新人手镯", cat: "装备", slot: "wrist", kind: "防具-手饰", atkLo: 6, atkHi: 8, defLo: 9, defHi: 13, magLo: 3, magHi: 4, need: 5, w: 1 },
  chest: { name: "宝箱", cat: "任务", use: "later", w: 1 },
  fishcloak: { name: "渔夫斗篷", cat: "装备", slot: "body", kind: "防具-身穿", defLo: 15, defHi: 21, need: 5, w: 3 },
  book: { name: "打猎心得", cat: "书籍", use: "book", w: 1 },
  petguide: { name: "宠物指南", cat: "书籍", use: "petguide", w: 1 },
  boatticket: { name: "船票", cat: "任务", use: "later", w: 1 },
  letter: { name: "村长的信", cat: "任务", use: "later", w: 1 },
  peach3k: { name: "【三千年蟠桃】", cat: "其它", use: "later", w: 1 },
  cloak: { name: "【海贼头子的飘逸斗篷】", cat: "装备", slot: "fabao", kind: "防具-法宝", defLo: 35, defHi: 50, magLo: 9, magHi: 13, need: 10, w: 3 },
  shoes: { name: "牛皮鞋", cat: "装备", slot: "feet", kind: "防具-脚穿", defLo: 13, defHi: 18, need: 5, w: 3 },
  sugar: { name: "冰糖", cat: "药", w: 1 },
  duckegg: { name: "〖中分公鸭宠物蛋〗", cat: "其它", w: 1 },
  bean: { name: "〖金豆〗", cat: "其它", w: 1 },
  ticket: { name: "【游乐券】", cat: "其它", w: 1 },
};

export const MOBS = {
  crab: { name: "螃蟹", hp: 278, exp: 16, level: 1, atk: [1, 7], def: [3, 3], mag: [0, 1], regen: 9, cry: "夹～夹夹～", intro: "一只螃蟹～" },
  bigcrab: { name: "【大螃蟹】", hp: 1652, exp: 150, level: 9, atk: [23, 70], def: [15, 17], mag: [8, 13], regen: 16, cry: "看什么看？没看过帅哥啊？", intro: "一只特别大的大螃蟹～" },
  turtle: { name: "小海龟", hp: 62, exp: 16, hit: 1, cry: "爬呀爬，爬呀爬~", intro: "萌萌的小海龟~" },
  cavecrab: { name: "洞穴蟹", hp: 609, exp: 50, hit: 26, cry: "夹～夹夹～", intro: "一只螃蟹，看起来很厉害的样子～", heal: true },
  pirate: { name: "海贼", hp: 2062, exp: 133, level: 8, atk: [66, 109], def: [23, 25], mag: [7, 12], regen: 27, catchable: false, cry: "打劫～", intro: "一个带着草帽的海贼～" },
  boxguard: { name: "海贼", hp: 2062, exp: 133, level: 8, atk: [66, 109], def: [23, 25], mag: [7, 12], regen: 27, catchable: false },
};

export const TALENTS = {
  wu: {
    lead: "西游天赋，可以大幅提升你！",
    names: ["兵器精通", "金甲战神", "法师克星", "拼命三郎", "嗜血", "坚韧"],
  },
  fa: {
    lead: "西游天赋，可以大幅提升你的实力！",
    names: ["法术精通", "生命守护", "战士克星", "怒发冲冠"],
  },
  qi: {
    lead: "西游天赋，可以大幅提升你的实力！",
    names: ["宠物训练", "火焰精通", "寒冰精通", "雷电精通", "全能之王", "致命聚焦", "聚精会神", "幻灵术", "清醒", "破绽聚焦", "跨服装甲"],
    rule: "============",
  },
};

export const SHOP_WEP = [
  ["风回雪舞剑", 3], ["混铁叉", 3], ["寒铁枪", 3], ["亮银枪", 1],
  ["木杖", 1], ["亮银叉", 1], ["杀威大棒", 1], ["断喉枪", 1],
];

export const SHOP_CATS = [
  ["all", "全部", 238],
  ["use", "消耗品", 59],
  ["wep", "兵器", 10],
  ["arm", "防具", 30],
  ["book", "书籍", 26],
  ["gemw", "兵器镶物", 1],
  ["gema", "防具镶物", 1],
  ["quest", "任务物品", 83],
  ["other", "其它", 28],
];

export const GUIDES = [
  {
    id: "lv",
    title: "【等级升级篇】幻想西游快速升级攻略！",
    pages: [
      "1—79级\n我们第一个看见的npc就是我们东海渔村的村长，他将开启我们的幻想西游路之旅，在村长那里就可以接我们丰富的主线任务，跟着任务提示进行任务可以快速升级（达到一定的等级还送玄冰套，仙魂套，师门武器），",
      "中途不能继续任务时，可以吃蟠桃，做任务，我们还设有蟠桃园练级区（蟠桃园在十字街头，往玄武大街上走5步，右一步，活动大厅的蟠桃仙子，先领取祝福，在进去刷怪就可以获得丰富的经验，和各类蟠桃，还有升级师门武器和仙魂装备需要的【神秘蟠桃】），我们还设有vip练级专场（福利→如意特权→★★★每日免费领取vip练级区祝福，如意毫毛可以在十字上一步→如意特权大使处获得）",
      "79-99级\n完成79级转职后可以继续升级到99级，这时候可以做主线任务，怪物猎人任务，地府抓鬼，地府每日，还有各种日常任务，可以在未接任务里查看，还可以使用各类蟠桃，两种【5亿经验卷轴】，〖5亿经验卷轴",
      "99-109级\n在阵营换取【天道飞升丹】(99级解封道具)完成飞升的玩家可以继续升级到109级，升级到100级后，可以去幻想大剧场看戏啦，不仅免费看戏，还有海量经验等你拿，需要到李白开通任务，然后十字上一步，左一步，下一步就到了），还有凝集天地宝物的【山河社稷图】，海量经验，银两，〖金豆〗等你拿（也是在李白那里开通任务，然后使用〖山河入场券〗，〖如意毫毛〗可以在福利→如意特权→兑换用〖山河入场券",
      "ps:到主线任务无法继续，需要达到一定等级才能继续时，记得刷各大副本，和蟠桃园，恶魔广场之类！这些都可以在【未接任务】里面差看到！\n著作权人:战神",
    ],
  },
  {
    id: "eq",
    title: "【武器装备篇】幻想西游武器装备宝典！",
    pages: [
      "师门武器\n【将军府】 主线送应龙戟(40)，在将军府凉亭白发老人（师门武器）可以50级，60级，75级，85级，89级师门武器（【神秘蟠桃】获得途径，活动大厅蟠桃园，完成活跃度有送，商城可以购买，冰晶可以兑换），95级武器在天宫接引仙子→【天宫奖励兑换升级】，99级武器在地府鬼门关升级，105级在武器将军府凉亭白发老人（师门武器）处升级，110级武器在乌鸡国→【乌鸡国奖励兑换升级】。",
      "【东海龙宫】 主线送五龙叉(40)，在龙宫正殿东海龙王敖广（师门武器）可以50级，60级，75级，85级，89级师门武器（【神秘蟠桃】获得途径，活动大厅蟠桃园，完成活跃度有送，商城可以购买，冰晶可以兑换），95级武器在天宫接引仙子→【天宫奖励兑换升级】，99级武器在地府鬼门关升级，105级武器在龙宫正殿东海龙王敖广（师门武器）处升级，110级武器在乌鸡国→【乌鸡国奖励兑换升级】。",
      "【方寸山】 主线送夸父棍(40），在方寸山瑶台菩提祖师（师门武器）可以50级，60级，75级，85级，89级师门武器（【神秘蟠桃】获得途径，活动大厅蟠桃园，完成活跃度有送，商城可以购买，冰晶可以兑换），95级武器在天宫接引仙子→【天宫奖励兑换升级】，99级武器在地府鬼门关升级，105级武器在方寸山瑶台菩提祖师（师门武器）处升级，110级武器在乌鸡国→【乌鸡国奖励兑换升级】。",
      "注：110级师门武器再次升级分2条路线（狂暴武器是目前版本【139】属性最好的师门武器)，一，可以在白虎大街李捕头狂暴锻造升级成125级狂暴武器，二，可以在乌鸡国→【乌鸡国奖励兑换升级】升级为115级。车迟国通天水府密室可以升级为120级和125级师门武器。",
      "师门套装\n47级〖仙魂套装〗，完成主线任务送一套\n58级★【仙魂套装】★，在开封广场升级\n79级【巨灵套装】，在天宫接引仙子→【天宫奖励兑换升级】\n85级【巨灵☆套装】，在天宫接引仙子→【天宫奖励兑换升级】\n90级【巨灵★套装】，在宝象国，上，上，北城门【宝象国奖励兑换升级】\n100级【☆巨灵套装☆】，在地府鬼门关【地府装备奖励升级兑换】",
      "105级【巨灵套装】，在宝象国，上，上，北城门【宝象国奖励兑换升级】\n110级【巨灵套装】，在乌鸡国乌子林庙祝（右:坤元街→右:东门处→右:官道→上:山脚→上:山坡→上:山道→右:乌子林）直接使用银两或在乌鸡广场【乌鸡国奖励兑换升级】\n115级【师门套装】，在车迟国中心广场【车迟国奖励兑换升级】\n120级【师门套装】，在车迟国中心广场【车迟国奖励兑换升级】",
      "120级【师门套装】，在车迟国中心广场【车迟国奖励兑换升级】\n135级【师门套装】，在车迟国中心广场【车迟国奖励兑换升级】",
    ],
  },
  {
    id: "fb",
    title: "【法宝坐骑篇】幻想西游法宝坐骑指南！",
    pages: [
      "法宝，坐骑\n初级法宝坐骑在各自阵营先锋指挥营地兑换升级，可兑换成仙界法宝【落宝金钱(1级)】，魔界法宝【打神金砖1级)】，仙界魔界通用坐骑【五爪金龙】\n2—10级法宝在轩辕坟小树林处升级\n11—15级高级法宝在【噩梦深渊】处升级\n【五爪金龙】在双龙桥可升级为【魔化五爪金龙(攻/魔/防/血)】109级（可在一级魔化五爪金龙时决定属性发展方向）",
      "【一级魔化五爪金龙(攻/魔/防/血)】115级\n【二级魔化五爪金龙(攻/魔/防/血)】115级\n【三级魔化五爪金龙(攻/魔/防/血)】115级\n【四级魔化五爪金龙(攻/魔/防/血)】120级",
    ],
  },
  {
    id: "marry",
    title: "【婚饰徽章篇】幻想西游婚饰徽章指引！",
    pages: [
      "婚戒，婚链\n初级婚饰在望南街→珠宝店→金不换处购买(婚饰元素加成比较多)\n然后分别在月下老人，天宫【天宫奖励兑换升级】，天宫披香宫（天宫，上，上，左）升级\n徽章\n在各个区域，可以使用副本材料，银两，声望兑换（徽章不可升级），还可以在金银山抽取徽章〖元素之王〗（传说）",
    ],
  },
  {
    id: "job",
    title: "【门派转职篇】幻想西游门派转职详解！",
    pages: [
      "39级,79级转职;39级,79级转职可以79级时一起做，根据任务提示领取转职任务，需要准备的材料【神秘蟠桃】x5，【雷晶】x3，蓝水晶三x5，红水晶三x5，黄宝石三x5，〖妖气石〗x9。几个梦魇的位置分别在冰晶塔上:塔门右:塔沿右:黑暗角落。月宫→上:篱笆小院→左:休息室。月宫→左:桂花林→上:月门→上:小路→上:广寒宫正殿→上:卧云轩\n99级转职\n需要材料阵营贡献值x688，〖灵石〗x388，在阵营阵地（双龙桥，从天宫大道传入）兑换【天道飞升丹】(99级解封道具)\n109级转职\n转职需要材料，善果x3，恶果x30，〖火眼〗x2，〖金睛〗x2，【勾魂】x8，【引魄】x8，【琉璃】x2，【烈焰火羽】x8，【逆鳞】x8，【灵晶】x8。\n池塘边：普陀山→上:小院→上:洞前广场→右:竹亭→上:紫竹林→紫竹林2.4→紫竹北林5.11→池塘边\n仙泉：十字下三步→右:望南街→右:曲江池→右:仙泉\n南海之滨：龙宫一直往左边走\n仙石涧：如意传送至【水帘洞天(困难)】\n瑶池：御花园上面\n九天伏魔阵：宝象国→左:西街→左:西街→左:西城门→上:云头桥→上:云头桥→左:山湾→上:碗子山→上:碗子山→左:野路→左:白骨岭→上:漯池\n119转职\n需要材料阵营贡献值x9688，〖灵石〗x5388，在阵营阵地兑换【渡厄丹(119)】(119级解封道具)\n",
    ],
  },
];

export const LETTER = [
  "幻想西游，时隔一年半，归来！\n感谢大家在沉寂日子里的陪伴！\n我一向不是一个准时得人，让各位久等了，\n抱歉！\n西游再度归来，时间太短，很多东西还没来得及去调试，抱歉！\n或许经过调试过后仍然有bug的出现，对此造成的困扰，抱歉！\n我或许不是做的最好的，不是做的最炫目的，但是我认为我还算是最用心的，最具有“良心”的！\n时隔多年，仍然不离不弃，从初中到社会，从懵懂少年到为人父为人母，",
  "当前，我还是单身?。\n人最重要的是什么？包括年少，包括回忆，包括逝去的青春，幻想西游，最初建设构架的目的便是~若干年、若干时间过后，还有个地方给我们曾经890万玩过这个游戏的“少年”一个回忆的地方，哪怕青丝变白发，西游，依旧有再梦的地方！\n你不离，我不弃~\n西游坎坷路，昔日少年时~",
];

export const TERMS = `【幻想西游】玩家服务条款
重要须知：请认真阅读,当您完成注册程序或点选同意菜单即表示完全同意所有服务条款并愿受其约束。
1、幻想西游有权在必要时修改服务条款，幻想西游服务条款一旦发生变动，将会在重要页面上提示修改内容。如果用户继续享用服务，则视为接受服务条款的变动。
2、用户需遵守中华人民共和国法律，不得利用本游戏进行（从事）危害国家安全、泄露国家秘密的行为，不得侵犯国家、社会、集体和公民的合法权益，不得利用本游戏制作、复制和传播非法信息。
3、凡利用游戏BUG或其他非法手段进行游戏的用户、发表煽动挑拨玩家情绪信息或辱骂他人的用户，或组织或参加及间接参加反对幻想西游或者对幻想西游的游戏运行构成威胁或者潜在威胁的社会团体或者任何组织，宣传其他游戏以及攻击幻想西游，组织参与建设或者注册使用盗版幻想西游的游戏，幻想西游有权对其帐号暂停权或永久停权。使用未经许可的第三方软件或修改游戏客户端的用户，幻想西游有权对其帐号暂停权或永久停权等一系列适当或必要的处罚措施。使用未经许可的第三方软件或修改游戏客户端的用户，帐号安全不受官方保护。
4、幻想西游官方不认可在非官方交易平台所产生的交易结果，玩家从非官方交易平台进行的虚拟道具以及游戏币不受官方保护。
5、发生下列情形之一时，幻想西游有权停止或中断游戏：
1) 幻想西游的游戏系统或互联网设备进行维护或保养施工；
2) 发生突发性的互联网设备故障；
3) 幻想西游所用的互联网通信设备由于不明原因停止，无法提供服务；
4) 由于不可抗力因素致使无法提供互联网游戏服务；
5) 相关政府机构的要求。
6、因网络通讯、其它突发因素、不可抗力因素等引起的用户数据丢失、错乱情况，幻想西游对用户本人或任何第三人均不负任何损害赔偿责任。
7、幻想西游有判定用户的行为是否符合幻想西游服务条款规定的最终解释权，如果用户违背了服务条款的规定，幻想西游有中断对其提供服务的权利。
祝各位玩家游戏愉快！`;

export const ROOMS = {};

function room(id, data) { ROOMS[id] = data; }

room("chief", {
  name: "村长家",
  desc: "这里是村长的住所，摆放得整整齐齐，井然有序！",
  npcs: [
    { id: "vendor", name: "杂货拍卖行" },
    { id: "jar", name: "村长的存钱罐" },
    { id: "chief", name: "村长（【万能仙果】兑换）", mark: true },
  ],
  exits: [{ dir: "上", to: "square", label: "渔村广场", key: "2" }],
});
room("square", {
  name: "渔村广场",
  desc: "不少渔民在这里晒竿捕网。",
  img: "yucun",
  npcs: [
    { id: "xiaolan", name: "小兰", mark: true },
    { id: "ruyi", name: "如意特权大使" },
    { id: "elder", name: "南极仙翁（师徒）" },
  ],
  exits: [
    { dir: "上", to: "market", label: "集市", key: "2" },
    { dir: "下", to: "chief", label: "村长家", key: "8" },
    { dir: "右", to: "hut", label: "渔舍", key: "6" },
  ],
});
room("market", {
  name: "集市",
  desc: "集市你要往哪儿走？",
  npcs: [{ id: "dabao", name: "大宝" }],
  exits: [
    { dir: "上", to: "gate", label: "村口", key: "2" },
    { dir: "下", to: "square", label: "渔村广场", key: "8" },
    { dir: "左", to: "shop", label: "杂货店", key: "4" },
  ],
});
room("shop", {
  name: "杂货店",
  desc: "",
  npcs: [{ id: "niang", name: "张二娘" }],
  exits: [
    { dir: "左", to: "secret", label: "隐秘的入口", key: "4" },
    { dir: "右", to: "market", label: "集市", key: "6" },
  ],
});
room("secret", {
  name: "隐秘的入口(危)",
  desc: "一个黑黢黢的入口",
  npcs: [],
  exits: [
    { dir: "下", to: "lane", label: "阴暗的小道", key: "8" },
    { dir: "右", to: "shop", label: "杂货店", key: "6" },
  ],
});
room("lane", {
  name: "阴暗的小道(危)",
  desc: "阴暗的小道你要往哪儿走？",
  npcs: [],
  exits: [
    { dir: "上", to: "secret", label: "隐秘的入口", key: "2" },
    { dir: "左", to: "warehouse", label: "秘密的仓库", key: "4" },
  ],
});
room("warehouse", {
  name: "秘密的仓库(危)",
  desc: "秘密的仓库你要往哪儿走？",
  npcs: [],
  exits: [{ dir: "右", to: "lane", label: "阴暗的小道", key: "6" }],
});
room("hut", {
  name: "渔舍",
  desc: "渔舍你要往哪儿走？",
  npcs: [{ id: "fisher", name: "强壮的渔夫" }],
  exits: [{ dir: "左", to: "square", label: "渔村广场", key: "4" }],
});
room("gate", {
  name: "村口",
  desc: "村口你要往哪儿走？",
  npcs: [{ id: "haisheng", name: "渔夫海生" }],
  exits: [
    { dir: "上", to: "b2_1", label: "沙滩(2,1)", key: "2" },
    { dir: "下", to: "market", label: "集市", key: "8" },
    { dir: "右", to: "dock", label: "码头（去长安）", key: "6" },
  ],
});

const beachWarn = "打架，一定要穿上最好的装备！想要返回渔村，使用物品里面的【回城卷】就行了！";
for (let x = 1; x <= 3; x++) {
  for (let y = 1; y <= 3; y++) {
    const id = `b${x}_${y}`;
    const exits = [];
    if (y < 3) exits.push({ dir: "上", to: `b${x}_${y + 1}`, label: `沙滩(${x},${y + 1})`, key: "2" });
    if (y > 1) exits.push({ dir: "下", to: `b${x}_${y - 1}`, label: `沙滩(${x},${y - 1})`, key: "8" });
    else exits.push({ dir: "下", to: "gate", label: "村口", key: "8" });
    if (x > 1) exits.push({ dir: "左", to: `b${x - 1}_${y}`, label: `沙滩(${x - 1},${y})`, key: "4" });
    if (x < 3) exits.push({ dir: "右", to: `b${x + 1}_${y}`, label: `沙滩(${x + 1},${y})`, key: "6" });
    const npcs = [];
    const mobs = [];
    if (x === 2 && y === 1) {
      npcs.push(
        { id: "redzhen", name: "进入【红水阵】" },
        { id: "icezhen", name: "进入【寒冰阵】" },
        { id: "crab", name: "螃蟹", img: "px" },
        { id: "jinao", name: "【金鳌岛】(阵营)", found: true },
      );
    }
    room(id, {
      name: `沙滩(${x},${y})`,
      desc: x === 2 && y === 1 ? `${beachWarn}\n沙滩(${x},${y})，往哪走呢？` : `沙滩(${x},${y})，往哪走呢？`,
      warn: x === 2 && y === 1,
      img: x === 2 && y === 1 ? "yucun2" : "",
      npcs, mobs, exits,
    });
  }
}

ROOMS.b2_2 = {
  name: "沙滩(2,2)(危)",
  desc: `${beachWarn}\n沙滩(2,2)，往哪走呢？`,
  warn: true,
  npcs: [
    { id: "crab", name: "螃蟹", img: "px" },
    { id: "crab", name: "螃蟹", img: "px" },
    { id: "crab", name: "螃蟹", img: "px" },
  ],
  exits: [
    { dir: "上", to: "c2_1", label: "潮水洞穴(2,1)", key: "2" },
    { dir: "下", to: "b2_1", label: "沙滩(2,1)", key: "8" },
    { dir: "左", to: "b1_2", label: "沙滩(1,2)", key: "4" },
  ],
};
room("c2_1", {
  name: "潮水洞穴(2,1)(危)",
  desc: "潮水洞穴(2,1)，往哪走呢？",
  npcs: [{ id: "cavecrab", name: "洞穴蟹", img: "px" }],
  exits: [
    { dir: "上", to: "c2_2", label: "潮水洞穴(2,2)", key: "2" },
    { dir: "下", to: "b2_2", label: "沙滩(2,2)", key: "8" },
    { dir: "左", to: "c1_1", label: "潮水洞穴(1,1)", key: "4" },
  ],
});
room("c2_2", {
  name: "潮水洞穴(2,2)(危)",
  desc: "潮水洞穴(2,2)，往哪走呢？",
  npcs: [{ id: "cavecrab", name: "洞穴蟹" }],
  exits: [
    { dir: "上", to: "c2_3", label: "潮水洞穴(2,3)", key: "2" },
    { dir: "下", to: "c2_1", label: "潮水洞穴(2,1)", key: "8" },
    { dir: "左", to: "c1_2", label: "潮水洞穴(1,2)", key: "4" },
  ],
});
room("c2_3", {
  name: "潮水洞穴(2,3)(危)",
  desc: "潮水洞穴(2,3)，往哪走呢？",
  npcs: [{ id: "cavecrab", name: "洞穴蟹" }],
  exits: [
    { dir: "下", to: "c2_2", label: "潮水洞穴(2,2)", key: "8" },
    { dir: "左", to: "c1_3", label: "潮水洞穴(1,3)", key: "4" },
    { dir: "右", to: "nest", label: "未知巢穴", key: "6" },
  ],
});
room("nest", {
  name: "未知巢穴(危)",
  desc: "未知巢穴，往哪走呢？",
  npcs: [{ id: "bigcrab", name: "【大螃蟹】" }],
  exits: [{ dir: "左", to: "c2_3", label: "潮水洞穴(2,3)", key: "4" }],
});
room("dock", {
  name: "码头（去长安）",
  desc: "码头（去长安）你要往哪儿走？",
  npcs: [{ id: "boat", name: "船夫（传送）" }],
  exits: [
    { dir: "左", to: "gate", label: "村口", key: "4" },
    { dir: "右", to: "coast11", label: "海岸(1,1)", key: "6" },
  ],
});
const COAST_PIRATES = {
  "1,1": 1, "1,2": 1, "1,3": 3,
  "2,1": 2, "2,2": 1, "2,3": 1,
  "3,1": 2, "3,2": 1, "3,3": 1,
};
const COAST_BOX = { "1,1": 1, "1,3": 2, "2,2": 3, "3,1": 4 };
for (let x = 1; x <= 3; x++) {
  for (let y = 1; y <= 3; y++) {
    const id = `coast${x}${y}`;
    const exits = [];
    if (y < 3) exits.push({ dir: "上", to: `coast${x}${y + 1}`, label: `海岸(${x},${y + 1})`, key: "2" });
    if (y > 1) exits.push({ dir: "下", to: `coast${x}${y - 1}`, label: `海岸(${x},${y - 1})`, key: "8" });
    if (x > 1) exits.push({ dir: "左", to: `coast${x - 1}${y}`, label: `海岸(${x - 1},${y})`, key: "4" });
    else if (y === 1) exits.push({ dir: "左", to: "dock", label: "码头（去长安）", key: "4" });
    if (x < 3) exits.push({ dir: "右", to: `coast${x + 1}${y}`, label: `海岸(${x + 1},${y})`, key: "6" });
    else if (y === 3) exits.push({ dir: "右", to: "tent", label: "营帐", key: "6" });
    const npcs = [];
    for (let i = 0; i < (COAST_PIRATES[`${x},${y}`] || 0); i++) npcs.push({ id: "pirate", name: "海贼" });
    room(id, {
      name: `海岸(${x},${y})(危)`,
      desc: `海岸(${x},${y})，往哪走呢？`,
      box: COAST_BOX[`${x},${y}`] || 0,
      npcs,
      exits,
    });
  }
}
room("tent", {
  name: "营帐(危)",
  desc: "海贼头子3分钟后将会刷新。",
  npcs: [{ id: "boss", name: "海贼头子" }],
  exits: [{ dir: "左", to: "coast33", label: "海岸(3,3)", key: "4" }],
});
room("c1_3", {
  name: "潮水洞穴(1,3)(危)",
  desc: "打架，一定要穿上最好的装备！想要返回渔村，使用物品里面的【回城卷】就行了！\n潮水洞穴(1,3)，往哪走呢？",
  warn: true,
  npcs: [
    { id: "cavecrab", name: "洞穴蟹" },
    { id: "turtle", name: "小海龟", img: "px" },
  ],
  exits: [
    { dir: "下", to: "c1_2", label: "潮水洞穴(1,2)", key: "8" },
    { dir: "右", to: "c2_3", label: "潮水洞穴(2,3)", key: "6" },
  ],
});
room("c1_1", {
  name: "潮水洞穴(1,1)(危)",
  desc: "潮水洞穴(1,1)，往哪走呢？",
  npcs: [{ id: "turtle", name: "小海龟", img: "px" }],
  exits: [
    { dir: "上", to: "c1_2", label: "潮水洞穴(1,2)", key: "2" },
    { dir: "右", to: "c2_1", label: "潮水洞穴(2,1)", key: "6" },
  ],
});
room("c1_2", {
  name: "潮水洞穴(1,2)(危)",
  desc: "打架，一定要穿上最好的装备！想要返回渔村，使用物品里面的【回城卷】就行了！\n潮水洞穴(1,2)，往哪走呢？",
  warn: true,
  npcs: [
    { id: "huanhuan", name: "小海龟欢欢" },
    { id: "cavecrab", name: "洞穴蟹" },
    { id: "turtle", name: "小海龟", img: "px" },
  ],
  exits: [
    { dir: "上", to: "c1_3", label: "潮水洞穴(1,3)", key: "2" },
    { dir: "下", to: "c1_1", label: "潮水洞穴(1,1)", key: "8" },
    { dir: "右", to: "c2_2", label: "潮水洞穴(2,2)", key: "6" },
  ],
});
room("cross", {
  name: "十字街头",
  desc: "十字街头。。这里人来人往好不热闹！",
  npcs: [
    { id: "furnace", name: "☆白嫖炼丹炉☆" },
    { id: "zhang", name: "张果老(开封传送)" },
    { id: "libai", name: "李白(国家传送)" },
    { id: "hunter", name: "〖活动〗怪物猎人" },
    { id: "trial", name: "〖活动〗试炼门童" },
    { id: "guess", name: "〖活动〗火热竞猜大使" },
    { id: "snow", name: "〖活动〗大雪使者" },
    { id: "artist", name: "〖活动〗污兮兮得艺术家(冰雪节)" },
    { id: "snowman", name: "【雪人大师】(冰雪节活动)" },
    { id: "elderice", name: "〖活动〗冰雪老人（冰雪节）" },
    { id: "vote", name: "【合区投票】" },
  ],
  exits: [
    { dir: "上", to: "xuanwu", label: "玄武大街", key: "2" },
    { dir: "下", to: "zhuque", label: "朱雀大街", key: "8" },
    { dir: "左", to: "baihu", label: "白虎大街", key: "4" },
    { dir: "右", to: "qinglong", label: "青龙大街", key: "6" },
  ],
});
room("xuanwu", {
  name: "玄武大街",
  desc: "这里是玄武大街，西面传来阵阵丝竹声。",
  npcs: [
    { id: "xuanju", name: "【玄武居】" },
    { id: "gatevip", name: "【如意传送门】" },
    { id: "ruyi", name: "如意特权大使" },
    { id: "goldgod", name: "〖活动〗金银山山神" },
    { id: "envoy", name: "国家大使(国家领地开通)" },
  ],
  exits: [
    { dir: "上", to: "xuanwu2", label: "玄武大街", key: "2" },
    { dir: "下", to: "cross", label: "十字街头", key: "8" },
    { dir: "左", to: "lefang", label: "长安乐坊", key: "4" },
    { dir: "右", to: "wuguan", label: "长安武馆", key: "6" },
  ],
});
room("lefang", {
  name: "长安乐坊(危)",
  desc: "这里是长安城一家有名的娱乐场所。",
  npcs: [
    { id: "marry", name: "招亲大使(与NPC结婚)" },
    { id: "gongsun", name: "公孙大娘(改变性别)" },
  ],
  exits: [
    { dir: "上", to: "dufang", label: "长安赌坊", key: "2" },
    { dir: "下", to: "theater", label: "幻想大剧场", key: "8" },
    { dir: "右", to: "xuanwu", label: "玄武大街", key: "6" },
  ],
});
room("dufang", {
  name: "长安赌坊",
  desc: "这里都是来来往往的赌客。",
  npcs: [{ id: "wheel", name: "大富翁轮盘" }],
  exits: [{ dir: "下", to: "lefang", label: "长安乐坊", key: "8" }],
});
for (const [id, name, back, backLabel] of [
  ["baihu", "白虎大街", "cross", "十字街头"],
  ["qinglong", "青龙大街", "cross", "十字街头"],
  ["xuanwu2", "玄武大街", "xuanwu", "玄武大街"],
  ["wuguan", "长安武馆", "xuanwu", "玄武大街"],
  ["theater", "幻想大剧场", "lefang", "长安乐坊"],
]) {
  room(id, {
    name,
    desc: `${name}，往哪走呢？`,
    npcs: [],
    exits: [{ dir: "下", to: back, label: backLabel, key: "8" }],
  });
}
room("wangnan", {
  name: "望南街(危)",
  desc: "从这里往东可以看到一个大丘陵。",
  npcs: [{ id: "donkey", name: "跑丢的小毛驴" }],
  exits: [
    { dir: "上", to: "wangnan", label: "望南街", key: "2" },
    { dir: "下", to: "wangnan", label: "望南街", key: "8" },
    { dir: "左", to: "jinshi", label: "进士场", key: "4" },
    { dir: "右", to: "shihuang", label: "始皇陵", key: "6" },
  ],
});
room("zhuque", {
  name: "朱雀大街",
  desc: "朱雀大街上商家众多，来往游人络绎不绝。",
  npcs: [
    { id: "zhuqueju", name: "【朱雀居】" },
    { id: "matshop", name: "【副本材料兑换处】" },
    { id: "jingpo", name: "【强化精魄奖励兑换】" },
    { id: "monk", name: "疥顶小僧" },
    { id: "duobao", name: "多宝道人【洞天福地】" },
    { id: "bounty", name: "西域商人（赏金）" },
    { id: "baby", name: "宝宝专员" },
  ],
  exits: [
    { dir: "上", to: "cross", label: "十字街头", key: "2" },
    { dir: "下", to: "zhuque2", label: "朱雀大街", key: "8" },
    { dir: "左", to: "pawn", label: "董记当铺", key: "4" },
    { dir: "右", to: "inn", label: "南城客栈", key: "6" },
  ],
});
room("zhuque2", {
  name: "朱雀大街",
  desc: "朱雀大街，往哪走呢？",
  npcs: [],
  exits: [{ dir: "上", to: "zhuque", label: "朱雀大街", key: "2" }],
});
room("inn", {
  name: "南城客栈(危)",
  desc: "几个跑堂小二来来回回招待着四方来客。",
  npcs: [{ id: "waiter", name: "店小二" }],
  exits: [
    { dir: "左", to: "zhuque", label: "朱雀大街", key: "4" },
    { dir: "右", to: "innroom", label: "客栈睡房", key: "6" },
  ],
});
room("innroom", {
  name: "客栈睡房(危)",
  desc: "客栈睡房，往哪走呢？",
  npcs: [
    { id: "sleep", name: "睡觉（10万银两）" },
    { id: "niuda", name: "牛大呼" },
    { id: "leader", name: "黑衣头领" },
    { id: "thug", name: "黑衣大汉" },
  ],
  exits: [{ dir: "左", to: "inn", label: "南城客栈", key: "4" }],
});
room("pawn", {
  name: "董记当铺",
  desc: "董记当铺，往哪走呢？",
  npcs: [],
  exits: [{ dir: "右", to: "zhuque", label: "朱雀大街", key: "6" }],
});
room("jinshi", {
  name: "进士场", desc: "进士场，往哪走呢？", npcs: [],
  exits: [{ dir: "右", to: "wangnan", label: "望南街", key: "6" }],
});
room("shihuang", {
  name: "始皇陵", desc: "始皇陵，往哪走呢？", npcs: [],
  exits: [{ dir: "左", to: "wangnan", label: "望南街", key: "4" }],
});

export const CITIES = ["朱紫国", "宝象国", "乌鸡国", "车迟国", "女儿国", "祭赛国"];
export const CITY_DAY = {
  宝象国: "周二", 乌鸡国: "周三", 车迟国: "周四", 女儿国: "周五", 祭赛国: "周六",
};

export const RANKS = [
  ["war", "国战资格排行榜"],
  ["atk", "玩家攻击榜"],
  ["mag", "玩家魔攻榜"],
  ["hp", "玩家生命榜"],
  ["def", "玩家防御榜"],
  ["iatk", "独立攻击榜"],
  ["charm", "迷人魅力榜"],
  ["php", "宠物生命榜"],
  ["patk", "宠物攻击榜"],
  ["pmag", "宠物魔攻榜"],
  ["pdef", "宠物防御榜"],
  ["pind", "宠物独立榜"],
  ["idef", "独立防御榜"],
  ["cup", "2026U17世界杯竞猜榜"],
];

export function expNeed(level) {
  const known = {
    1: 132, 2: 235, 3: 3413, 4: 975, 5: 400, 6: 3187, 7: 20000, 8: 20000,
    9: 12100, 10: 150000, 11: 150000,
    // 13级状态页是 4万4004。12级抬高，张二娘的 163000 经验才只升一级。
    12: 170000, 13: 44004,
  };
  if (known[level]) return known[level];
  return 200000;
}
function between(known, level) {
  const keys = Object.keys(known).map(Number).sort((a, b) => a - b);
  if (known[level]) return known[level];
  let lo = keys[0];
  let hi = keys[keys.length - 1];
  for (const k of keys) {
    if (k < level) lo = k;
    if (k > level) { hi = k; break; }
  }
  if (level > hi) return known[hi] + (level - hi) * (known[hi] - known[keys[keys.length - 2]]);
  if (level < lo) return known[lo];
  const span = hi - lo;
  return Math.round(known[lo] + ((known[hi] - known[lo]) * (level - lo)) / span);
}
export function maxHp(p) {
  const known = { 1: 92, 2: 147, 4: 297, 5: 391, 6: 498, 8: 752, 9: 898, 12: 1655, 13: 1873 };
  return between(known, p.level);
}
export function maxMp(p) {
  const known = { 1: 24, 2: 40, 4: 84, 5: 112, 6: 144, 8: 220, 9: 264, 12: 420, 13: 480 };
  return between(known, p.level);
}
export function carryMax(p) { return 21000 + (p.level - 1) * 1000; }
export function storeMax(p) { return 1075 + (p.level - 1) * 75; }

const BARE = {
  atkLo: { 1: 1, 2: 3, 4: 7, 6: 11, 9: 17, 12: 57, 13: 59 },
  atkHi: { 1: 7, 2: 14, 4: 28, 6: 43, 9: 64, 12: 118, 13: 128 },
  defLo: { 1: 1, 2: 3, 4: 6, 6: 10, 9: 16, 13: 122 },
  defHi: { 1: 1, 2: 3, 4: 7, 6: 11, 9: 17, 13: 124 },
  magLo: { 1: 0, 2: 1, 4: 3, 6: 5, 9: 8, 13: 31 },
  magHi: { 1: 1, 2: 3, 4: 6, 6: 9, 9: 13, 13: 39 },
};

export function equippedBonus(p) {
  const b = { atkLo: 0, atkHi: 0, defLo: 0, defHi: 0, magLo: 0, magHi: 0 };
  for (const slot of ["weapon", "head", "body", "feet", "wear", "wrist", "fabao"]) {
    const uid = p.equip && p.equip[slot];
    if (!uid) continue;
    const it = p.bag.find((x) => x.uid === uid);
    if (!it) continue;
    const d = ITEMS[it.id];
    b.atkLo += d.atkLo || 0;
    b.atkHi += d.atkHi || 0;
    b.defLo += d.defLo || 0;
    b.defHi += d.defHi || 0;
    b.magLo += d.magLo || 0;
    b.magHi += d.magHi || 0;
  }
  return b;
}
export function atkRange(p) {
  const b = equippedBonus(p);
  return [between(BARE.atkLo, p.level) + b.atkLo, between(BARE.atkHi, p.level) + b.atkHi, 0];
}
export function defRange(p) {
  const b = equippedBonus(p);
  return [between(BARE.defLo, p.level) + b.defLo, between(BARE.defHi, p.level) + b.defHi, 0];
}
export function magRange(p) {
  const b = equippedBonus(p);
  return [between(BARE.magLo, p.level) + b.magLo, between(BARE.magHi, p.level) + b.magHi, 0];
}

// 人打怪：攻击随机值 × (等级+4) / 4，再减去对方防御。4 级、9 级的上限和实测贴在一起。
export function playerHit(atk, level, def) {
  return Math.max(1, Math.floor(atk * (level + 4) / 4) - def);
}
// 怪打人：攻击² / (攻击+防御)。海贼、大螃蟹的出手落在这条上；螃蟹打出过 1，这条会给到 1 或 2。
export function monsterHit(atk, def) {
  const den = atk + def;
  if (den <= 0) return 1;
  return Math.max(1, Math.floor(atk * atk / den));
}

export const SUGGEST = ["浮云", "沉默羔羊", "聆听风雨", "小铃铛"];
