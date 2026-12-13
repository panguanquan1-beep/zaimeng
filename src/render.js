import { ZONE } from "./content.js";

export function esc(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function resetRefs(s) { s.refs = []; }

export function a(s, label, action, opt = {}) {
  const n = s.refs.length + 1;
  s.refs.push(action);
  const ak = opt.key ? ` accesskey="${esc(opt.key)}"` : "";
  const style = opt.color ? ` style="color:${opt.color}"` : "";
  const body = opt.raw ? label : esc(label);
  return `<a href="/go?n=${n}"${ak}${style}>${body}</a><span class="num">${n}</span>`;
}

export function clock() {
  const fmt = new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit", minute: "2-digit", hourCycle: "h23",
    year: "numeric", month: "numeric", day: "numeric", weekday: "long",
  });
  const parts = Object.fromEntries(fmt.formatToParts(new Date()).map((p) => [p.type, p.value]));
  const hm = `${parts.hour}:${parts.minute}`;
  const day = `${parts.year}年${parts.month}月${parts.day}日 ${parts.weekday}`;
  return { hm, day };
}

export function page(s, inner) {
  const foot = `<form class="jump" action="/jump" method="post">参考号<input name="n" maxlength="4" style="-wap-input-format:*N"/> <input type="submit" value="前往"/></form>`;
  return `<!DOCTYPE html PUBLIC "-//WAPFORUM//DTD XHTML Mobile 1.0//EN" "http://www.wapforum.org/DTD/xhtml-mobile10.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8"/>
<title>${esc(ZONE)}</title>
<link href="/game.css" type="text/css" rel="stylesheet"/>
<link href="/wap.css" type="text/css" rel="stylesheet"/>
</head>
<body><div class="sheet"><p>
${inner}
</p>
${foot}
</div></body></html>`;
}

export function lines(text) {
  return esc(text).replace(/\n/g, "<br/>");
}

export function backGame(s) {
  return `${a(s, "返回游戏", { op: "page", page: "scene" }, { key: "0" })}<br/>`;
}
export function backScene(s) {
  return `${a(s, "返回游戏", { op: "page", page: "scene" })}<br/>${a(s, "返回场景", { op: "page", page: "scene" })}<br/>`;
}
