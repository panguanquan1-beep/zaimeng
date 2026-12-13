import http from "http";
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { freshPlayer, dispatch } from "./src/logic.js";
import { renderView } from "./src/pages.js";
import { resetRefs, page } from "./src/render.js";
import { loadDb, saveDb } from "./src/store.js";
import { atkRange, defRange, magRange } from "./src/content.js";

const PORT = 4317;
let db = { sessions: [], world: null, login: 0 };
const sessions = new Map();

function persist() {
  db.sessions = [...sessions.values()].map((s) => {
    const { refs, flash, roster, counts, taken, ...rest } = s;
    return rest;
  });
  return saveDb(db);
}

function namesTaken(name, except) {
  for (const s of sessions.values()) {
    if (s.player && s.player !== except && s.player.name === name) return true;
  }
  return false;
}

function roster() {
  const rows = [];
  for (const s of sessions.values()) {
    if (!s.player) continue;
    const p = s.player;
    const atk = atkRange(p);
    const def = defRange(p);
    const mag = magRange(p);
    rows.push({
      name: p.name, level: p.level, hp: p.hp,
      atk: atk[1], def: def[1], mag: mag[1],
      charm: p.charm || 0, cup: p.cupPick || "",
    });
  }
  return rows;
}

function onlineCount() { return [...sessions.values()].filter((s) => s.player).length; }

function decorate(s) {
  s.world = db.world;
  s.flash = s.flash || [];
  s.roster = roster();
  s.counts = { reg: onlineCount(), login: db.login || 0, online: onlineCount() };
  s.taken = (name, except) => namesTaken(name, except);
  return s;
}

async function render(s) {
  decorate(s);
  resetRefs(s);
  const html = page(s, renderView(s));
  await persist();
  return html;
}

function readBody(req) {
  return new Promise((resolve) => {
    const chunks = [];
    let size = 0;
    req.on("data", (c) => {
      size += c.length;
      if (size > 8192) { req.destroy(); resolve({}); return; }
      chunks.push(c);
    });
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      const out = {};
      for (const part of raw.split("&")) {
        if (!part) continue;
        const [k, v] = part.split("=");
        try {
          const key = decodeURIComponent(k.replace(/\+/g, " ")).slice(0, 40);
          out[key] = decodeURIComponent((v || "").replace(/\+/g, " ")).slice(0, 200);
        } catch { /* skip a bad field */ }
      }
      resolve(out);
    });
  });
}

function cookieSid(req) {
  const h = req.headers.cookie || "";
  const m = h.match(/(?:^|;\s*)sid=([^;]+)/);
  return m ? m[1] : "";
}

function crossSite(req) {
  const site = req.headers["sec-fetch-site"];
  if (!site) {
    const origin = req.headers.origin;
    return !origin || origin === "null";
  }
  return site !== "same-origin" && site !== "none";
}

function sessionOf(req, res) {
  let sid = cookieSid(req);
  let s = sid && sessions.get(sid);
  if (!s) {
    sid = crypto.randomBytes(8).toString("hex");
    s = { sid, phase: "register", view: "register", story: 0, player: null, suggest: Math.floor(Math.random() * 4) };
    sessions.set(sid, s);
    res.setHeader("Set-Cookie", `sid=${sid}; Path=/; HttpOnly; SameSite=Lax`);
  }
  return s;
}

function apply(s, action) {
  s.flash = [];
  if (action.op === "reg") {
    const name = String(action.name || "").trim();
    if (!name || [...name].length > 6) {
      s.flash.push("名字长度不能超过限制");
      s.view = "register";
      return;
    }
    if (namesTaken(name)) {
      s.flash.push(`你输入的名字“${name}”已被人占用，请使用“${name}01”等`);
      s.view = "register";
      return;
    }
    s.player = freshPlayer(name, action.sex === "1" ? 1 : 0);
    s.phase = "story";
    s.story = 0;
    s.view = "story";
    db.login = (db.login || 0) + 1;
    return;
  }
  if (!s.player && !["story", "page", "home", "enter"].includes(action.op)) {
    s.view = "register";
    return;
  }
  dispatch(s, action);
}

const pub = path.join(process.cwd(), "public");
const types = { ".css": "text/css; charset=utf-8", ".svg": "image/svg+xml", ".png": "image/png", ".img": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg" };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://127.0.0.1");
  if (req.method === "GET" && url.pathname !== "/" && url.pathname !== "/go") {
    let rel = "";
    try { rel = decodeURIComponent(url.pathname).replace(/^\/+/, ""); } catch { res.writeHead(400); res.end(); return; }
    const file = path.normalize(path.join(pub, rel));
    if (file !== pub && !file.startsWith(pub + path.sep)) { res.writeHead(403); res.end("forbidden"); return; }
    if (fs.existsSync(file) && fs.statSync(file).isFile()) {
      let type = types[path.extname(file)] || "application/octet-stream";
      if (path.extname(file) === ".img") {
        const head = Buffer.alloc(3);
        const fd = fs.openSync(file, "r");
        fs.readSync(fd, head, 0, 3, 0);
        fs.closeSync(fd);
        type = head[0] === 0xff && head[1] === 0xd8 ? "image/jpeg" : "image/png";
      }
      res.writeHead(200, { "Content-Type": type });
      fs.createReadStream(file).pipe(res);
      return;
    }
    res.writeHead(404); res.end("not found"); return;
  }
  if (req.method !== "GET" && req.method !== "POST") { res.writeHead(405); res.end(); return; }
  const changing = req.method === "POST" || url.pathname === "/go" || url.pathname === "/jump";
  if (changing && crossSite(req)) { res.writeHead(403); res.end("forbidden"); return; }

  const s = sessionOf(req, res);
  if (req.method === "POST" && (url.pathname === "/reg" || url.pathname === "/act" || url.pathname === "/jump")) {
    const body = await readBody(req);
    if (url.pathname === "/jump") {
      const n = parseInt(body.n, 10);
      const action = s.refs && s.refs[n - 1];
      if (!action) s.flash = ["参考号不对"];
      else apply(s, action);
    } else if (url.pathname === "/reg") apply(s, { op: "reg", name: body.name, sex: body.sex });
    else apply(s, body);
    await persist();
    res.writeHead(302, { Location: "/" });
    res.end();
    return;
  }
  if (url.pathname === "/go") {
    const n = parseInt(url.searchParams.get("n"), 10);
    const action = s.refs && s.refs[n - 1];
    if (!action) s.flash = ["参考号不对"];
    else apply(s, action);
    await persist();
    res.writeHead(302, { Location: "/" });
    res.end();
    return;
  }
  const html = await render(s);
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(html);
});

const loaded = await loadDb();
db = loaded;
if (!db.world) db.world = { chat: [], mail: [], countries: [], feedback: [] };
if (!db.sessions) db.sessions = [];
for (const s of db.sessions) sessions.set(s.sid, s);

server.listen(PORT, "127.0.0.1");
