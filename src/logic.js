import {
  ITEMS, MOBS, ROOMS, expNeed, maxHp, maxMp, atkRange, defRange, playerHit, monsterHit,
} from "./content.js";

let uid = 1;
function nextUid() { uid += 1; return uid; }
function roll(a, b) { return a + Math.floor(Math.random() * (b - a + 1)); }

export function freshPlayer(name, sex) {
  const p = {
    name, sex,
    id: 10000000 + Math.floor(Math.random() * 8000000),
    level: 1, exp: 95, silver: 1314,
    hp: 92, mp: 24,
    title: "普通百姓", vip: 0, kill: false,
    sign: "这家伙很懒,什么都没有留下.",
    soul: 0, fame: 0, charm: 0,
    room: "chief",
    bag: [], store: [],
    equip: { weapon: null, head: null, body: null },
    quests: {
      worry: "have", crab: "", crabs: 0, turtle: "", donkey: "", claw: "", train: "", caves: 0, big: 0,
      cargo: "", boxes: 0, coast: "", pirates: 0,
    },
    sect: "",
    elderGift: false,
    furnaceUsed: false,
    skills: [],
    giftsClaimed: false,
    settings: {
      pic: true, pub: true, country: true, pm: true, scene: true, battle: true,
      keep: true, msgCount: 3, listSize: 8, chatOn: true, rejectGift: false,
    },
    phone: "", qkl: "", qklOn: false, qklOk: true,
    blacklist: [],
    friends: [],
    partner: "", master: "", pupils: [],
    country: "",
    house: "",
    pet: null,
    battle: null,
    slots: ["普攻", "", "", "", "", "", "", "", ""],
    wheel: { a: "A", b: "A", c: "A", spins: 0 },
    beanSide: "",
    noticed: false,
    chiefStep: 0,
    auction: [],
    pass: "",
    starterShown: false,
    talentTab: "wu",
    cupPick: "",
  };
  give(p, "rice", 10);
  give(p, "wine", 10);
  give(p, "sword", 1);
  give(p, "scarf", 1);
  give(p, "gift1", 1);
  give(p, "peach", 3);
  p.hp = maxHp(p);
  p.mp = maxMp(p);
  return p;
}

export function give(p, id, n) {
  const def = ITEMS[id];
  if (!def) return;
  if (def.slot) {
    for (let i = 0; i < n; i++) p.bag.push({ uid: nextUid(), id, n: 1 });
    return;
  }
  const row = p.bag.find((x) => x.id === id && !ITEMS[id].slot);
  if (row) row.n += n;
  else p.bag.push({ uid: nextUid(), id, n });
}

export function take(p, id, n) {
  let left = n;
  for (const row of p.bag) {
    if (row.id !== id) continue;
    const u = Math.min(row.n, left);
    row.n -= u; left -= u;
    if (!left) break;
  }
  p.bag = p.bag.filter((x) => x.n > 0);
  return left === 0;
}

export function count(p, id) {
  return p.bag.filter((x) => x.id === id).reduce((s, x) => s + x.n, 0);
}

export function bagWeight(p) {
  return p.bag.reduce((s, x) => s + x.n * (ITEMS[x.id].w ?? 1), 0);
}
export function storeWeight(p) {
  return p.store.reduce((s, x) => s + x.n * (ITEMS[x.id].w ?? 1), 0);
}

function addExp(p, n, flash) {
  p.exp += n;
  flash.push(`经验+${n}`);
  let guard = 0;
  while (p.level < 99 && p.exp >= expNeed(p.level) && guard < 30) {
    p.exp -= expNeed(p.level);
    p.level += 1;
    p.hp = maxHp(p);
    p.mp = maxMp(p);
    flash.push(`升级了，你目前为${p.level}级！`);
    guard += 1;
  }
}

function heal(p, n) { p.hp = Math.min(maxHp(p), p.hp + n); }
function mana(p, n) { p.mp = Math.min(maxMp(p), p.mp + n); }

export function dispatch(s, action) {
  const flash = s.flash;
  const p = s.player;
  const op = action.op;
  if (op === "page") { s.view = action.page; s.arg = action.arg ?? null; return; }
  if (op === "home") { s.phase = "portal"; s.view = "portal"; return; }
  if (op === "enter") {
    if (p && p.qklOn && !p.qklOk) { s.view = "qkl_ask"; return; }
    if (!p.noticed) { s.phase = "notice"; s.view = "notice"; return; }
    s.phase = "play"; s.view = "scene"; return;
  }
  if (op === "story") {
    if (action.step === "dream") { s.story = 3; s.view = "story"; return; }
    if (action.step === "left") { s.phase = "notice"; s.view = "notice"; return; }
    if (action.step === "replay") { s.story = 3; s.view = "story"; return; }
    s.story += 1;
    if (s.story > 3) { s.phase = "notice"; s.view = "notice"; }
    else s.view = "story";
    return;
  }
  if (op === "notice_ok") { p.noticed = true; s.phase = "play"; s.view = "scene"; return; }
  if (!p) { s.view = "register"; return; }

  if (op === "move") {
    if (p.battle) { s.view = "battle"; return; }
    p.room = action.to; s.view = "scene"; return;
  }
  if (op === "town") {
    if (!take(p, "scroll", 1)) { flash.push("没有回城卷。"); s.view = "scene"; return; }
    flash.push("失去回城卷x1");
    p.battle = null;
    if (p.room.startsWith("b") || p.room.startsWith("c") || p.room.startsWith("coast") || p.room === "tent" || p.room === "nest" || p.room === "gate") p.room = "square";
    s.view = "scene"; return;
  }
  if (op === "quick") {
    if (p.quests.crab !== "have") { flash.push("现在没有可以快速进行的任务。"); s.view = "scene"; return; }
    if (p.silver < 100) { flash.push("银两不足100两。"); s.view = "scene"; return; }
    p.silver -= 100; flash.push("银两-100");
    p.room = "b2_1"; s.view = "scene"; return;
  }
  if (op === "npc") return npc(s, action.id, flash);
  if (op === "chief_go") return chiefContinue(s);
  if (op === "zhang_go") { p.room = "wangnan"; p.battle = null; s.view = "scene"; return; }
  if (op === "welfare") { s.view = action.page || "welfare"; s.arg = action.arg || ""; return; }
  if (op === "fight") return startFight(s, action.id || "crab");
  if (op === "join") return joinSect(s);
  if (op === "skill_default") {
    p.skillDefault = action.id && p.skills.includes(action.id) ? action.id : "";
    s.view = "skill"; s.arg = p.skillDefault || p.skills[0] || ""; return;
  }
  if (op === "attack") return attack(s, flash, action.skill);
  if (op === "inspect") { s.view = "inspect"; return; }
  if (op === "slot_empty") { flash.push("这个快捷是空的。"); s.view = "battle"; return; }
  if (op === "use") return useItem(s, action.uid, flash);
  if (op === "equip") return equip(s, action.uid, flash);
  if (op === "unequip") {
    const uid = p.equip[action.slot];
    const row = uid && p.bag.find((x) => x.uid === uid);
    if (row) flash.push(`你卸下了${ITEMS[row.id].name}`);
    p.equip[action.slot] = null;
    s.view = "equip"; return;
  }
  if (op === "search") { s.view = "bag"; s.arg = String(action.kw || ""); return; }
  if (op === "bagcat") { s.view = "bag"; s.arg = action.cat || ""; return; }
  if (op === "lv10_ok") { p.sawLv10 = true; s.view = "scene"; return; }
  if (op === "claim_banner") {
    if (p.level < 10) { s.view = "scene"; return; }
    p.giftsClaimed = true;
    give(p, "cloak", 1);
    flash.push("继续加油！升级还有更多豪礼哟！");
    flash.push("得到【海贼头子的飘逸斗篷】x1");
    s.view = "gift_claim"; return;
  }
  if (op === "toggle") {
    p.settings[action.key] = !p.settings[action.key];
    s.view = action.back || "display"; return;
  }
  if (op === "display_save") {
    p.settings.keep = action.keep !== "0";
    let mc = parseInt(action.msg, 10); if (!(mc >= 1 && mc <= 20)) mc = 3;
    let ls = parseInt(action.list, 10); if (!(ls >= 1 && ls <= 40)) ls = 8;
    p.settings.msgCount = mc; p.settings.listSize = ls;
    s.view = "display"; return;
  }
  if (op === "phone") {
    p.phone = String(action.tel || "").replace(/\D/g, "").slice(0, 11);
    s.view = "phone"; return;
  }
  if (op === "qkl_on") { s.view = "qkl_set"; return; }
  if (op === "qkl_set") {
    const neu = String(action.neu || "");
    if (!neu) { s.view = "qkl_set"; return; }
    p.qkl = neu; p.qklOn = true; p.qklOk = true;
    flash.push("西游乾坤锁已开启。"); s.view = "func"; return;
  }
  if (op === "qkl_check") {
    if (p.qkl === String(action.pw || "")) { p.qklOk = true; s.phase = "play"; s.view = "scene"; return; }
    flash.push("密码不对。"); s.view = "qkl_ask"; return;
  }
  if (op === "chat_flag") { p.settings.chatOn = action.on === "1"; s.view = "scene"; return; }
  if (op === "gift_flag") {
    p.settings.rejectGift = action.reject === "1";
    flash.push(p.settings.rejectGift ? "已关闭！" : "已打开！");
    s.view = "gift_result"; return;
  }
  if (op === "logout") {
    s.phase = "portal"; s.view = "portal";
    if (p.qklOn) p.qklOk = false;
    return;
  }
  if (op === "save") { flash.push("保存数据成功"); s.view = "saved"; return; }
  if (op === "kill") { p.kill = !p.kill; s.view = "status"; return; }
  if (op === "rename") {
    const name = String(action.name || "").trim();
    if (!name || [...name].length > 6) { flash.push("名字长度不能超过限制"); s.view = "rename"; return; }
    if (s.taken && s.taken(name, p)) { flash.push(`你输入的名字“${name}”已被人占用，请使用“${name}01”等`); s.view = "rename"; return; }
    p.name = name; s.view = "status"; return;
  }
  if (op === "sign") {
    p.sign = String(action.sign || "").slice(0, 40) || p.sign;
    s.view = "status"; return;
  }
  if (op === "chat") {
    const text = String(action.text || "").trim().slice(0, 120);
    if (!text) { s.view = "chat"; return; }
    s.world.chat.push({ who: p.name, channel: action.channel || "pub", text, at: Date.now() });
    s.world.chat = s.world.chat.slice(-40);
    if (p.settings.keep) s.draft = text; else s.draft = "";
    s.view = "chat"; s.arg = action.channel || "pub"; return;
  }
  if (op === "pm") {
    const to = String(action.to || "").trim().slice(0, 12);
    const text = String(action.text || "").trim().slice(0, 80);
    if (to && text) {
      s.world.mail.push({ to, from: p.name, text, at: Date.now() });
      s.world.mail = s.world.mail.slice(-40);
    }
    s.view = "mail"; return;
  }
  if (op === "black_add") {
    const name = String(action.name || "").trim();
    if (name && !p.blacklist.includes(name)) p.blacklist.push(name);
    s.view = "black"; return;
  }
  if (op === "black_del") { p.blacklist = p.blacklist.filter((x) => x !== action.name); s.view = "black"; return; }
  if (op === "friend_add") {
    const name = String(action.name || "").trim();
    if (name && name !== p.name && !p.friends.includes(name)) p.friends.push(name);
    s.view = "friends_list"; return;
  }
  if (op === "wheel") return wheel(s, action, flash);
  if (op === "bean_put") {
    if (!take(p, "bean", 1)) { flash.push("你没有〖金豆〗。"); s.view = "fun"; return; }
    p.beanSide = action.side;
    flash.push(`你把〖金豆〗放在了${action.side === "L" ? "左手" : "右手"}。`);
    s.view = "fun"; return;
  }
  if (op === "bean_guess") {
    if (!p.beanSide) { flash.push("还没有人放金豆。"); s.view = "fun"; return; }
    if (action.side === p.beanSide) { give(p, "bean", 2); flash.push("猜中了，金豆归你。"); }
    else flash.push("没猜中。");
    p.beanSide = ""; s.view = "fun"; return;
  }
  if (op === "mole") {
    if (!take(p, "ticket", 1)) { flash.push("需要【游乐券】x1。"); s.view = "fun"; return; }
    if (Math.random() < 0.5) { give(p, "bean", 1); flash.push("打中了！得到〖金豆〗x1"); }
    else flash.push("地鼠跑了。");
    s.view = "fun"; return;
  }
  if (op === "country_make") {
    const name = String(action.name || "").trim();
    if ([...name].length < 2 || [...name].length > 6) { flash.push("国家名字2到6个字。"); s.view = "country_make"; return; }
    if (s.world.countries.find((c) => c.name === name)) { flash.push("已经有这个国家。"); s.view = "country_make"; return; }
    s.world.countries.push({ name, members: 1, cap: 30 });
    p.country = name;
    flash.push(`国家【${name}】建立了。`);
    s.view = "country"; return;
  }
  if (op === "country_join") {
    const ctry = s.world.countries.find((c) => c.name === action.name);
    if (!ctry) { s.view = "country_list"; return; }
    if (ctry.members >= ctry.cap) { flash.push("这个国家已经满了。"); s.view = "country_list"; return; }
    if (p.country && p.country !== ctry.name) {
      const old = s.world.countries.find((c) => c.name === p.country);
      if (old) old.members = Math.max(0, old.members - 1);
    }
    if (p.country !== ctry.name) ctry.members += 1;
    p.country = ctry.name;
    s.view = "country"; return;
  }
  if (op === "pass") {
    p.pass = String(action.pw || "").slice(0, 30);
    flash.push("密码已改。"); s.view = "portal"; return;
  }
  if (op === "cup") { p.cupPick = String(action.team || "").slice(0, 20); s.view = "rank"; s.arg = "cup"; return; }
  if (op === "feedback") {
    const text = String(action.text || "").trim().slice(0, 200);
    if (text) {
      s.world.feedback.push({ who: p.name, text, at: Date.now() });
      s.world.feedback = s.world.feedback.slice(-40);
    }
    s.view = "siege"; return;
  }
  if (op === "slot") {
    const i = Number(action.i);
    if (!p.slots || p.slots.length < 9) p.slots = ["普攻", "", "", "", "", "", "", "", ""];
    if (i >= 0 && i < 9) p.slots[i] = String(action.skill || "");
    s.view = "slots"; return;
  }
  if (op === "talent_tab") { p.talentTab = action.tab; s.view = "talent"; return; }
  if (op === "wh_in") {
    const row = p.bag.find((x) => x.uid === Number(action.uid));
    if (row) {
      p.store.push({ ...row });
      for (const slot of Object.keys(p.equip)) if (p.equip[slot] === row.uid) p.equip[slot] = null;
      p.bag = p.bag.filter((x) => x.uid !== row.uid);
    }
    s.view = "bag"; return;
  }
  if (op === "wh_out") {
    const i = p.store.findIndex((x) => x.uid === Number(action.uid));
    if (i >= 0) p.bag.push(p.store.splice(i, 1)[0]);
    s.view = "store"; return;
  }
  if (op === "shield") {
    if (p.level < 70) { s.view = "shield"; return; }
    p.shield = !p.shield; s.view = "shield"; return;
  }
  if (op === "auction_add") {
    const row = p.bag.find((x) => x.uid === Number(action.uid));
    const price = Math.max(1, parseInt(action.price, 10) || 1);
    if (row) {
      p.auction.push({ id: row.id, n: 1, price, uid: row.uid });
      if (ITEMS[row.id].slot || row.n === 1) p.bag = p.bag.filter((x) => x.uid !== row.uid);
      else row.n -= 1;
    }
    s.view = "auction_mine"; return;
  }
  s.view = s.view || "scene";
}

function npc(s, id, flash) {
  const p = s.player;
  s.arg = id;
  if (id === "chief") return talkChief(s);
  if (id === "fisher") return talkFisher(s);
  if (id === "huanhuan") return talkHuan(s);
  if (id === "jar") { s.view = p.level >= 60 ? "jar" : "jar_lock"; return; }
  if (id === "vendor") { s.view = "auction"; return; }
  if (id === "crab") return startFight(s, "crab");
  if (id === "cavecrab") return startFight(s, "cavecrab");
  if (id === "redzhen") { s.view = "zhen"; s.arg = "red"; return; }
  if (id === "icezhen") { s.view = "zhen"; s.arg = "ice"; return; }
  if (id === "jinao") { s.view = "camp"; return; }
  if (id === "xiaolan") {
    if (!p.quests.turtle) { p.quests.turtle = "have"; give(p, "scroll", 5); s.view = "xiaolan"; }
    else if (p.quests.turtle === "found") {
      p.quests.turtle = "done";
      addExp(p, 16510, s.flash);
      p.silver += 100;
      s.flash.push("银两+100");
      give(p, "petguide", 1);
      s.flash.push("得到宠物指南x1");
      s.view = "xiaolan_done";
    } else s.view = "xiaolan_back";
    return;
  }
  if (id === "ruyi") { s.view = "ruyi"; return; }
  if (id === "furnace") {
    if (!p.furnaceUsed) {
      p.furnaceUsed = true;
      give(p, "whitepill", 2);
      s.flash.push("一道白光闪过～～～");
      s.flash.push("得到〖白嫖丹〗x2");
    }
    s.view = "furnace"; return;
  }
  if (id === "zhang") {
    if (!p.quests.donkey) { p.quests.donkey = "have"; addExp(p, 600, s.flash); s.view = "zhang"; }
    else s.view = "zhang_wait";
    return;
  }
  if (id === "donkey") {
    if (p.quests.donkey === "have") {
      p.quests.donkey = "done";
      addExp(p, 3400, s.flash);
      p.silver += 800;
      s.flash.push("银两+800");
      give(p, "bundle", 1);
      give(p, "luckhp", 1);
      s.flash.push("得到藏起来的包袱x1");
      s.flash.push("得到【幸运仙丹(血)】x1");
    }
    s.view = "donkey"; return;
  }
  if (id === "wheel") { s.view = "fun"; return; }
  if (id === "turtle") return startFight(s, "turtle");
  if (id === "pirate") return startFight(s, "pirate");
  if (id === "box") return openBox(s);
  if (id === "boss") { s.view = "boss_wait"; return; }
  if (id === "dabao") return talkDabao(s);
  if (id === "niang") return talkNiang(s);
  if (id === "haisheng") {
    if (p.quests.claw === "done") { s.view = "haisheng_idle"; return; }
    if (p.quests.claw === "have" && count(p, "claw") >= 4) {
      take(p, "claw", 4);
      p.quests.claw = "done";
      addExp(p, 1200, s.flash);
      p.silver += 250;
      s.flash.push("银两+250");
      s.flash.push("失去蟹钳x4");
      s.view = "haisheng_done";
      return;
    }
    if (!p.quests.claw) p.quests.claw = "have";
    s.view = "haisheng";
    return;
  }
  if (id === "elder") return talkElder(s);
  if (id === "dock") { s.view = "dock"; return; }
  if (id === "boat") return talkBoat(s);
  if (id === "waiter") return talkWaiter(s);
  if (id === "sleep") {
    if (p.silver < 100000) { s.view = "sleep_poor"; return; }
    p.silver -= 100000;
    p.hp = maxHp(p);
    flash.push("银两-100000");
    s.view = "scene";
    return;
  }
  if (id === "niuda") { s.view = "niuda"; return; }
  if (id === "leader") { s.view = "leader"; return; }
  if (id === "thug") { s.view = "thug"; return; }
  if (id === "bigcrab") return startFight(s, "bigcrab");
  s.view = "npc";
  s.arg = id;
}

function talkChief(s) {
  const p = s.player;
  const flash = s.flash;
  if (p.chiefStep === 0) {
    p.chiefStep = 1;
    give(p, "scroll", 15);
    s.view = "chief1";
    return;
  }
  if (p.quests.crab === "have" && p.quests.crabs >= 4) {
    p.quests.crab = "done";
    addExp(p, 1375, flash);
    p.silver += 300;
    flash.push("银两+300");
    give(p, "boots", 1);
    flash.push("得到破皮靴x1");
    s.view = "chief_done";
    return;
  }
  if (p.quests.turtle === "done" && !p.quests.train) {
    p.quests.train = "hut";
    give(p, "scroll", 5);
    give(p, "wine", 10);
    s.view = "chief_hut";
    return;
  }
  if (p.quests.train === "chief2") {
    p.quests.train = "cave";
    give(p, "scroll", 7);
    s.view = "chief_cave";
    return;
  }
  if (p.quests.train === "cave" && p.quests.caves >= 4) {
    p.quests.train = "done";
    addExp(p, 1600, flash);
    p.silver += 400;
    flash.push("银两+400");
    give(p, "cap", 1);
    flash.push("得到牛皮帽x1");
    s.view = "chief_back";
    return;
  }
  if (p.quests.train === "done") {
    p.quests.train = "big";
    s.view = "chief_big";
    return;
  }
  if (p.quests.train === "big" && p.quests.big) {
    p.quests.train = "bigdone";
    addExp(p, 1950, flash);
    p.silver += 1000;
    flash.push("银两+1000");
    give(p, "shoes", 1);
    flash.push("得到牛皮鞋x1");
    s.view = "chief_big_done";
    return;
  }
  if (p.quests.train === "bigdone") {
    p.quests.train = "leave";
    addExp(p, 15600, flash);
    give(p, "boatticket", 1);
    give(p, "letter", 1);
    give(p, "peach3k", 1);
    give(p, "scroll", 10);
    flash.push("得到船票x1");
    flash.push("得到村长的信x1");
    flash.push("得到【三千年蟠桃】x1");
    flash.push("得到回城卷x10");
    s.view = "chief_leave";
    return;
  }
  s.view = "chief";
}

function talkFisher(s) {
  const p = s.player;
  const flash = s.flash;
  if (p.quests.train === "hut") {
    p.quests.train = "book";
    addExp(p, 13375, flash);
    give(p, "book", 1);
    give(p, "wine", 10);
    flash.push("得到打猎心得x1");
    flash.push("得到清酒x10");
    s.view = "fisher_teach";
    return;
  }
  if (p.skills.includes("slash") && (p.quests.train === "book" || p.quests.train === "chief2")) {
    s.view = "fisher_back";
    return;
  }
  if (p.skills.includes("slash")) {
    s.view = "fisher_idle";
    return;
  }
  s.view = "fisher_teach";
}

function talkDabao(s) {
  const p = s.player;
  if (p.quests.coast === "done" || (p.level < 8 && p.quests.coast !== "have")) { s.view = "dabao"; return; }
  if (p.quests.coast === "have" && p.quests.pirates >= 10) {
    p.quests.coast = "done";
    addExp(p, 13650, s.flash);
    p.silver += 1500;
    s.flash.push("银两+1500");
    give(p, "knife", 1);
    s.flash.push("得到剥鱼刀x1");
    s.view = "dabao_done";
    return;
  }
  if (!p.quests.coast) p.quests.coast = "have";
  s.view = "dabao_quest";
}

function talkNiang(s) {
  const p = s.player;
  const cargoOpen = p.level >= 8 || p.quests.cargo === "have";
  if (cargoOpen && p.quests.cargo === "have" && p.quests.boxes >= 4 && count(p, "chest") >= 4) {
    take(p, "chest", 4);
    p.quests.cargo = "done";
    addExp(p, 163000, s.flash);
    p.silver += 30000;
    s.flash.push("银两+30000");
    s.flash.push("失去宝箱x4");
    give(p, "fishcloak", 1);
    s.flash.push("得到渔夫斗篷x1");
    s.view = "niang_done";
    return;
  }
  if (cargoOpen && p.quests.cargo !== "done") {
    if (!p.quests.cargo) p.quests.cargo = "have";
    s.view = "niang_quest";
    return;
  }
  s.view = "niang";
}

function talkElder(s) {
  const p = s.player;
  if (p.level >= 6 && !p.elderGift) {
    p.elderGift = true;
    addExp(p, 600, s.flash);
    p.silver += 1000;
    s.flash.push("银两+1000");
    give(p, "bracelet", 1);
    s.flash.push("得到新人手镯x1");
    s.view = "elder_gift";
    return;
  }
  s.view = "elder";
}

function joinSect(s) {
  const p = s.player;
  if (p.sect === "longgong") { s.view = "sect_joined"; return; }
  p.sect = "longgong";
  p.title = "龙宫虾兵";
  addExp(p, 13250, s.flash);
  p.silver += 3255;
  s.flash.push("银两+3255");
  give(p, "fork", 1);
  give(p, "dragonfork", 1);
  give(p, "icebody", 1);
  give(p, "icehead", 1);
  give(p, "icefeet", 1);
  give(p, "iceguard", 1);
  give(p, "icewrist", 1);
  s.flash.push("得到铁叉x1");
  s.flash.push("得到五龙叉（40）x1");
  s.flash.push("得到〖玄冰战甲〗x1");
  s.flash.push("得到〖玄冰头盔〗x1");
  s.flash.push("得到〖玄冰战靴〗x1");
  s.flash.push("得到〖玄冰守护〗x1");
  s.flash.push("得到〖玄冰手镯〗x1");
  if (!p.skills.includes("wujin")) p.skills.push("wujin");
  if (!p.skills.includes("fengbo")) p.skills.push("fengbo");
  s.flash.push("学会了无尽");
  s.flash.push("学会了风波");
  s.view = "sect_joined";
}

function openBox(s) {
  const p = s.player;
  const room = ROOMS[p.room];
  if (p.quests.cargo === "have" && room && room.box === (p.quests.boxes || 0) + 1) {
    startFight(s, "boxguard");
    if (p.battle) p.battle.log = ["海贼:敢跟大爷我抢东西，找死"];
    return;
  }
  s.view = "scene";
}

function talkBoat(s) {
  const p = s.player;
  if (p.quests.train === "leave" && count(p, "boatticket") > 0 && !p.quests.boatAsked) {
    p.quests.boatAsked = 1;
    addExp(p, 200, s.flash);
    s.view = "boat_ask";
    return;
  }
  if (p.quests.boatAsked && count(p, "boatticket") > 0 && !p.quests.boatShow) {
    p.quests.boatShow = 1;
    s.view = "boat_show";
    return;
  }
  if (p.quests.boatShow && count(p, "boatticket") > 0) {
    take(p, "boatticket", 1);
    addExp(p, 146250, s.flash);
    p.silver += 50;
    s.flash.push("银两+50");
    s.flash.push("失去船票x1");
    p.quests.train = "city";
    s.view = "boat_go";
    return;
  }
  s.view = "boat_list";
}

function talkWaiter(s) {
  const p = s.player;
  if (p.quests.train === "waiter" && p.quests.innwork !== "have" && p.quests.innwork !== "done") {
    p.quests.innwork = "have";
    s.view = "waiter_work";
    return;
  }
  if (p.quests.train === "city" && count(p, "letter") > 0) {
    take(p, "letter", 1);
    addExp(p, 143800, s.flash);
    p.silver += 2000;
    s.flash.push("银两+2000");
    s.flash.push("失去村长的信x1");
    give(p, "peach", 1);
    s.flash.push("得到【小蟠桃】x1");
    p.quests.train = "waiter";
    s.view = "waiter_done";
    return;
  }
  if (!p.quests.waiterMet && p.quests.train === "city") {
    p.quests.waiterMet = 1;
    s.view = "waiter_ask";
    return;
  }
  s.view = "waiter_shop";
}

function talkHuan(s) {
  const p = s.player;
  if (p.quests.turtle === "have") {
    p.quests.turtle = "found";
    give(p, "scroll", 10);
  }
  s.view = "huan_found";
}

function chiefContinue(s) {
  const p = s.player;
  const flash = s.flash;
  if (p.quests.worry === "have") {
    p.quests.worry = "done";
    p.quests.crab = "have";
    addExp(p, 153, flash);
    give(p, "rice", 15);
    flash.push("得到饭团x15");
    s.view = "chief_crab";
    return;
  }
  if (p.quests.crab === "have" && p.quests.crabs >= 4) {
    p.quests.crab = "done";
    addExp(p, 1375, flash);
    p.silver += 300;
    flash.push("银两+300");
    give(p, "boots", 1);
    flash.push("得到破皮靴x1");
    s.view = "chief_done";
    return;
  }
  s.view = "chief_crab";
}

function startFight(s, mobId) {
  const p = s.player;
  const mob = MOBS[mobId] || MOBS.crab;
  if (p.hp <= 0) { s.flash.push("你已经站不稳了。"); s.view = "scene"; return; }
  p.battle = {
    id: mobId, name: mob.name, hp: mob.hp, max: mob.hp, cry: mob.cry, intro: mob.intro, log: [],
    heal: !!mob.heal || !!mob.regen, catchable: mob.catchable !== false, mpCost: 0,
    level: mob.level || 0, atk: mob.atk, def: mob.def, mag: mob.mag, regen: mob.regen || 0,
  };
  s.view = mob.intro ? "fight_intro" : "battle";
}

function attack(s, flash, skill) {
  const p = s.player;
  const b = p.battle;
  if (!b) { s.view = "scene"; return; }
  const mob = MOBS[b.id] || MOBS.crab;
  const slash = skill === "slash" && p.skills.includes("slash");
  const [alo, ahi] = atkRange(p);
  const mdef = mob.def ? roll(mob.def[0], mob.def[1]) : 0;
  let dmg = playerHit(roll(alo, ahi), p.level, mdef);
  if (skill === "wujin" || skill === "fengbo") {
    const cost = skill === "wujin" ? 7 : 10;
    if (p.mp < cost) { flash.push("内力不足"); s.view = "battle"; return; }
    p.mp -= cost;
    b.mpCost = cost;
    const base = skill === "wujin" ? 300 : 200;
    const ratio = skill === "wujin" ? 0.3 : 0.25;
    dmg = Math.max(1, Math.floor(base + ahi * ratio) - mdef);
  }
  if (slash) {
    const cost = Math.min(2, p.mp);
    p.mp -= cost;
    b.mpCost = cost;
  } else if (skill !== "wujin" && skill !== "fengbo") b.mpCost = 0;
  b.hp -= dmg;
  b.lastDmg = dmg;
  if (b.hp <= 0) {
    const lines = ["生命-0"];
    if (mob.exp) {
      addExp(p, mob.exp, lines);
    }
    if (!slash) lines.push(`${p.name}一拳揍向了${b.name}`);
    lines.push("你赢了这场战斗");
    p.soul = (p.soul || 0) + 1;
    if (b.id === "crab") {
      if (p.quests.crab === "have") {
        p.quests.crabs += 1;
        lines.push(`任务:螃蟹(${p.quests.crabs}/4)`);
      }
      if (roll(1, 4) === 1) {
        give(p, "claw", 1);
        lines.push("得到蟹钳x1");
        if (p.quests.claw === "have") lines.push(`任务:蟹钳(${Math.min(4, count(p, "claw"))}/4)`);
      }
    }
    if (b.id === "cavecrab" && p.quests.train === "cave") {
      p.quests.caves += 1;
      lines.push(`任务:洞穴蟹(${p.quests.caves}/4)`);
    }
    if (b.id === "bigcrab" && p.quests.train === "big") {
      p.quests.big = 1;
      lines.push("任务:【大螃蟹】(1/1)");
    }
    if (b.id === "boxguard" && p.quests.cargo === "have") {
      p.quests.boxes = (p.quests.boxes || 0) + 1;
      give(p, "chest", 1);
      lines.push("得到宝箱x1");
      lines.push(`任务:宝箱(${p.quests.boxes}/4)`);
    }
    if (b.id === "pirate" && p.quests.coast === "have") {
      p.quests.pirates = (p.quests.pirates || 0) + 1;
      lines.push(`任务:海贼(${p.quests.pirates}/10)`);
    }
    p.battle = null;
    s.win = lines;
    s.view = "battle_win";
    return;
  }
  let hit;
  if (mob.atk) {
    const [dlo, dhi] = defRange(p);
    hit = monsterHit(roll(mob.atk[0], mob.atk[1]), roll(dlo, dhi));
  } else hit = mob.hit || 1;
  p.hp = Math.max(0, p.hp - hit);
  b.lastHit = hit;
  b.log = slash
    ? ["生命-0"]
    : ["生命-0", "内力-0", `${p.name}一拳揍向了${b.name}`];
  b.enemyLine = `${b.name}向${p.name}使用了普攻[npc]！`;
  if (p.hp <= 0) {
    p.hp = maxHp(p);
    p.battle = null;
    flash.push("生命-0");
    flash.push(`${b.name}向${p.name}使用了普攻[npc]！`);
    flash.push(`你被${b.name}打死了`);
    s.view = "scene";
    return;
  }
  s.view = "battle";
}

function useItem(s, uid, flash) {
  const p = s.player;
  const row = p.bag.find((x) => x.uid === Number(uid));
  if (!row) { s.view = "bag"; return; }
  const def = ITEMS[row.id];
  if (def.slot) return equip(s, uid, flash);
  if (def.use === "heal" && def.power) {
    take(p, row.id, 1);
    const before = p.hp;
    heal(p, def.power);
    flash.push(`使用${def.name}`);
    flash.push(`生命+${p.hp - before}`);
  } else if (def.use === "heal" || def.use === "mana" || def.use === "exp") {
    flash.push(`${def.name}的使用结果，参考服这一下还没点开。`);
  }
  else if (def.use === "town") return dispatch(s, { op: "town" });
  else if (def.use === "gift1") {
    take(p, "gift1", 1);
    p.silver += 3000;
    give(p, "rice", 50);
    give(p, "wine", 20);
    give(p, "gift10", 1);
    give(p, "petexp", 10);
    flash.push("银两+3000");
    flash.push("得到饭团x50");
    flash.push("得到清酒x20");
    flash.push("失去新手礼包（1级）x1");
    flash.push("得到新手礼包（10级）x1");
    flash.push("得到【宠物经验卷（小）】x10");
  } else if (def.use === "book") {
    take(p, "book", 1);
    if (!p.skills.includes("slash")) p.skills.push("slash");
    if (!p.skillDefault) p.skillDefault = "slash";
    if (!p.slots[1]) p.slots[1] = "挥砍";
    if (p.quests.train === "book") p.quests.train = "chief2";
    flash.push("失去打猎心得x1");
    flash.push("学会了挥砍");
  } else if (def.use === "petguide") {
    take(p, "petguide", 1);
    if (!p.skills.includes("catch")) p.skills.push("catch");
    flash.push("失去宠物指南x1");
    flash.push("学会了捕捉");
  } else if (def.cat === "任务") flash.push("任务物品不能使用");
  else if (def.use === "later") flash.push("这个的使用结果，参考服这一下还没点开。");
  else flash.push("这个现在不能使用。");
  s.view = p.battle ? "battle" : "bag";
}

function equip(s, uid, flash) {
  const p = s.player;
  const row = p.bag.find((x) => x.uid === Number(uid));
  if (!row || !ITEMS[row.id].slot) { s.view = "bag"; return; }
  p.equip[ITEMS[row.id].slot] = row.uid;
  flash.push(`你装备了${ITEMS[row.id].name}`);
  s.view = "bag";
}

function wheel(s, action, flash) {
  const p = s.player;
  if (p.wheel.spins >= 300) { flash.push("今日转动次数已满。"); s.view = "fun"; return; }
  const bet = Math.max(0, parseInt(action.bet, 10) || 0);
  if (bet < 1) { flash.push("写下下注金额。"); s.view = "wheel"; return; }
  if (p.silver < bet) { flash.push("银两不够。"); s.view = "wheel"; return; }
  const marks = ["◆", "◇", "△"];
  p.wheel.a = marks[roll(0, 2)];
  p.wheel.b = marks[roll(0, 2)];
  p.wheel.c = marks[roll(0, 2)];
  p.wheel.spins += 1;
  p.silver -= bet;
  const { a, b, c } = p.wheel;
  if (a === b && b === c) { p.silver += bet * 50; flash.push(`三个一样，得到${bet * 50}两。`); }
  else if (a === b || b === c) { p.silver += bet * 5; flash.push(`两个靠在一起，得到${bet * 5}两。`); }
  else if (a === c) { p.silver += bet * 3; flash.push(`两个分开，得到${bet * 3}两。`); }
  else flash.push("三个不一样，输掉下注金额。");
  s.view = "fun";
}
