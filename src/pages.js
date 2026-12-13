import {
  ZONE, GIFT_BANNER, GIFT_BANNER_20, SLOGAN, ITEMS, ROOMS, TALENTS,
  SHOP_CATS, SHOP_WEP, GUIDES, LETTER, TERMS, CITIES, CITY_DAY, RANKS, SUGGEST,
  expNeed, maxHp, maxMp, carryMax, storeMax, atkRange, defRange, magRange,
} from "./content.js";
import { bagWeight, storeWeight, count } from "./logic.js";
import { a, esc, lines, backGame, backScene, clock } from "./render.js";

const NPC_NAME = {
  xiaolan: "小兰", ruyi: "如意特权大使", elder: "南极仙翁（师徒）",
  zhuqueju: "【朱雀居】", matshop: "【副本材料兑换处】", jingpo: "【强化精魄奖励兑换】",
  monk: "疥顶小僧", duobao: "多宝道人【洞天福地】", bounty: "西域商人（赏金）", baby: "宝宝专员",
  redzhen: "红水阵", icezhen: "寒冰阵", jinao: "金鳌岛",
  boss: "海贼头子",
};

const SKILL_PAGE = {
  slash: { name: "挥砍", body: "东海渔村强壮的渔夫多年的打猎心得<br/>造成20~25点额外伤害", rate: 2, weapon: "任意" },
  catch: { name: "捕捉", body: "", rate: 1, weapon: "任意" },
  wujin: {
    name: "无尽",
    body: "无尽风波<br/>风波叉法第一卷！<br/>特效：在PK战斗中造成超过物理攻击上限的0.5倍的额外伤害<br/>攻击1个目标，基础300点伤害，附加造成自身物理攻击上限0.3倍的额外伤害，消耗7点魔力",
    rate: 5, weapon: "叉",
  },
  fengbo: {
    name: "风波",
    body: "风波叉法<br/>攻击多个目标，基础伤害200点，附加造成自身物理攻击上限0.25倍的额外伤害，消耗10点魔力",
    rate: 4, weapon: "叉",
  },
};

export function renderView(s) {
  const v = s.view || "register";
  const fn = VIEWS[v] || VIEWS.scene;
  return fn(s);
}

function flash(s) {
  if (!s.flash || !s.flash.length) return "";
  return s.flash.map((x) => esc(x)).join("<br/>") + "<br/>";
}

function timeBlock(s) {
  const { hm, day } = clock();
  return `${a(s, "小Q报时", { op: "page", page: "clock" })}：<font color="#ff00ff">${esc(hm)}</font><br/><font color="#ff00ff">${esc(day)}</font><br/>`;
}

function sceneBar(s) {
  const p = s.player;
  const play = p.level >= 25
    ? a(s, "商城", { op: "page", page: "shop" })
    : "畅玩";
  const rows = [
    `${a(s, "拍卖市场", { op: "page", page: "auction" })}|${a(s, "基础操作屏蔽", { op: "page", page: "shield" })}<br/>`,
    `${a(s, "状态", { op: "page", page: "status" })}&nbsp;|&nbsp;${a(s, "物品", { op: "page", page: "bag" })}&nbsp;|&nbsp;${a(s, "未接", { op: "page", page: "unaccepted" })}&nbsp;|&nbsp;${play}<br/>`,
    `${a(s, "队伍", { op: "page", page: "team" })}&nbsp;|&nbsp;${a(s, "国家", { op: "page", page: "country" })}&nbsp;|&nbsp;${a(s, "聊天", { op: "page", page: "chat", arg: "pub" })}&nbsp;|&nbsp;${a(s, "宠物", { op: "page", page: "pet" })}<br/>`,
    `${a(s, "排行", { op: "page", page: "rank" })}&nbsp;|&nbsp;${a(s, `<font color="red">攻城</font>`, { op: "page", page: "siege" }, { raw: true })}&nbsp;|&nbsp;${a(s, "住宅", { op: "page", page: "house" })}&nbsp;|&nbsp;${a(s, "好友", { op: "page", page: "friend" })}<br/>`,
    `${a(s, "功能", { op: "page", page: "func" })}&nbsp;|&nbsp;${a(s, "修炼", { op: "page", page: "train" })}&nbsp;|&nbsp;${a(s, `<font color="teal">腾云</font>`, { op: "page", page: "fly" }, { raw: true })}&nbsp;|&nbsp;${a(s, `<font color="red">福利</font>`, { op: "page", page: "welfare" }, { raw: true })}<br/>`,
    `${a(s, "娱乐", { op: "page", page: "fun" })}&nbsp;|&nbsp;${a(s, "攻略", { op: "page", page: "guide" })}&nbsp;|&nbsp;${a(s, "宝宝", { op: "page", page: "baby" })}&nbsp;|&nbsp;${a(s, "天赋", { op: "page", page: "talent" })}<br/>`,
  ];
  if (p.shield && p.level >= 70) return "";
  return rows.join("");
}

function banner(s) {
  const p = s.player;
  if (!p.settings.scene) return "";
  const img = `<img src="/g1570_gth.img" alt="感叹号"/>`;
  const text = p.giftsClaimed ? GIFT_BANNER_20 : GIFT_BANNER;
  const line = `<font color="red">${img}${esc(text)}</font><br/>`;
  if (p.level >= 10 && !p.giftsClaimed) return `${line}${a(s, "领取", { op: "claim_banner" })}<br/>`;
  return line;
}

const VIEWS = {
  register(s) {
    const name = SUGGEST[s.suggest % SUGGEST.length];
    return `${flash(s)}欢迎进入《${esc(ZONE)}》，请先注册您的基本资料：<br/>
<form action="/reg" method="post">
名字：<input name="name" type="text" value="${esc(name)}" maxlength="6"/><br/>
性别：<select name="sex">
<option value="0" selected="selected">男</option>
<option value="1">女</option>
</select><br/>
<input name="submit" type="submit" value="注册"/></form><br/>`;
  },
  story(s) {
    const step = s.story || 0;
    const slides = [
      [`g1570`, "大唐年间，妖魔四起，无数百姓处于水深火热之中！", "天兵下凡"],
      [`g1570`, "十万天兵天将与众妖魔战斗的难解难分！", "五道杠,前来相助"],
      [`g1570`, "不断有英雄侠女从亿万百姓中脱颖而出，踏上降妖除魔的征程！", "开始征程"],
    ];
    if (step < 3) {
      const [alt, text, go] = slides[step];
      return `${s.player.settings.pic ? `<img src="/g1570_yucun.img" alt="${alt}"/><br/>` : ""}${esc(text)}<br/>
${a(s, go, { op: "story" })}<br/>
${esc(SLOGAN)}<br/>
${timeBlock(s)}
=================<br/>
${a(s, "修改密码", { op: "page", page: "pass" })}<br/>
<a href="http://wap.niuwap.com/">返回ZUIWAP平台</a><br/>`;
    }
    return `你正睡得昏昏沉沉中……<br/>
看到西牛贺州起了一阵怪风<br/>
你正想去查看……<br/>
突然，那阵怪风正在向你逼近，越来越近～越来越近...<br/>
你正想大声呼救……<br/>
哇哇！妖怪啊~<br/>
妖怪，既然落在你的手里，要杀要剐不用多说！<br/>
${a(s, "村民", { op: "story", step: "replay" })}<br/>
心想：刚才那是梦？可怎么会这么真实呢！<br/>
先不管这些了，还是先去村长家找村长吧。<br/>
请选择出口<br/>
${a(s, "左:村长家", { op: "story", step: "left" })}<br/>
${esc(SLOGAN)}<br/>
${timeBlock(s)}`;
  },
  notice(s) {
    const p = s.player;
    return `欢迎来到幻想西游&nbsp;3gyx.cn&nbsp;！<br/>
<font color="#ff00ff">您当前是VIP${p.vip}用户</font><br/>
${p.level}级${esc(p.title)}<br/>
系统优化公告，每日数据重置不再需要重新登录了。只需要保持在线3分钟就会系统自动重置数据，重新登陆不会再重置每日数据。<br/>
【诛仙套装开放升级】<br/>
天赋系统上线！<br/>
<font color="red">最新资讯</font><br/>
回馈有礼！只要每晚20:00-21:30之间在线游戏，即可免费领取一份专属西游礼包！<br/>
上线●西游乾坤锁○更好保护玩家账号安全！(功能菜单激活)<br/>
更多详情，查看首页更新公告！<br/><br/>
↓↓↓点击下方进入游戏↓↓↓<br/>
${a(s, `→→→<font color="red">&gt;&gt;&gt;&gt;&gt;进入游戏&lt;&lt;&lt;&lt;&lt;</font>←←←`, { op: "notice_ok" }, { raw: true })}<br/>
↑↑↑点击上方进入游戏↑↑↑<br/><br/>
<font color="#ff00ff">长期活动</font>:<br/><br/>
〖活动〗金银山寻宝:可以获得〖幸运宝石〗、〖至尊仙丹(暴击)〗、〖至尊仙丹(闪避)〗、〖50万夫妻声望卷轴〗、〖10法宝经验卷轴〗等等稀有道具！&gt;&gt;&gt;玄武大街&gt;&gt;&gt;〖活动〗金银山山神<br/>
〖活动〗怪物猎人来袭！想要升级更快乐，那就完成怪物猎人的悬赏吧！&gt;&gt;&gt;各城镇中心&gt;&gt;&gt;怪物猎人<br/>
〖活动〗蟠桃园历险！蟠桃仙女处领取蟠桃园祝福，进去蟠桃园历险，可以获得海量蟠桃！&gt;&gt;&gt;活动大厅&gt;&gt;&gt;蟠桃仙子<br/><br/>
===========<br/>
点击上方<font color="red">进入游戏</font><br/>
否则会一直弹出<br/>
===========<br/>
${a(s, "返回村长家", { op: "notice_ok" })}<br/>
${a(s, "返回游戏", { op: "notice_ok" })}<br/>`;
  },
  scene(s) {
    const p = s.player;
    if (p.level >= 10 && !p.sawLv10) {
      return `再次欢迎来到幻想西游(http://3gyx.cn)，你现在已经达到10级了，开启新的装备栏(【法宝】)，快点击状态—装备看看吧！<br/>
${a(s, "继续", { op: "lv10_ok" })}<br/>`;
    }
    const room = ROOMS[p.room] || ROOMS.chief;
    let top = flash(s);
    if (!p.starterShown) {
      top += "得到新手礼包（1级）x1<br/>得到【小蟠桃】x3<br/>";
      p.starterShown = true;
    }
    if (p.settings.scene) {
      top += `系统公告:<font color="red">游戏内无WAP币商城或私下通过微信、支付宝等充值，欢迎举报。</font><br/>`;
    }
    top += banner(s);
    let body = `${esc(room.name)}${a(s, "未接", { op: "page", page: "unaccepted" })}|${a(s, "任务", { op: "page", page: "tasks" })}|${a(s, "刷新", { op: "page", page: "scene" }, { key: "5" })}<br/>`;
    if (p.settings.pic && room.img) body += `<img src="/g1570_${esc(room.img)}.img" alt="${esc(room.name)}"/><br/>`;
    const npcs = (room.npcs || []).slice();
    if (room.box && p.quests.cargo === "have" && (p.quests.boxes || 0) === room.box - 1) {
      npcs.unshift({ id: "box", name: "？宝箱" });
    }
    for (const n of npcs) {
      if (n.found) body += "发现新区域<br/>";
      if (n.seen) body += `你看到:${a(s, n.name, { op: "npc", id: n.id })}<br/>`;
      else {
        const mark = n.mark ? `<img src="/g1570_gth.img" alt="！"/>` : "";
        const img = n.img && p.settings.pic ? `<img src="/g1570_px.img" alt="${esc(n.name)}"/>` : "";
        body += `${mark}${img}${a(s, n.name, { op: "npc", id: n.id })}<br/>`;
      }
    }
    body += `请选择出口&nbsp;<br/>`;
    for (const e of room.exits) {
      body += `${a(s, `${e.dir}:${e.label}`, { op: "move", to: e.to }, { key: e.key })}<br/>`;
    }
    body += `---更多操作---<br/>${a(s, "查看地图(0)", { op: "page", page: "map" })}&nbsp;|&nbsp;${a(s, "快速回城", { op: "town" })}<br/>`;
    if (room.warn) body += `<font color="red">${esc(room.desc.split("\n")[0])}</font><br/>${esc(room.desc.split("\n")[1] || "")}<br/>`;
    else if (room.desc) body += `${lines(room.desc)}<br/>`;
    body += sceneBar(s);
    body += `---------------------<br/>${a(s, `<font color="#ff00ff">游戏首页</font>`, { op: "home" }, { raw: true })}|<a href="https://3gqq.cn">家园社区</a><br/>`;
    body += timeBlock(s);
    return top + body;
  },
  portal(s) {
    const n = s.counts || { reg: 0, login: 0, online: 0 };
    return `${flash(s)}欢迎来到幻想西游<br/><br/>
${a(s, "进入游戏", { op: "enter" })}<br/>
${a(s, "进入论坛", { op: "page", page: "community" })}<br/>
-------------<br/>
欢迎加入西游坎坷路昔日少年时，<br/>
切换帐号登录|${a(s, "家园社区", { op: "page", page: "community" })}<br/>
${a(s, "★★★告广大玩家书★★★", { op: "page", page: "letter", arg: 0 })}<br/>
==========<br/>
注册量${n.reg}<br/>
登陆量${n.login}<br/>
当前共有${n.online}位玩家在线<br/>
-------------<br/>
${a(s, "【幻想西游玩家服务条款】", { op: "page", page: "terms" })}<br/>
${esc(SLOGAN)}<br/>
${timeBlock(s)}
=================<br/>
${a(s, "修改密码", { op: "page", page: "pass" })}<br/>
<a href="http://wap.niuwap.com/">返回ZUIWAP平台</a><br/>`;
  },
  letter(s) {
    const i = Number(s.arg) || 0;
    const text = LETTER[i] || LETTER[0];
    if (i < LETTER.length - 1) return `${lines(text)}<br/>${a(s, "继续", { op: "page", page: "letter", arg: i + 1 })}<br/>`;
    return `${lines(text)}<br/>${a(s, "返回游戏", { op: "enter" })}<br/>${a(s, "返回场景", { op: "page", page: "scene" })}<br/>`;
  },
  terms() { return `${lines(TERMS)}<br/>`; },
  community(s) {
    return `家园社区<br/>${backScene(s)}`;
  },
  pass(s) {
    return `${flash(s)}修改密码<br/>
<form action="/act" method="post">
<input type="hidden" name="op" value="pass"/>
新密码<input name="pw" type="password" maxlength="30"/><br/>
<input type="submit" value="确定"/></form><br/>
${a(s, "返回游戏", { op: "enter" })}<br/>`;
  },
  clock(s) {
    const { hm, day } = clock();
    return `小Q报时：<font color="#ff00ff">${esc(hm)}</font><br/><font color="#ff00ff">${esc(day)}</font><br/>${backGame(s)}`;
  },
  func(s) {
    const p = s.player;
    const top = `${flash(s)}${a(s, "排行", { op: "page", page: "rank" })}|${a(s, "队伍", { op: "page", page: "team" })}|${a(s, "黑名", { op: "page", page: "black" })}<br/>
${a(s, "国家", { op: "page", page: "country" })}|${a(s, "物品", { op: "page", page: "bag" })}|${a(s, "宠物", { op: "page", page: "pet" })}<br/>
${a(s, "任务", { op: "page", page: "tasks" })}|${a(s, "状态", { op: "page", page: "status" })}|${a(s, "退出登录", { op: "logout" })}<br/>
${a(s, "存储数据", { op: "save" })}|&nbsp;${a(s, "显示", { op: "page", page: "display" })}<br/>
${a(s, "二级密码：西游乾坤锁", { op: "page", page: "qkl" })}<br/>
${a(s, "关闭页面聊天信息显示", { op: "chat_flag", on: "0" })}<br/>
${a(s, "打开页面聊天信息显示", { op: "chat_flag", on: "1" })}<br/>`;
    const gift = p.settings.rejectGift
      ? `物品接受开关：${a(s, "接受赠送", { op: "gift_flag", reject: "0" })}<br/>`
      : `物品接受开关：${a(s, "拒收赠送", { op: "gift_flag", reject: "1" })}<br/>`;
    return `${top}${gift}=============<br/>
${a(s, "手机号码", { op: "page", page: "phone" })}<br/>
${backGame(s)}`;
  },
  saved(s) { return `${flash(s)}${a(s, "返回上级", { op: "page", page: "func" })}<br/>${backGame(s)}`; },
  gift_result(s) { return `${flash(s)}${backGame(s)}${a(s, "返回场景", { op: "page", page: "scene" })}<br/>`; },
  display(s) {
    const st = s.player.settings;
    const row = (label, key) => `${label} ${a(s, st[key] ? "关闭" : "开启", { op: "toggle", key, back: "display" })}<br/>`;
    return `${row("显示图片", "pic")}${row("公共信息", "pub")}${row("国家信息", "country")}${row("私聊信息", "pm")}${row("游戏公告(场景中)", "scene")}${row("游戏公告(战斗中)", "battle")}
<form action="/act" method="post">
<input type="hidden" name="op" value="display_save"/>
保留最后发送信息：<select name="keep">
<option value="1"${st.keep ? " selected=\"selected\"" : ""}>保留</option>
<option value="0"${st.keep ? "" : " selected=\"selected\""}>不保留</option>
</select><br/>
显示信息条数(1~20)：<input name="msg" type="text" value="${st.msgCount}" maxlength="2"/><br/>
每页列表行数(1~40)：<input name="list" type="text" value="${st.listSize}" maxlength="2"/><br/>
<input type="submit" value="设置"/></form><br/>
${a(s, "返回上级", { op: "page", page: "func" })}<br/>${backGame(s)}`;
  },
  black(s) {
    const p = s.player;
    let list = "目前没有黑名单<br/>";
    if (p.blacklist.length) {
      list = p.blacklist.map((n) => `${esc(n)} ${a(s, "删除", { op: "black_del", name: n })}`).join("<br/>") + "<br/>";
    }
    return `${list}<form action="/act" method="post"><input type="hidden" name="op" value="black_add"/>名字<input name="name" maxlength="6"/> <input type="submit" value="拉黑"/></form><br/>
${a(s, "返回聊天频道", { op: "page", page: "chat" })}<br/>${backGame(s)}`;
  },
  qkl(s) {
    return `&gt;西游乾坤锁&lt;<br/>
启用后登录游戏需要再次输入乾坤锁密码才能进行游戏，更好保证账号安全！<br/>
${a(s, "●开启乾坤锁○", { op: "qkl_on" })}<br/>
==================<br/>
PS:为了您的账号安全，请不要使用同游戏登录密码雷同，您的生日日期/手机号码等容易被盗取测试的密码！<br/>
请务必牢记密码，找回密码是收费的！（因为太多人不记密码，老是找回）<br/>
===================<br/>
${backScene(s)}`;
  },
  qkl_set(s) {
    return `${flash(s)}西游乾坤锁<br/>
<form action="/act" method="post"><input type="hidden" name="op" value="qkl_set"/>
密码<input name="neu" type="password" maxlength="30"/><br/>
<input type="submit" value="确定"/></form><br/>${backScene(s)}`;
  },
  qkl_ask(s) {
    return `${flash(s)}请输入西游乾坤锁密码<br/>
<form action="/act" method="post"><input type="hidden" name="op" value="qkl_check"/>
密码<input name="pw" type="password" maxlength="30"/><br/>
<input type="submit" value="确定"/></form><br/>`;
  },
  phone(s) {
    const tel = s.player.phone;
    return `<form action="/act" method="post"><input type="hidden" name="op" value="phone"/>
填写你的手机号码<input name="tel" type="text" maxlength="11"${tel ? ` value="${esc(tel)}"` : ""}/><br/>
<input type="submit" value="确定"/></form><br/>
${a(s, "返回", { op: "page", page: "func" })}<br/>`;
  },
  status(s) {
    const p = s.player;
    const [al, ah, ab] = atkRange(p);
    const [dl, dh, db] = defRange(p);
    const [ml, mh, mb] = magRange(p);
    const sex = p.sex === "1" || p.sex === 1 ? "女" : "男";
    return `${flash(s)}昵称:${esc(p.name)}(${sex})${a(s, "修改", { op: "page", page: "rename" })}<br/>
ID:${p.id}<br/><br/><br/>
头衔:${esc(p.title)}<br/><br/>
==================<br/>
${a(s, "祝福状态", { op: "page", page: "bless" })}<br/>
等级:${p.level}<br/>
杀戮:${p.kill ? "开" : "关"}/${a(s, p.kill ? "关" : "开", { op: "kill" })}<br/>
HP:${p.hp}/${maxHp(p)}<br/>
MP:${p.mp}/${maxMp(p)}<br/>
攻击:${al}-${ah}(+${ab})<br/>
防御:${dl}-${dh}(+${db})<br/>
魔攻:${ml}-${mh}(+${mb})<br/>
${p.equip.weapon ? `手持:${esc(ITEMS[p.bag.find((x) => x.uid === p.equip.weapon)?.id]?.name || "")}<br/>` : ""}
<font color="#FF0000">EXP:${p.exp}</font>点/<font color="#0000FF">${expNeed(p.level)}点</font><br/>
攻击元素:冰+3&nbsp;火+3&nbsp;雷+3<br/>
防御元素:冰+5&nbsp;火+5&nbsp;雷+5<br/>
说说:${esc(p.sign)}${a(s, "修改", { op: "page", page: "sign" })}<br/>
收集灵魂:${p.soul}<br/>
${a(s, "技能", { op: "page", page: "skill" })}&nbsp;|&nbsp;${a(s, "装备", { op: "page", page: "equip" })}&nbsp;|&nbsp;${a(s, "物品", { op: "page", page: "bag" })}&nbsp;|&nbsp;${a(s, "成就", { op: "page", page: "achieve" })}<br/>
${a(s, "金丹", { op: "page", page: "jindan" })}&nbsp;|&nbsp;${a(s, "好友", { op: "page", page: "friend" })}&nbsp;|&nbsp;${a(s, "声望", { op: "page", page: "fame" })}&nbsp;|&nbsp;${a(s, "命石", { op: "page", page: "stone" })}<br/>
------------------------------<br/>
共同创造精彩游戏<br/>
------------------------------<br/>
${backGame(s)}`;
  },
  rename(s) {
    return `${flash(s)}<form action="/act" method="post"><input type="hidden" name="op" value="rename"/>
名字<input name="name" maxlength="6" value="${esc(s.player.name)}"/><br/>
<input type="submit" value="修改"/></form><br/>${a(s, "返回", { op: "page", page: "status" })}<br/>`;
  },
  sign(s) {
    return `<form action="/act" method="post"><input type="hidden" name="op" value="sign"/>
说说<input name="sign" maxlength="40" value="${esc(s.player.sign)}"/><br/>
<input type="submit" value="修改"/></form><br/>${a(s, "返回", { op: "page", page: "status" })}<br/>`;
  },
  bless(s) {
    return `当前拥有祝福状态如下:<br/>================<br/>${a(s, "返回上一级", { op: "page", page: "status" })}<br/>${backGame(s)}`;
  },
  skill(s) {
    const skills = s.player.skills || [];
    if (!skills.length) {
      return `[我的技能]<br/>你还没有学会任何技能<br/>----------<br/>${a(s, "我的状态", { op: "page", page: "status" })}<br/>${backGame(s)}`;
    }
    const cur = skills.includes(s.arg) ? s.arg : (s.player.skillDefault && skills.includes(s.player.skillDefault) ? s.player.skillDefault : skills[0]);
    const info = SKILL_PAGE[cur] || { name: cur, body: "", rate: 1, weapon: "任意" };
    const def = s.player.skillDefault === cur ? "(默认)" : "";
    const mark = s.player.skillDefault === cur
      ? `${a(s, "撤消默认", { op: "skill_default", id: "" })} 废除`
      : `${a(s, "设为默认", { op: "skill_default", id: cur })} 废除`;
    let body = `[我的技能]<br/>${info.name}${def}<br/>`;
    if (info.body) body += `${info.body}<br/>`;
    body += `技能等级:1<br/>伤害系数:${info.rate}<br/>兵器类型:${info.weapon}<br/>技能熟练度:0<br/>`;
    body += `=====================<br/>${mark}<br/>自创新技能<br/>----------<br/>`;
    skills.forEach((id, i) => {
      const name = (SKILL_PAGE[id] || { name: id }).name;
      const tag = s.player.skillDefault === id ? "(默认)" : "";
      body += `${a(s, `${i + 1}.${name}(1)${tag}`, { op: "page", page: "skill", arg: id })}<br/>`;
    });
    body += `----------<br/>${a(s, "我的状态", { op: "page", page: "status" })}<br/>${backGame(s)}`;
    return body;
  },
  equip(s) {
    const p = s.player;
    const slot = (key, label) => {
      const uid = p.equip[key];
      const row = uid && p.bag.find((x) => x.uid === uid);
      if (!row) return `${label}:${a(s, "使用", { op: "page", page: "bag" })}<br/>`;
      return `${label}:${esc(ITEMS[row.id].name)}&nbsp;&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;&nbsp;${a(s, "卸下", { op: "unequip", slot: key })}<br/>`;
    };
    return `[我的装备]<br/>${flash(s)}${slot("weapon", "兵器")}${slot("body", "身穿")}${slot("head", "头戴")}${slot("feet", "脚穿")}${slot("wear", "佩戴")}${slot("wrist", "手饰")}${p.level >= 10 ? slot("fabao", "法宝") : ""}徽章:${a(s, "使用", { op: "page", page: "bag" })}<br/>国家荣耀石:${a(s, "使用", { op: "page", page: "bag" })}<br/>阵营灵气石:${a(s, "使用", { op: "page", page: "bag" })}<br/>混元灵魂石:${a(s, "使用", { op: "page", page: "bag" })}<br/>----------<br/>精炼等级：[白][白][白][白]<br/>----------<br/>${a(s, "我的状态", { op: "page", page: "status" })}<br/>${a(s, "我的物品", { op: "page", page: "bag" })}<br/>${backGame(s)}`;
  },
  achieve(s) {
    return `--成就首页--<br/>在这里可以查看到各种可达成成就<br/>============<br/>
${a(s, "角色", { op: "page", page: "achieve" })}|${a(s, "属性", { op: "page", page: "achieve" })}|${a(s, "活动", { op: "page", page: "achieve" })}<br/>
${a(s, "装备", { op: "page", page: "achieve" })}|${a(s, "国家", { op: "page", page: "achieve" })}|${a(s, "强化", { op: "page", page: "achieve" })}<br/>
${a(s, "修炼", { op: "page", page: "achieve" })}|${a(s, "宠物", { op: "page", page: "achieve" })}|${a(s, "成长", { op: "page", page: "achieve" })}<br/>
============<br/>${a(s, "返回上一级", { op: "page", page: "status" })}<br/>${backGame(s)}`;
  },
  fame(s) { return `现有声望如下：${a(s, "获取声望", { op: "page", page: "fame" })}<br/>============<br/>${a(s, "返回上一级", { op: "page", page: "status" })}<br/>${backGame(s)}`; },
  stone(s) {
    if (s.player.level < 55) return `55级以上玩家才开放命石！<br/>${a(s, "返回上一级", { op: "page", page: "status" })}<br/>${backGame(s)}`;
    return `命石<br/>${a(s, "返回上一级", { op: "page", page: "status" })}<br/>${backGame(s)}`;
  },
  bag(s) {
    const p = s.player;
    const cat = typeof s.arg === "string" ? s.arg : "";
    const cats = [["装备", "装备"], ["镶物", "镶物"], ["药", "药品"], ["书籍", "书籍"], ["任务", "任务"], ["其它", "其它"]];
    let tabs = `${a(s, "装备", { op: "bagcat", cat: "装备" })} | ${a(s, "镶物", { op: "bagcat", cat: "镶物" })} | ${a(s, "药品", { op: "bagcat", cat: "药" })} <br/>`;
    tabs += `${a(s, "书籍", { op: "bagcat", cat: "书籍" })} | ${a(s, "任务", { op: "bagcat", cat: "任务" })} | ${a(s, "其它", { op: "bagcat", cat: "其它" })}<br/>`;
    const rows = p.bag.filter((x) => !cat || ITEMS[x.id].cat === cat || (cat === "药品" && ITEMS[x.id].cat === "药"));
    const kw = cat && !cats.some((c) => c[0] === cat) ? cat : "";
    const shown = kw ? p.bag.filter((x) => ITEMS[x.id].name.includes(kw)) : rows;
    let list = "你身上有物品:<br/>";
    if (!shown.length) list += "空<br/>";
    shown.forEach((row, i) => {
      const name = `${i + 1}.${ITEMS[row.id].name}x${row.n}`;
      list += `${a(s, name, { op: "page", page: "item", arg: row.uid })} ${a(s, "使用", { op: "use", uid: row.uid })}<br/>`;
    });
    return `${flash(s)}银两:${p.silver}两<br/>负重:${bagWeight(p)}/${carryMax(p)}<br/>仓库:${storeWeight(p)}/${storeMax(p)}<br/>
${tabs}
<form action="/act" method="post"><input type="hidden" name="op" value="search"/>
<input name="kw" type="text"/><br/><input type="submit" value="物品搜索"/></form>
${list}
${a(s, "挂牌物品列表", { op: "page", page: "auction_mine" })}<br/>
----------<br/>
${a(s, "我的装备", { op: "page", page: "equip" })}<br/>
${a(s, "我的状态", { op: "page", page: "status" })}<br/>
${a(s, "仓库", { op: "page", page: "store" })}<br/>
${backGame(s)}`;
  },
  item(s) {
    const p = s.player;
    const row = p.bag.find((x) => x.uid === Number(s.arg));
    if (!row) return `没有这件物品。<br/>${a(s, "返回", { op: "page", page: "bag" })}<br/>`;
    const d = ITEMS[row.id];
    const act = d.slot
      ? a(s, "装备", { op: "equip", uid: row.uid })
      : a(s, "使用", { op: "use", uid: row.uid });
    let stat = "";
    if (d.kind) stat += `道具类别:${esc(d.kind)}<br/>`;
    if (d.blurb) stat += `${esc(d.blurb)}<br/>`;
    if (d.atkLo || d.atkHi) stat += `攻击:${d.atkLo || 0}-${d.atkHi || 0}(+0)<br/>`;
    if (d.defLo || d.defHi) stat += `防御:${d.defLo || 0}-${d.defHi || 0}(+0)<br/>`;
    if (d.magLo || d.magHi) stat += `魔攻:${d.magLo || 0}-${d.magHi || 0}(+0)<br/>`;
    if (d.effect) stat += `${esc(d.effect)}<br/>`;
    if (d.need) stat += `需要等级${d.need}级<br/>`;
    if (d.kind) stat += `重量:${d.w}<br/>`;
    return `[我的物品]<br/>${esc(d.name)}<br/>${act}<br/>${stat}${a(s, "返回列表", { op: "page", page: "bag" })}<br/>${a(s, "我的装备", { op: "page", page: "equip" })}<br/>${backGame(s)}`;
  },
  store(s) {
    const p = s.player;
    let list = p.store.length ? "" : "仓库是空的。<br/>";
    p.store.forEach((row) => {
      list += `${esc(ITEMS[row.id].name)}x${row.n} ${a(s, "取出", { op: "wh_out", uid: row.uid })}<br/>`;
    });
    return `仓库:${storeWeight(p)}/${storeMax(p)}<br/>${list}${a(s, "返回", { op: "page", page: "bag" })}<br/>`;
  },
  tasks(s) {
    const q = s.player.quests;
    const list = [];
    if (q.worry === "have") list.push("村长的担心");
    if (q.crab === "have") list.push("螃蟹泛滥");
    if (q.turtle === "have" || q.turtle === "found") list.push("走丢的小海龟(支)");
    if (q.donkey === "have") list.push("跑丢的小毛驴");
    if (q.claw === "have") list.push("收集蟹钳");
    if (q.train === "cave") list.push("洞穴蟹");
    if (q.train === "big") list.push("大螃蟹");
    if (q.train === "leave" || q.train === "city") list.push("离开前夕");
    if (q.cargo === "have") list.push("宝箱");
    if (q.coast === "have") list.push("海岸危机(支)");
    let body = "[我的任务]<br/>";
    if (!list.length) body += "你还没有接受任何任务<br/>";
    list.forEach((name, i) => {
      body += `${a(s, `${i + 1}.${name}(新)`, { op: "page", page: "task", arg: name })}<br/>`;
    });
    return `${body}----------<br/>${backGame(s)}`;
  },
  task(s) {
    const name = s.arg || "";
    const p = s.player;
    if (name.includes("海龟")) {
      return `[我的任务]<br/>走丢的小海龟(支)<br/>东海渔村<br/>
小兰：我心爱的小海龟欢欢不知跑哪里去了，帮我找回来我就教你如何捕捉宠物。(小海龟在潮水洞穴1,2，找到小海龟后可以使用回城卷回到这里)<br/>
${a(s, "返回任务列表", { op: "page", page: "tasks" })}<br/>${backGame(s)}`;
    }
    if (name.includes("毛驴")) {
      return `[我的任务]<br/>跑丢的小毛驴<br/>
张国老：小兄弟，我的小毛驴跑丢了，能帮我找回来吗？（跑丢的小毛驴在望南街）<br/>
${a(s, "返回任务列表", { op: "page", page: "tasks" })}<br/>${backGame(s)}`;
    }
    if (name.includes("海岸")) {
      return `[我的任务]<br/>海岸危机(支)<br/>
大宝：码头那里的海岸边经常会出现一些海贼，去给他们点颜色看看<br/>
海贼x10,已完成x${p.quests.pirates || 0};<br/>
${a(s, "返回任务列表", { op: "page", page: "tasks" })}<br/>----------<br/>${backGame(s)}`;
    }
    if (name.includes("宝箱")) {
      return `[我的任务]<br/>宝箱<br/>
张二娘：我存放在码头仓库的四箱货物被海岸上的海贼给偷去了，希望你能帮忙找回来(请按照顺序进行1.1，1.3，2.2，3.1)<br/>
宝箱x4,已完成x${p.quests.boxes || 0};<br/>
${a(s, "返回任务列表", { op: "page", page: "tasks" })}<br/>----------<br/>${backGame(s)}`;
    }
    if (name.startsWith("螃蟹") || name === "螃蟹泛滥") {
      return `[我的任务]<br/>螃蟹泛滥(新)<br/>东海渔村<br/>
<font color="red">【一直往上到沙滩杀掉螃蟹x4后使用【回城卷】返回村长家跟村长说话】</font>村长：是这样的，村外出现一些奇怪的螃蟹，具有很强的攻击性，希望你去杀掉一些。(温馨提示：请先打开背包里面的新手礼包，把装备戴上，这样杀螃蟹会轻松很多(⊙o⊙)噢)<br/>
螃蟹x4,已完成x${p.quests.crabs};<br/>
${a(s, "返回任务列表", { op: "page", page: "tasks" })}<br/>----------<br/>${backGame(s)}`;
    }
    return `[我的任务]<br/>${esc(name)}(新)<br/>东海渔村<br/>村长在找你。<br/>${a(s, "返回任务列表", { op: "page", page: "tasks" })}<br/>${backGame(s)}`;
  },
  unaccepted(s) {
    const kind = s.arg && s.arg !== "unaccepted" ? s.arg : "";
    const head = kind ? `${esc(kind)}<br/>` : "";
    const inn = ["leave", "city", "waiter"].includes(s.player.quests.train)
      ? `${a(s, "【主】南城客栈", { op: "page", page: "innquest" })}<br/>`
      : "";
    return `${head}当前的可接任务有：<br/>${inn}=====================<br/>=====================<br/>
${a(s, "支线", { op: "page", page: "unaccepted", arg: "支线" })}|${a(s, "关键", { op: "page", page: "unaccepted", arg: "关键" })}|${a(s, "副本", { op: "page", page: "unaccepted", arg: "副本" })}|${a(s, "每日", { op: "page", page: "unaccepted", arg: "每日" })}|${a(s, "赏金", { op: "page", page: "unaccepted", arg: "赏金" })}<br/>
=====================<br/>
${a(s, "【查看已接任务】", { op: "page", page: "tasks" })}<br/>
=====================<br/>${backScene(s)}`;
  },
  chat(s) {
    const ch = s.arg || "pub";
    const p = s.player;
    const labels = { pub: "玩家", country: "国家", pm: "私聊" };
    const tabs = ["pub", "country", "pm"].map((k) => k === ch ? labels[k] : a(s, labels[k], { op: "page", page: "chat", arg: k })).join(" ");
    const hint = ch === "pub" ? "请输入你要广播的公共聊天内容" : ch === "country" ? "请输入你要广播的国家聊天内容" : "请输入私聊内容";
    const recent = (s.world.chat || []).filter((m) => m.channel === ch).slice(-p.settings.msgCount);
    const log = p.settings.chatOn ? recent.map((m) => `${esc(m.who)}:${esc(m.text)}`).join("<br/>") : "";
    return `[聊天频道]<br/>${tabs}<br/>${hint}<br/>
${log ? log + "<br/>" : ""}
<form action="/act" method="post"><input type="hidden" name="op" value="chat"/><input type="hidden" name="channel" value="${esc(ch)}"/>
信息内容：<textarea name="text" maxlength="120" rows="4" cols="20">${p.settings.keep ? esc(s.draft || "") : ""}</textarea><br/>
<input type="submit" value="发送信息"/></form><br/>
${a(s, "查看最近玩家信息", { op: "page", page: "chatlog", arg: "pub" })}<br/>
${a(s, "查看最近系统信息", { op: "page", page: "syslog" })}<br/>
${a(s, "留言箱", { op: "page", page: "mail" })}<br/>
${backGame(s)}`;
  },
  chatlog(s) {
    const rows = (s.world.chat || []).slice(-20);
    const body = rows.length ? rows.map((m) => `${esc(m.who)}:${esc(m.text)}`).join("<br/>") : "没有信息";
    return `${body}<br/>${a(s, "返回", { op: "page", page: "chat" })}<br/>`;
  },
  syslog(s) {
    return `系统公告:游戏内无WAP币商城或私下通过微信、支付宝等充值，欢迎举报。<br/>${a(s, "返回", { op: "page", page: "chat" })}<br/>`;
  },
  mail(s) {
    const mine = (s.world.mail || []).filter((m) => m.to === s.player.name || m.from === s.player.name).slice(-10);
    const list = mine.length ? mine.map((m) => `${esc(m.from)}→${esc(m.to)}:${esc(m.text)}`).join("<br/>") + "<br/>" : "";
    return `${list}<form action="/act" method="post"><input type="hidden" name="op" value="pm"/>
给<input name="to" maxlength="12"/> 内容<input name="text" maxlength="80"/><br/>
<input type="submit" value="留言"/></form><br/>${a(s, "返回", { op: "page", page: "chat" })}<br/>`;
  },
  pet(s) { return `你没有收养宠物<br/>----------<br/>${backGame(s)}`; },
  team(s) { return `[组队管理]<br/>你现在还没有队友<br/>${a(s, "我的状态", { op: "page", page: "status" })}<br/>${backGame(s)}`; },
  country(s) {
    const p = s.player;
    if (!p.country) return `你尚未加入任何国家<br/>${a(s, "返回国家列表", { op: "page", page: "country_list" })}<br/>`;
    return `你的国家：${esc(p.country)}<br/>${a(s, "返回国家列表", { op: "page", page: "country_list" })}<br/>${backGame(s)}`;
  },
  country_list(s) {
    const list = s.world.countries || [];
    let body = "[国家]<br/>";
    if (!list.length) body += "目前还没有国家<br/>";
    list.forEach((c, i) => {
      body += `${a(s, `${i + 1}.${c.name}[${c.members}/${c.cap}]`, { op: "country_join", name: c.name })}<br/>`;
    });
    body += `${a(s, "创建国家", { op: "page", page: "country_make" })}<br/><br/>${backGame(s)}`;
    return body;
  },
  country_make(s) {
    return `${flash(s)}<form action="/act" method="post"><input type="hidden" name="op" value="country_make"/>
国家名字<input name="name" maxlength="6"/><br/><input type="submit" value="创建"/></form><br/>
${a(s, "返回", { op: "page", page: "country_list" })}<br/>`;
  },
  rank(s) {
    let body = "[排行榜]<br/>";
    for (const [id, name] of RANKS) body += `${a(s, name, { op: "page", page: "board", arg: id })}<br/>`;
    return body + backGame(s);
  },
  board(s) {
    const id = s.arg || "atk";
    const title = (RANKS.find((r) => r[0] === id) || ["", "排行"])[1];
    const players = s.roster || [];
    const val = (pl) => {
      if (id === "hp") return pl.hp;
      if (id === "atk") return pl.atk;
      if (id === "def") return pl.def;
      if (id === "mag") return pl.mag;
      if (id === "charm") return pl.charm;
      if (id === "cup") return pl.cup || "";
      return pl.level;
    };
    let rows = players.map((pl) => ({ name: pl.name, v: val(pl) }));
    if (id !== "cup") rows.sort((a, b) => b.v - a.v);
    let body = `${esc(title)}<br/>`;
    if (id === "cup") {
      body += `<form action="/act" method="post"><input type="hidden" name="op" value="cup"/>竞猜<input name="team" maxlength="20" value="${esc(s.player.cupPick || "")}"/> <input type="submit" value="提交"/></form><br/>`;
    }
    if (!rows.length) body += "暂无<br/>";
    rows.slice(0, 20).forEach((r, i) => { body += `${i + 1}.${esc(r.name)} ${esc(r.v)}<br/>`; });
    return body + a(s, "返回", { op: "page", page: "rank" }) + "<br/>";
  },
  siege(s) {
    const days = Object.entries(CITY_DAY).map(([city, day]) => `${esc(city)}：尚无人占领(${day})`).join("<br/>");
    return `这里可以进行城战，相关详情请至房玄龄查看！<br/><br/>
当前【朱紫国】尚无人占领！<br/>
守城入口→(每周二，三，四，五，六晚20:25开放)<br/>
进攻入口→(每周二，三，四，五，六晚20:30开放)<br/>
城战申请:城战申请:已申请攻城国家:0<br/>
已申请守城国家:0，0<br/>
===================================<br/>
${a(s, "&gt;&gt;&gt;攻城指南&lt;&lt;&lt;", { op: "page", page: "siege_guide" }, { raw: true })}|${a(s, "反馈建议（采纳有奖）", { op: "page", page: "feedback" })}<br/>
${a(s, "获胜国家城战奖励（君主领取）", { op: "page", page: "siege_reward" })}|${a(s, "城战杀人榜榜首奖励", { op: "page", page: "siege_kill" })}<br/>
【强者兵器宝石】${a(s, "兑换", { op: "page", page: "siege_ex", arg: "w" })}（【强者宝石碎片】x5）<br/>
【强者防具宝石】${a(s, "兑换", { op: "page", page: "siege_ex", arg: "a" })}（【强者宝石碎片】x5）<br/>
=======<br/>${days}<br/>=======<br/>${backScene(s)}`;
  },
  siege_guide(s) {
    return `守城入口每周二到周六 20:25 开放，进攻入口 20:30 开放。<br/>当前各城尚无人占领。<br/>${a(s, "返回", { op: "page", page: "siege" })}<br/>`;
  },
  siege_reward(s) { return `获胜国家城战奖励（君主领取）<br/>本服还没有城战获胜国家。<br/>${a(s, "返回", { op: "page", page: "siege" })}<br/>`; },
  siege_kill(s) { return `城战杀人榜榜首奖励<br/>榜上还没有人。<br/>${a(s, "返回", { op: "page", page: "siege" })}<br/>`; },
  siege_ex(s) { return `【强者宝石碎片】不够5块。<br/>${a(s, "返回", { op: "page", page: "siege" })}<br/>`; },
  feedback(s) {
    return `<form action="/act" method="post"><input type="hidden" name="op" value="feedback"/>
建议<textarea name="text" rows="4" cols="20"></textarea><br/>
<input type="submit" value="提交"/></form><br/>${a(s, "返回", { op: "page", page: "siege" })}<br/>`;
  },
  house(s) { return `你尚未购买住宅！<br/>${backGame(s)}`; },
  friend(s) {
    const p = s.player;
    return `伴侣：${p.partner ? esc(p.partner) : "你还没有伴侣！"}<br/>
师傅：${p.master ? esc(p.master) : "你还没有师傅！"}<br/>
徒弟：${p.pupils.length ? esc(p.pupils.join("、")) : "你还没有徒弟！"}<br/>
---------------<br/>
${a(s, "其余好友列表", { op: "page", page: "friends_list" })}<br/>
=================<br/>${backScene(s)}`;
  },
  friends_list(s) {
    const list = s.player.friends.length
      ? s.player.friends.map((n) => esc(n)).join("<br/>") + "<br/>"
      : "没有其余好友<br/>";
    return `${list}<form action="/act" method="post"><input type="hidden" name="op" value="friend_add"/>
名字<input name="name" maxlength="6"/> <input type="submit" value="添加"/></form><br/>
${a(s, "返回", { op: "page", page: "friend" })}<br/>`;
  },
  auction(s) { return `[拍卖行]<br/>${a(s, "综合超市", { op: "page", page: "shop" })}<br/><br/>${backGame(s)}`; },
  auction_mine(s) {
    const p = s.player;
    let body = "挂牌物品列表<br/>";
    if (!p.auction.length) body += "没有挂牌物品<br/>";
    p.auction.forEach((it) => {
      body += `${esc(ITEMS[it.id].name)} ${it.price}两<br/>`;
    });
    const opts = p.bag.map((row) => `<option value="${row.uid}">${esc(ITEMS[row.id].name)}x${row.n}</option>`).join("");
    body += `<form action="/act" method="post"><input type="hidden" name="op" value="auction_add"/>
<select name="uid">${opts}</select> 价格<input name="price" value="10"/><br/>
<input type="submit" value="挂牌"/></form><br/>${a(s, "返回", { op: "page", page: "bag" })}<br/>`;
    return body;
  },
  shop(s) {
    let body = "[综合超市]<br/>请选择要购买的物品类别：<br/>";
    for (const [id, name, n] of SHOP_CATS) {
      body += `${a(s, `${name}(${n})`, { op: "page", page: "shopcat", arg: id })}<br/>`;
    }
    body += `${a(s, "查看账目", { op: "page", page: "ledger" })}<br/>${a(s, "我拍卖的物品", { op: "page", page: "auction_mine" })}<br/>${a(s, "返回拍卖行", { op: "page", page: "auction" })}<br/>${backGame(s)}`;
    return body;
  },
  shopcat(s) {
    const cat = SHOP_CATS.find((c) => c[0] === s.arg) || SHOP_CATS[0];
    if (cat[0] === "wep") {
      let body = "[综合超市]<br/>请选择你要购买的兵器：<br/>";
      SHOP_WEP.forEach((row, i) => { body += `${i + 1}.${esc(row[0])}(${row[1]})<br/>`; });
      body += `${a(s, "下.页", { op: "page", page: "shopcat", arg: "wep" })}<br/>`;
      body += `${a(s, "我拍卖的物品", { op: "page", page: "auction_mine" })}<br/>${a(s, "返回综合超市", { op: "page", page: "shop" })}<br/>${a(s, "返回拍卖行", { op: "page", page: "auction" })}<br/>`;
      return body;
    }
    return `[综合超市]<br/>${esc(cat[1])}(${cat[2]})<br/>${a(s, "返回综合超市", { op: "page", page: "shop" })}<br/>${backGame(s)}`;
  },
  ledger(s) { return `银两:${s.player.silver}两<br/>${a(s, "返回", { op: "page", page: "shop" })}<br/>`; },
  map(s) {
    const room = ROOMS[s.player.room];
    const near = (room.exits || []).map((e) => `${esc(e.label)}`).join("、") || "无";
    return `${a(s, "往北移↑", { op: "move", to: room.exits.find((e) => e.dir === "上")?.to || s.player.room }, { key: "2" })}<br/>
${a(s, "放大", { op: "page", page: "map" }, { key: "1" })}<br/>
${a(s, "横向扩展显示", { op: "page", page: "map" }, { key: "1" })}<br/>
${room.desc ? lines(room.desc) + "<br/>" : esc(room.name) + "<br/>"}
${backGame(s)}
提示：横向扩展显示表示除中心位置以外的所有地点只显示东、西两边的地点，<br/>
此时如果标示红色的地点表示它南、北两边可能还有地点未显示；<br/>
纵向扩展显示与之相反，即除中心位置以外的所有地点只显示南、北两边的地点，<br/>
此时如果标示红色的地点表示它东、西两边可能还有地点未显示。<br/>
其中默认为纵向扩展显示<br/>
区域坐标:${near}<br/>`;
  },
  shield(s) {
    const p = s.player;
    if (p.level < 70) return `为了你能够更好的熟悉游戏环境，70级以后你才能屏蔽基础操作列表。<br/>${backGame(s)}`;
    return `${p.shield ? "基础操作列表已屏蔽。" : "基础操作列表显示中。"}<br/>${a(s, p.shield ? "恢复" : "屏蔽", { op: "shield" })}<br/>${backGame(s)}`;
  },
  train(s) { return `40级以上才能开启修炼！！<br/>${backGame(s)}`; },
  jindan(s) {
    return `这里可以修炼金丹<br/>
【修炼金丹（血）】<br/>【修炼金丹（攻）】<br/>【修炼金丹（魔）】<br/>【修炼金丹（防）】<br/>
=====================<br/>${a(s, "返回上一级", { op: "page", page: "status" })}<br/>${backGame(s)}`;
  },
  fly(s) { return `散仙以上才能使用！或者当前地区不支持使用<br/>${backGame(s)}`; },
  welfare(s) { return `25级以上才能开启本功能！<br/>${backGame(s)}`; },
  fun(s) {
    const w = s.player.wheel;
    return `${flash(s)}★★★西游娱乐大厅★★★<br/>===============<br/>
☆大富翁转盘☆<br/>
第一个号码&gt;&gt;&gt;<font color="blue">${esc(w.a)}</font>&lt;&lt;&lt;<br/>
第二个号码&gt;&gt;&gt;<font color="blue">${esc(w.b)}</font>&lt;&lt;&lt;<br/>
第三个号码&gt;&gt;&gt;<font color="blue">${esc(w.c)}</font>&lt;&lt;&lt;<br/>
${a(s, "☆大富翁说明☆", { op: "page", page: "wheel_help" })}<br/>
---------------<br/>
${a(s, "输入下注金额", { op: "page", page: "wheel" })}<br/>
(今日转动次数:${w.spins}/300)<br/>
==============<br/>
〖金豆〗猜真假<br/>
你可以金豆选择放在你的左/右手，如果别人猜中了〖金豆〗归他，反之别人会将输给你同样多数量的〖金豆〗！<br/>
${a(s, "放〖金豆〗到左手", { op: "bean_put", side: "L" })}|${a(s, "放〖金豆〗到右手", { op: "bean_put", side: "R" })}<br/>
${a(s, "猜左手", { op: "bean_guess", side: "L" })}|${a(s, "猜右手", { op: "bean_guess", side: "R" })}<br/>
============<br/>
${a(s, "打地鼠（消耗【游乐券】x1）", { op: "mole" })}<br/>
============<br/>${backScene(s)}`;
  },
  wheel(s) {
    return `${flash(s)}<form action="/act" method="post"><input type="hidden" name="op" value="wheel"/>
下注金额<input name="bet" value="10"/><br/><input type="submit" value="转动"/></form><br/>
${a(s, "返回", { op: "page", page: "fun" })}<br/>`;
  },
  wheel_help(s) {
    return `大富翁转盘说明<br/>
1.三个图形一样(◆◆◆)，可获得下注金额的50倍<br/>
2.两个图形一样(◆◆◇)，并且两个靠在一起，可获得下注金额5倍<br/>
3.两个图形一样(◆◇◆)，但未靠在一起，可获得下注金额3倍<br/>
4.三个图形不一样(◆◇△),输掉下注金额<br/>
${a(s, "返回", { op: "page", page: "fun" })}<br/>`;
  },
  guide(s) {
    let body = "在这里可以学习一些游戏攻略，方便更好的在西游行走！<br/>";
    for (const g of GUIDES) body += `${a(s, g.title, { op: "page", page: "article", arg: g.id + ":0" })}<br/>`;
    return body + "==========================<br/>" + backScene(s);
  },
  article(s) {
    const [id, idx] = String(s.arg || "lv:0").split(":");
    const g = GUIDES.find((x) => x.id === id) || GUIDES[0];
    const i = Number(idx) || 0;
    const text = g.pages[i] || "";
    if (i < g.pages.length - 1) return `${lines(text)}<br/>${a(s, "继续", { op: "page", page: "article", arg: `${g.id}:${i + 1}` })}<br/>`;
    return `${lines(text)}<br/>${a(s, "返回", { op: "page", page: "guide" })}<br/>`;
  },
  baby(s) {
    return `[宝宝]<br/>这里可以查看你的宝宝。<br/>你当前还没有宝宝。<br/><br/>============<br/>${backScene(s)}`;
  },
  talent(s) {
    const tab = s.player.talentTab || "wu";
    const block = TALENTS[tab] || TALENTS.wu;
    const train = a(s, "修炼", { op: "page", page: "talent_train" });
    const reset = a(s, "重置", { op: "page", page: "talent_reset" });
    const tabLine = ["wu", "fa", "qi"].map((k, i) => {
      const name = ["武功", "法术", "奇门"][i];
      return k === tab ? name : a(s, name, { op: "talent_tab", tab: k });
    }).join("|");
    const names = block.names.map((n) => `${esc(n)}（未学习）<br/>`).join("");
    const line = block.rule || "=========";
    return `${esc(block.lead)}<br/>
你当前有共0天赋点${train}已分配0天赋点${reset}<br/>
${tabLine}<br/>
${names}${line}<br/>${backScene(s)}`;
  },
  talent_train(s) { return `160级以上才能修炼1<br/>${backGame(s)}`; },
  talent_reset(s) {
    return `重置成功！<br/>西游天赋，可以大幅提升你！<br/>你当前有共0天赋点${a(s, "修炼", { op: "page", page: "talent_train" })}<br/>
武功|${a(s, "法术", { op: "talent_tab", tab: "fa" })}|${a(s, "奇门", { op: "talent_tab", tab: "qi" })}<br/>
天赋说明：<br/>
180级以上角色开启天赋系统，天赋系统包括各种各样的特色技能，160级玩家通过天赋点数可提升已学会的天赋技能<br/>
139级以后，等级每提升1级，可修炼的天赋点数增加1点，即179级天赋点数最多为41点，天赋点数除了少数由系统剧情奖励外，天赋需要角色自行修炼/大部分使用〖玄魂丹〗得到！修炼天赋点主要消耗银两、修炼经验、稀有道具、冷却时间（现实时间，下线也会继续修炼）。<br/>
一将功成万骨枯（将军府特有天赋，门派祖师兑换，地心古龙任务/天宫奖励获得兑换道具）：提高物理攻击百分比，攻击爆击几率，增加冰火雷攻击。<br/>
神龙护体（龙宫特有天赋，门派祖师兑换，地心古龙任务/天宫奖励获得兑换道具）：提高物理攻击百分比，提高防御百分比，增加冰火雷攻击。<br/>
奇门八卦（方寸山特有天赋，门派祖师兑换，地心古龙任务/天宫奖励获得兑换道具）：提高魔攻百分比，法术爆击几率，增加冰火雷攻击。<br/>
兵器精通（西域BOSS宝箱掉落、跨服奖励兑换）：提高物理攻击百分比。<br/>
法术精通（西域BOSS宝箱掉落、跨服奖励兑换）：提高魔攻百分比。<br/>
破绽聚焦（财神兑换）：提高暴击伤害百分比。<br/>
嗜血（未产出）：提高吸血率。<br/>
坚韧（跨服奖励兑换）：提高抗暴几率。<br/>
全能之王（财神专属兑换）：增加物理攻击、魔法攻击、防御和HP。<br/>
拼命三郎（商场购买）：降低物理防御提高物理攻击。<br/>
怒发冲冠（商场购买）：降低物理防御提高魔法攻击。<br/>
金甲战神（蓬莱仙岛兑换）：提高防御百分比。<br/>
生命守护（蓬莱仙岛兑换）：提高角色最大生命上限百分比。<br/>
宠物训练（蓬莱仙岛宝箱掉落）：提高宠物物理、魔法攻击力百分比（分配点数后，需要带宠物打一次架才会更新）。<br/>
聚精会神（未产出）：提高自身命中几率。<br/>
幻灵术（通天塔九层以上掉落、跨服奖励兑换）：提高自身闪躲几率。<br/>
火焰精通（西域BOSS宝箱掉落、跨服奖励兑换）：增加火攻元素。<br/>
寒冰精通（西域BOSS宝箱掉落、跨服奖励兑换）：增加冰攻元素。<br/>
雷电精通（西域BOSS宝箱掉落、跨服奖励兑换）：增加雷攻元素。<br/>
战士克星（关羽兑换，商场购买）：战斗时降低对方的物理攻击百分比。<br/>
法师克星（关羽兑换，商场购买）：战斗时降低对方的法术攻击百分比。<br/>
跨服装甲（神秘商人处获得）：在跨服战场获得百分比血量提升。<br/>
===================<br/>
当前的天赋加成：<br/>
物理攻击+0‰<br/>魔法攻击+0‰<br/>防御属性+0‰<br/>生命上限+0‰<br/>暴击几率+0%<br/>爆伤几率+0%<br/>抗暴几率+0%<br/>命中几率+0%<br/>闪避几率+0%<br/>吸血效率+0%<br/>宠物攻击+0%<br/>宠物魔攻+0%<br/>魔攻克制比0‰<br/>物攻克制比0‰<br/>火攻+0<br/>冰攻+0<br/>雷攻+0<br/>跨服血量上限+0%<br/>
============<br/>${backScene(s)}`;
  },
  chief1(s) {
    return `东海渔村<br/>村长：${esc(s.player.name)}，你来了。<br/>得到回城卷x15<br/>${a(s, "继续", { op: "chief_go" })}<br/>`;
  },
  chief_crab(s) {
    return `东海渔村<br/>
<font color="red">【一直往上到沙滩杀掉螃蟹x4后使用【回城卷】返回村长家跟村长说话】</font>村长：是这样的，村外出现一些奇怪的螃蟹，具有很强的攻击性，希望你去杀掉一些。(温馨提示：请先打开背包里面的新手礼包，把装备戴上，这样杀螃蟹会轻松很多(⊙o⊙)噢)<br/>
${flash(s)}
${a(s, "快速进行任务(100两)", { op: "quick" })}<br/>
-----------------------------<br/>-----------------------------<br/>
${a(s, "返回村长（【万能仙果】兑换）", { op: "page", page: "chief" })}<br/>${backGame(s)}`;
  },
  chief(s) {
    const p = s.player;
    if (p.quests.crab === "have") return VIEWS.chief_crab(s);
    if (["leave", "city", "waiter"].includes(p.quests.train)) {
      const pirates = p.level >= 8 && (p.quests.cargo !== "done" || p.quests.coast !== "done");
      return `村长家<br/>一位白胡子村长，一看就是饱经风霜的样子~<br/>
${pirates ? "村长：什么？海贼又来了？<br/>" : ""}=====================<br/>${backGame(s)}`;
    }
    return `东海渔村<br/>村长：${esc(p.name)}，你来了。<br/>${backGame(s)}`;
  },
  chief_done(s) {
    return `${flash(s)}【跟村长继续说话】村长：你干得不错。不过，还需要磨练磨练。<br/>
${a(s, "返回村长（【万能仙果】兑换）", { op: "npc", id: "chief" })}<br/>${backGame(s)}`;
  },
  dabao(s) { return `集市<br/>大宝：<br/>=====================<br/>${backGame(s)}`; },
  dabao_quest(s) {
    return `大宝：码头那里的海岸边经常会出现一些海贼，去给他们点颜色看看<br/>
${a(s, "返回大宝", { op: "npc", id: "dabao" })}<br/>${backGame(s)}`;
  },
  dabao_done(s) {
    return `大宝：干的漂亮，这是给你的奖励。<br/>${flash(s)}
${a(s, "返回大宝", { op: "npc", id: "dabao" })}<br/>${backGame(s)}`;
  },
  niang_buy(s) {
    const rows = [["饭团", 25], ["清酒", 30], ["鱼巾", 20], ["剥鱼刀", 50], ["冰糖", "100万0"], ["〖中分公鸭宠物蛋〗", "500万0"]];
    let body = `你身上有银两:${s.player.silver}两<br/>负重:${bagWeight(s.player)}/${carryMax(s.player)}<br/>请选择你要购买的物品：<br/>`;
    rows.forEach((row, i) => { body += `${i + 1}.${esc(row[0])}(${row[1]}两)<br/>`; });
    return body + backGame(s);
  },
  niang_sell(s) {
    return `此处所有物品回收折扣率为10.0%<br/>你身上有银两:${s.player.silver}两<br/>负重:${bagWeight(s.player)}/${carryMax(s.player)}<br/>请选择你要卖掉的物品：<br/>${backGame(s)}`;
  },
  niang(s) {
    return `杂货店<br/>张二娘：被海贼抢了，真是倒了八辈子霉拉。<br/>
${a(s, "买东西", { op: "page", page: "niang_buy" })}<br/>
${a(s, "卖东西", { op: "page", page: "niang_sell" })}<br/>
=====================<br/>${backGame(s)}`;
  },
  niang_quest(s) {
    return `张二娘：我存放在码头仓库的四箱货物被海岸上的海贼给偷去了，希望你能帮忙找回来(请按照顺序进行1.1，1.3，2.2，3.1)<br/>
${a(s, "返回张二娘", { op: "npc", id: "niang" })}<br/>${backGame(s)}`;
  },
  niang_done(s) {
    return `张二娘：真感谢你，帮我找回了我的四箱货物。这是我给你的一点心意<br/>${flash(s)}
${a(s, "返回张二娘", { op: "npc", id: "niang" })}<br/>${backGame(s)}`;
  },
  haisheng(s) {
    return `【收集蟹钳x4给海生】海生：沙滩上的螃蟹虽然很凶，但那蟹钳实在难得的美味，你去弄几个来给我尝尝鲜。<br/>
${a(s, "快速进行任务(100两)", { op: "quick" })}<br/>
-----------------------------<br/>-----------------------------<br/>
${a(s, "返回渔夫海生", { op: "npc", id: "haisheng" })}<br/>${backGame(s)}`;
  },
  haisheng_done(s) {
    return `${flash(s)}海生：嗯，做的不错，这么快就弄来了。<br/>
${a(s, "返回渔夫海生", { op: "npc", id: "haisheng" })}<br/>${backGame(s)}`;
  },
  haisheng_idle(s) {
    return `村口<br/>渔夫海生：我可要准备打鱼咯<br/>=====================<br/>${backGame(s)}`;
  },
  xiaolan_done(s) {
    return `${flash(s)}东海渔村（向下一步跟村长说话）<br/>
小兰：谢谢你，帮我找回了小海龟欢欢。这本宠物指南就送给你啦。【宠物很有用的，使用宠物指南可以学习技能捕捉】<br/>
${a(s, "返回小兰", { op: "npc", id: "xiaolan" })}<br/>${backGame(s)}`;
  },
  huan_found(s) {
    return `东海渔村<br/>你总算找到了小海龟欢欢，小海龟欢欢：zZ～(回去找小兰吧)【使用回城卷可以更快捷回到渔村】<br/>
${s.player.quests.turtle === "found" ? "得到回城卷x10<br/>" : ""}
${backScene(s)}`;
  },
  fisher_teach(s) {
    return `${flash(s)}【使用打猎心得，跟强壮的渔夫说话】强壮的渔夫：是村长介绍你过来的吧。你的来意我都知道了，好！我就教你一些基本功，我一套打猎心得虽不是天下第一的武功，但在渔村也是数一数二的。能不能习得，就看你的领悟天性了。<br/>
${a(s, "返回强壮的渔夫", { op: "npc", id: "fisher" })}<br/>${backGame(s)}`;
  },
  fisher_back(s) {
    return `【使用打猎心得，到村长家跟村长说话】强壮的渔夫：刚才你不在，村长派人来找你好几次了。好像出什么事了，你回去看看吧。<br/>
${a(s, "返回强壮的渔夫", { op: "npc", id: "fisher" })}<br/>${backGame(s)}`;
  },
  fisher_idle(s) {
    return `渔舍<br/>强壮的渔夫：这年头，渔村也不太平呐！<br/>=====================<br/>${backGame(s)}`;
  },
  chief_hut(s) {
    return `东海渔村<br/>【到漁舍跟强壮的渔夫说话】村长：广场右边渔舍那里有位强壮的渔夫，你去跟他学习一些基本功吧。(村长家往上再往右)<br/>
得到回城卷x5<br/>得到清酒x10<br/>
${a(s, "返回村长（【万能仙果】兑换）", { op: "npc", id: "chief" })}<br/>${backGame(s)}`;
  },
  chief_cave(s) {
    return `东海渔村<br/>【到潮水洞穴杀掉洞潮蟹x4】村长：你去潮水洞穴内除掉一些洞穴蟹精后，再回来向我报告吧。(使用打猎心得学会技能，将技能放进快捷键，更轻松打败敌人)<br/>
得到回城卷x7<br/>
${a(s, "快速进行任务(100两)", { op: "quick" })}<br/>
-----------------------------<br/>-----------------------------<br/>
${a(s, "返回村长（【万能仙果】兑换）", { op: "npc", id: "chief" })}<br/>${backGame(s)}`;
  },
  chief_back(s) {
    return `${flash(s)}【跟村长说话】村长：嗯，做得好，这么快就回来了。<br/>
${a(s, "返回村长（【万能仙果】兑换）", { op: "npc", id: "chief" })}<br/>${backGame(s)}`;
  },
  elder(s) {
    if (s.player.elderGift) {
      return `渔村广场<br/>南极仙翁：一个白胡子的仙人~<br/>=====================<br/>${backGame(s)}`;
    }
    return `渔村广场<br/>南极仙翁：小仙卿，欢迎来到西游，等你升到6级，自有好礼相送！<br/>
南极仙翁：一个白胡子的仙人~<br/>=====================<br/>${backGame(s)}`;
  },
  elder_gift(s) {
    return `南极仙翁：小仙卿，我看你根骨不俗，日后必有仙缘。这个新人手镯就赠与你了。<br/>
${flash(s)}
${a(s, "返回南极仙翁（师徒）", { op: "npc", id: "elder" })}<br/>${backGame(s)}`;
  },
  dock(s) { return `码头（去长安）<br/>${backGame(s)}`; },
  battle_win(s) {
    const lines = (s.win || []).map((x) => esc(x)).join("<br/>");
    return `${lines}<br/>${backGame(s)}`;
  },
  jar_lock(s) { return `60级以上才能查看村长的存钱罐！<br/>${backGame(s)}`; },
  jar(s) { return `村长的存钱罐<br/>${backGame(s)}`; },
  npc(s) {
    const name = NPC_NAME[s.arg] || "人";
    return `${esc(name)}<br/>${backScene(s)}`;
  },
  zhen(s) {
    const ice = s.arg === "ice";
    return `${ice ? "你没有资格进入！" : "你无法进入！"}<br/>${backGame(s)}`;
  },
  camp(s) { return `你尚未加入阵营无法进入该区域！<br/>${a(s, "继续", { op: "page", page: "scene" })}<br/>`; },
  xiaolan(s) {
    return `东海渔村<br/>小兰：我心爱的小海龟欢欢不知跑哪里去了，帮我找回来我就教你如何捕捉宠物。(小海龟在潮水洞穴1,2，找到小海龟后可以使用回城卷回到这里)<br/>得到回城卷x5<br/>
${a(s, "快速进行任务(100两)", { op: "quick" })}<br/>-----------------------------<br/>-----------------------------<br/>
${a(s, "返回小兰", { op: "page", page: "xiaolan_back" })}<br/>${backGame(s)}`;
  },
  xiaolan_back(s) {
    return `渔村广场<br/>小兰：我的小海龟去哪儿了?<br/>=====================<br/>${backGame(s)}`;
  },
  ruyi(s) {
    return `渔村广场<br/>为如意玩家提供更好服务！<br/>
${a(s, "如意特权一览", { op: "welfare", page: "welfare" })}<br/>
兑换〖如意毫毛〗（〖金豆〗x10）<br/>回收【神秘人参果】<br/>
如意特权大使：目前如意特权已经转移到【福利】—【如意特权】栏<br/>=====================<br/>${backGame(s)}`;
  },
  welfare(s) {
    const tab = s.arg || "plan";
    const tabs = [
      ["plan", "活跃计划"], ["sign", "每日签到"], ["vip", "如意特权"], ["ad", "宣传有礼"],
    ].map(([id, name]) => id === tab ? name : a(s, name, { op: "welfare", page: "welfare", arg: id })).join("|");
    const foot = `=======================<br/>更多福利特权正在努力筹备中，敬请期待！一切精彩尽在幻想西游<br/>http://3gyx.cn<br/>=======================<br/>${a(s, "返回游戏", { op: "page", page: "scene" })}<br/>${a(s, "返回场景", { op: "page", page: "scene" })}<br/>`;
    if (tab === "sign") {
      return `西游福利中心<br/>${tabs}<br/>（您目前已签到0天）<br/>每天签到条件如下：<br/>1.当前角色活跃值达到35点及以上玩家方可看见签到栏<br/>2.每天签到共有二十四天不同的奖励<br/>3.连续签到二十八天更可得到神秘奖励<br/>4.签到次数每月清零，不带入下个月的计算内<br/>${foot}`;
    }
    if (tab === "vip") {
      return `西游福利中心<br/>${tabs}<br/>当前如意特权如下:<br/>★★★杀怪4倍经验<br/>★★★额外提升上限负重10000点<br/>★★★如意传送门副本快捷传送无限制<br/>★★★每日免费领取vip练级区祝福(飞速升级)<br/>★★★每日有礼每日上线即可领取【vip仙丹(血)】x3（使用永久提升hp上限）<br/>★★★每日有礼每日上线即可领取【vip仙丹(防)】x3(使用永久提升防御)<br/>★★★每天可以获得10000点仓库上限永久提升<br/>★★★使用〖如意毫毛〗兑换〖山河入场券〗x3<br/>★★★可以购买vip专属冲级大礼包（〖金豆〗x10）<br/>【精致vip仙丹(防)】批量兑换（【vip仙丹(防)】x3）<br/>★更多VIP特权正在陆续推出中★<br/>使用〖vip月卡〗或者【神秘人参果】即可获得如意特权<br/>${foot}`;
    }
    if (tab === "ad") {
      return `西游福利中心<br/>${tabs}<br/>凡是在幻想西游贴吧和其他文字游戏贴吧、论坛宣传幻想西游(必须包含游戏地址http://3gyx.cn 和你的分区ID)！即可获得价值58元的西游宣传礼包！<br/>〖西游宣传大礼包〗！使用获得〖金豆〗x40,【宣传赠礼】x3，〖一亿银两包〗x8，【一万法宝经验卷轴】x8，【九千年蟠桃】x8，【一万夫妻声望卷轴】x18，〖灵石〗x88，【万能果】x188！<br/>${foot}`;
    }
    const p = s.player;
    return `西游福利中心<br/>${tabs}<br/>${esc(p.name)}这里可以进行各种活跃度兑换！<br/>你今天的活跃度为【0】<br/>
【每日】完成一次活跃度+5${a(s, "快速传送:新手训练员", { op: "move", to: "cross" })}<br/>
【赏金】完成一次活跃度+5快速传送:西域商人<br/>
【副本】完成一次活跃度+15快速传送:如意传送门<br/>
【夫妻】完成一次活跃度+10快速传送:月下老人<br/>
【洞天】完成一次活跃度+10快速传送:多宝道人<br/>
【阵营】完成一次活跃度+10阵营入口:接引仙子<br/>
【抓鬼】完成一次活跃度+15快速传送:李白<br/>
【超级神兽】击杀一次活跃度+10快速传送:上古深渊<br/>
活跃度每日奖励领取！<br/>20点活跃度奖励 领取<br/>50点活跃度奖励领取<br/>100点活跃度奖励领取<br/>200点活跃度奖励领取<br/>300点活跃度奖励领取<br/>500点活跃度奖励领取<br/>700点活跃度奖励领取<br/>
【活跃达人(碎片)】兑换【活跃达人】<br/>【活跃达人】x10兑换【超级活跃达人】<br/>${foot}`;
  },
  furnace(s) { return `${flash(s)}${backScene(s)}`; },
  zhang(s) {
    return `${flash(s)}【跟跑丢的小毛驴说话】张国老：小兄弟，我的小毛驴跑丢了，能帮我找回来吗？（跑丢的小毛驴在望南街）<br/>
${a(s, "继续", { op: "zhang_go" })}<br/>`;
  },
  zhang_wait(s) {
    return `张果老(开封传送)<br/>${backGame(s)}`;
  },
  donkey(s) {
    return `${flash(s)}跑丢的小毛驴：嗯昂~嗯昂~${esc(s.player.name)}：畜生，看你还乱跑~<br/>${backScene(s)}`;
  },
  turtle(s) {
    return `小海龟<br/>${backGame(s)}`;
  },
  fight_intro(s) {
    const b = s.player.battle;
    if (!b) return VIEWS.scene(s);
    const room = ROOMS[s.player.room] || { name: "" };
    const pic = b.id === "crab" && s.player.settings.pic ? `<img src="/g1570_px.img" alt="${esc(b.name)}"/><br/>` : "";
    const cry = b.cry ? `${esc(b.name)}：${esc(b.cry)}<br/>` : "";
    return `${esc(room.name)}<br/>${esc(b.intro || "")}<br/>${a(s, `攻击${b.name}`, { op: "attack" })}<br/>${pic}${cry}=====================<br/>${backGame(s)}`;
  },
  battle(s) {
    const p = s.player;
    const b = p.battle;
    if (!b) return VIEWS.scene(s);
    // Match the captured fight page: last cell 逃跑 is plain text.
    const slots = (p.slots && p.slots.length >= 9) ? p.slots : ["普攻", "", "", "", "", "", "", "", ""];
    const slotAct = (i) => {
      const name = slots[i];
      if (!name) return { op: "page", page: "slotpick", arg: String(i) };
      if (name === "挥砍") return { op: "attack", skill: "slash" };
      if (name === "无尽") return { op: "attack", skill: "wujin" };
      if (name === "风波") return { op: "attack", skill: "fengbo" };
      if (name === "查看") return { op: "inspect" };
      return { op: "attack" };
    };
    const cell = (i, key) => `${a(s, slots[i] || "快捷", slotAct(i), key ? { key } : {})}`;
    const row1 = `${cell(0, "1")}&nbsp;|&nbsp;${cell(1, "2")}&nbsp;|&nbsp;${cell(2, "3")}<br/>`;
    const log = (b.log || []).map(esc).join("<br/>");
    const hpLeft = Math.max(0, b.hp);
    const hpShow = b.lastDmg ? `${hpLeft}-${b.lastDmg}` : String(hpLeft);
    const hitShow = b.lastHit ? ` -${b.lastHit}` : "";
    const warn = p.hp * 5 < maxHp(p) * 2 ? "【警告】你的血量过低！请注意回复血量！<br/>" : "";
    return `${warn}${flash(s)}${log ? log + "<br/>" : ""}${row1}
${esc(b.name)}${b.heal ? "[自愈]" : ""}${b.catchable === false ? "" : "[可捉]"}<br/>
HP:${hpShow}<br/>
${b.enemyLine ? esc(b.enemyLine) + "<br/>" : ""}
自己:<br/>
生命(${p.hp}/${maxHp(p)})${hitShow}<br/>
内力(${p.mp}/${maxMp(p)}) -${b.mpCost || 0}<br/>
${cell(3, "4")}&nbsp;|&nbsp;${cell(4, "5")}&nbsp;|&nbsp;${cell(5, "6")}<br/>
${cell(6, "7")}&nbsp;|&nbsp;${a(s, "查看", { op: "inspect" })}&nbsp;|&nbsp;逃跑<br/>
${cell(7, "8").replace("快捷", "快捷(宠物)")}|${cell(8, "9").replace("快捷", "快捷(宠物)")}<br/>
${a(s, "状态", { op: "page", page: "status" })}&nbsp;|&nbsp;${a(s, "物品", { op: "page", page: "bag" })}&nbsp;|&nbsp;${a(s, "宠物", { op: "page", page: "pet" })}<br/>
${a(s, "聊天", { op: "page", page: "chat" })}&nbsp;|&nbsp;${a(s, "快捷键设置", { op: "page", page: "slots" })}<br/>
==========<br/>
（如果打不过敌人，就看看物品栏有没有更加强力的装备，并在战斗中使用更加强力的技能，点击快捷设置可以修改快捷技能物品的摆放）~<br/>
==========<br/>
${a(s, "我的状态", { op: "page", page: "status" })}`;
  },
  inspect(s) {
    const b = s.player.battle;
    if (!b) return `对方已离开<br/>${backGame(s)}`;
    if (!b.atk) return `${esc(b.name)}<br/>HP:${b.hp}/${b.max}<br/>${a(s, "返回战斗", { op: "page", page: "battle" })}<br/>`;
    const span = (pair) => `${pair[0]}-${pair[1]}`;
    return `${esc(b.name)}<br/>等级:${b.level}级<br/>体力:${b.hp}/${b.max}<br/>攻击:${span(b.atk)}<br/>防御:${span(b.def)}<br/>魔攻:${span(b.mag)}<br/>独立攻击:0<br/>独立防御:0<br/>自愈量：${b.regen || 0}<br/>攻击元素:冰+???&nbsp;&nbsp;火+???&nbsp;&nbsp;&nbsp;雷+???<br/>防御元素:冰+???&nbsp;&nbsp;火+???&nbsp;&nbsp;&nbsp;雷+???<br/>${a(s, "返回战斗", { op: "page", page: "battle" })}<br/>==========<br/>${a(s, "我的状态", { op: "page", page: "status" })}`;
  },
  slots(s) {
    const slots = (s.player.slots && s.player.slots.length >= 9) ? s.player.slots : ["普攻", "", "", "", "", "", "", "", ""];
    let body = "[战斗场景快捷键设置]<br/>";
    slots.forEach((name, i) => {
      const label = i >= 7 ? `快捷键${i + 1}(宠物)` : `快捷键${i + 1}`;
      const shown = name || "选择";
      body += `${label}:${a(s, shown, { op: "page", page: "slotpick", arg: String(i) })}<br/>`;
    });
    return body + a(s, "返回游戏", { op: "page", page: s.player.battle ? "battle" : "scene" }) + "<br/>";
  },
  slotpick(s) {
    const i = Number(String(s.arg || "0").split(":")[0]);
    const cat = String(s.arg || "").includes(":") ? String(s.arg).split(":")[1] : "技能";
    const tabs = ["技能", "药品", "装备", "其它"].map((name) => name === cat ? name : a(s, name, { op: "page", page: "slotpick", arg: `${i}:${name}` })).join(" ");
    let body = `${tabs}<br/>请选择指定的技能作为快捷键以便在战斗中直接使用<br/>`;
    const add = (label, skill) => { body += `${a(s, label, { op: "slot", i, skill })}<br/>`; };
    if (cat === "技能") {
      add("查看", "查看");
      add("普攻", "普攻");
      const known = { slash: "挥砍", catch: "捕捉", wujin: "无尽", fengbo: "风波" };
      for (const id of s.player.skills || []) if (known[id]) add(`${known[id]}(1)`, known[id]);
    } else {
      const catName = cat === "药品" ? "药" : cat === "装备" ? "装备" : "其它";
      const rows = s.player.bag.filter((row) => ITEMS[row.id].cat === catName);
      if (!rows.length) body += "没有可以放入快捷键的物品<br/>";
      for (const row of rows) add(ITEMS[row.id].name, ITEMS[row.id].name);
    }
    return body + a(s, "返回快捷键设置", { op: "page", page: "slots" }) + "<br/>" + backGame(s);
  },
  gift_claim(s) {
    return `${flash(s)}${backScene(s)}`;
  },
  chief_big(s) {
    return `东海渔村<br/>【在未知巢穴杀掉【大螃蟹】x1】村长：有人在洞穴内发现了一只大螃蟹，希望你能除掉它，以解决祸患。【注意及时换装备与补血】<br/>
${a(s, "返回村长（【万能仙果】兑换）", { op: "npc", id: "chief" })}<br/>${backGame(s)}`;
  },
  chief_big_done(s) {
    return `${flash(s)}【跟村长说话】村长：这下好了，解决了螃蟹祸患。<br/>
${a(s, "返回村长（【万能仙果】兑换）", { op: "npc", id: "chief" })}<br/>${backGame(s)}`;
  },
  chief_leave(s) {
    return `${flash(s)}【在码头处从船长传送到长安城与店小二说话】村长：这是给你的船票，你去码头找船夫吧，他会送你出村的。顺便将这封信带给南城客栈的店小二。走之前看看渔村的村民吧，大家都舍不得你离开！对了，长安当铺的董老板，曾与我有点交情，有什么困难，可以去找他！<br/>
${a(s, "快速进行任务(100两)", { op: "quick" })}<br/>
-----------------------------<br/>-----------------------------<br/>
${a(s, "返回村长（【万能仙果】兑换）", { op: "npc", id: "chief" })}<br/>${backGame(s)}`;
  },
  boat_ask(s) {
    return `${flash(s)}东海渔村<br/>船夫：小伙子你要去哪啊？有船票没？<br/>${a(s, "返回游戏", { op: "npc", id: "boat" })}<br/>`;
  },
  boat_show(s) {
    return `${esc(s.player.name)}：你是说这个吗？<br/>${a(s, "继续", { op: "npc", id: "boat" })}<br/>`;
  },
  boat_go(s) {
    return `${flash(s)}东海渔村<br/>船夫：就是它了。上船吧，你坐好了。开船咯~<br/>
${a(s, "返回船夫（传送）", { op: "npc", id: "boat" })}<br/>${backGame(s)}`;
  },
  boat_list(s) {
    const go = s.player.quests.train === "city" || s.player.quests.train === "waiter"
      ? `${a(s, "长安城（免费）", { op: "page", page: "sect" })}<br/>`
      : "";
    return `码头（去长安）<br/>船夫：我是这里的船老大，想离开渔村找我就对了。<br/>要移动到那个区域？<br/>${go}=====================<br/>${backGame(s)}`;
  },
  sect(s) {
    return `你已经来到了【长安城】想要在西游世界更好的行走，必须要进入一个门派学习更高的武学！<br/>请选择您的所属门派<br/>
龙宫（物攻）<br/>说这龙王于天庭中官非极品，但在凡间却数他四人为尊。近年来凡间出了若干异人，专和龙王作对，使得龙宫水族与日俱减。且因龙族之庞大，难免出些不肖子弟。为了一面清理门户，一面与外敌对抗，东海龙王敖广力创龙宫一派，希望收罗天下有识之士，借以壮大龙宫。<br/>${a(s, "拜师", { op: "join", sect: "longgong" })}<br/>
将军府（物攻）<br/>唐高祖李渊由太原起兵，短短几十年间打下了李家天下，不靠着秦王李世民手下网罗的一批文人武将是不可能的。这般将领中又以秦琼，罗成，和程咬金三人立功最多。<br/>拜师<br/>
方寸山（魔攻）<br/>灵台方寸山开山祖师是菩提祖师。方寸山门规严谨，要求门下弟子做事端庄。武功方面初进极易，而后对悟性要求极高。<br/>拜师<br/>
--------------<br/>${a(s, "返回十字街头", { op: "move", to: "cross" })}<br/>${backGame(s)}`;
  },
  waiter_ask(s) {
    return `长安城<br/>店小二：你就是东海渔村村长介绍你来的？<br/>${a(s, "返回店小二", { op: "npc", id: "waiter" })}<br/>${backGame(s)}`;
  },
  waiter_done(s) {
    return `${flash(s)}长安城<br/>【10级后跟店小二说话，可以使用蟠桃或者做其他支线任务】${esc(s.player.name)}：嗯，小二哥，这有村长给你的信。店小二：我知道了，我这儿还有事，等你10级了再来找我把！你可以去当铺董老板那儿看看又没有合适的鞋子！<br/>
${a(s, "返回店小二", { op: "npc", id: "waiter" })}<br/>${backGame(s)}`;
  },
  sect_joined(s) {
    return `你已经成功拜入东海龙宫门下！成为了一名龙宫虾兵！这是师门给你的一点礼物，希望你为了龙宫的壮大多多努力！<br/>
${flash(s)}
${a(s, "继续", { op: "page", page: "scene" })}<br/>`;
  },
  innquest(s) {
    return `【主】南城客栈<br/>任务起始NPC：店小二<br/>所在地点：长安城南城客栈<br/>${backGame(s)}`;
  },
  boss_wait(s) {
    return `海贼头子3分钟后将会刷新。<br/>${backGame(s)}`;
  },
  waiter_work(s) {
    return `(南城客栈)<br/>【在南城客栈招呼黑衣客人】店小二：虽然是村长介绍你来的，不过也要自食其力，你就帮我招呼下客人～挣点零花钱吧！手脚麻利点！～别偷懒～${esc(s.player.name)}：哦～<br/>
${a(s, "返回店小二", { op: "npc", id: "waiter" })}<br/>${backGame(s)}`;
  },
  sleep_poor(s) {
    return `你这么点钱都没有还想睡客栈？<br/>${backGame(s)}`;
  },
  niuda(s) {
    return `客栈睡房<br/>一位一脸胡子的大汉，正躺在床上闭目养神。<br/>${a(s, "攻击牛大呼", { op: "page", page: "niuda" })}<br/>牛大呼：我睡觉呼噜大，一般人都受不了的！<br/>=====================<br/>${backGame(s)}`;
  },
  leader(s) {
    return `客栈睡房<br/>${a(s, "攻击黑衣头领", { op: "page", page: "leader" })}<br/>=====================<br/>${backGame(s)}`;
  },
  thug(s) {
    return `客栈睡房<br/>=====================<br/>${backGame(s)}`;
  },
  waiter_shop(s) {
    return `南城客栈<br/>一个忙忙碌碌的店小二，正在招呼客人。<br/>卖东西<br/>1000两购买“村长的信”<br/>店小二：客官！吃点什么？要不要间上好的客房？<br/>=====================<br/>${backGame(s)}`;
  },
};

const MOBS_INTRO = "一只螃蟹～";
