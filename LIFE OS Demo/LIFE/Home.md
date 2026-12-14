---
title: Home
tags:
  - home
cssclasses:
  - zz-home
todo_order:
  - General
  - Money
  - Work & Business
  - Part-time Job
  - Uni
  - Social Media
  - Growth
  - Body
  - Calendar
---

```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/home", {base: B, mode: "hero"});
```

```dataviewjs
// 🎯 Focus: today · this week · this month · every week. Stored in the callout at the top of TO DO.
const f = app.vault.getFiles().find(x => x.path.endsWith("LIFE/TO DO.md"));
const pad = n => String(n).padStart(2, "0"), ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const now = new Date(), TODAY = ymd(now), MON = (() => { const d = new Date(now); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); })(), MONTH = TODAY.slice(0, 7);
const SECS = [["today", "☀️ Today", TODAY], ["week", "📅 This week", MON], ["month", "🗓 This month", MONTH], ["every", "🔁 Every week", ""]];
const KEY = { "today": /^today/i, "week": /^this week/i, "month": /^this month/i, "every": /^every week/i };
const NAME = { today: "Today", week: "This week", month: "This month", every: "Every week" };
const parse = text => {
  const L = text.split("\n"), i = L.findIndex(l => /^>\s*\[!\w+\][+-]?\s*🎯 Focus/.test(l));
  const data = { today: { date: "", items: [] }, week: { date: "", items: [] }, month: { date: "", items: [] }, every: { date: "", items: [] } };
  if (i < 0) return { L, start: -1, end: -1, data };
  let j = i + 1, cur = null;
  for (; j < L.length && L[j].startsWith(">"); j++) {
    const t = L[j].replace(/^>\s?/, "");
    const h = /^\*\*(.+?)\*\*/.exec(t);
    if (h) { const k = Object.keys(KEY).find(k => KEY[k].test(h[1])); cur = k || null; if (k) { const d = /(\d{4}-\d{2}(?:-\d{2})?)/.exec(h[1]); data[k].date = d ? d[1] : ""; } continue; }
    const m = /^- (?:\[( |x|X)\] )?(.+)$/.exec(t);
    if (m && cur) data[cur].items.push({ done: !!m[1] && m[1] !== " ", text: m[2] });
  }
  return { L, start: i, end: j, data };
};
const build = data => {
  const out = ["> [!tip] 🎯 Focus"];
  for (const [k] of SECS) {
    const d = data[k]; out.push(`> **${NAME[k]}${d.date ? " · " + d.date : ""}**`);
    for (const it of d.items) out.push(k === "every" ? `> - ${it.text}` : `> - [${it.done ? "x" : " "}] ${it.text}`);
    out.push(">");
  }
  out.push("> *Edit it right on Home (tick, ✕, ＋ add, 🔄 new day/week/month) or here.*");
  return out;
};
const save = async fn => { const sc = box.closest(".cm-scroller, .markdown-preview-view"); if (sc) window.__zzfScroll = { top: sc.scrollTop, t: Date.now() }; await app.vault.process(f, text => { const p = parse(text); fn(p.data); const blk = build(p.data); if (p.start < 0) { const L = text.split("\n"); L.splice(3, 0, "", ...blk, ""); return L.join("\n"); } p.L.splice(p.start, p.end - p.start, ...blk); return p.L.join("\n"); }); await render(); };
const css = `.zzf{border:1px solid var(--background-modifier-border);border-left:4px solid var(--interactive-accent);border-radius:12px;padding:10px 14px;margin:8px 0;background:var(--background-secondary)}
.zzf-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:10px;margin-top:6px}
.zzf-card{background:var(--background-primary);border-radius:10px;padding:8px 10px}
.zzf-h{display:flex;justify-content:space-between;align-items:center;font-weight:700;margin-bottom:4px}
.zzf-row{display:flex;gap:6px;align-items:flex-start;padding:2px 0}.zzf-row:hover .zzf-x{opacity:1}
.zzf-row.done .zzf-t{text-decoration:line-through;opacity:.55}
.zzf-t{flex:1;min-width:0}.zzf-t p{margin:0;display:inline}
.zzf-x{opacity:0;cursor:pointer;border:none;background:none;color:var(--text-muted);padding:0 4px}
.zzf-add{width:100%;margin-top:4px;font-size:.9em}
.zzf-new{font-size:.75em;padding:1px 8px;border-radius:999px;cursor:pointer;background:var(--interactive-accent);color:var(--text-on-accent);border:none}
.zzf-muted{font-size:.75em;color:var(--text-muted);font-weight:400}`;
const box = dv.el("div", "", { cls: "zzf" });
const render = async () => {
  const { data } = parse(f ? await app.vault.read(f) : "");
  box.innerHTML = ""; box.createEl("style", { text: css });
  const head = box.createEl("div", { attr: { style: "display:flex;justify-content:space-between;align-items:center" } });
  head.createEl("strong", { text: "🎯 Focus" });
  const ed = head.createEl("a", { text: "✏️ open in TO DO", attr: { href: "#", style: "font-size:.8em" } }); ed.onclick = e => { e.preventDefault(); app.workspace.getLeaf(false).openFile(f); };
  const grid = box.createEl("div", { cls: "zzf-grid" });
  for (const [k, label, cur] of SECS) {
    const d = data[k], card = grid.createEl("div", { cls: "zzf-card" }), h = card.createEl("div", { cls: "zzf-h" });
    const left = h.createEl("span", { text: label });
    const open = d.items.filter(i => !i.done).length;
    if (k !== "every") left.createEl("span", { cls: "zzf-muted", text: `  ${d.items.length - open}/${d.items.length}` });
    const stale = k !== "every" && d.date && d.date !== cur;
    if (k !== "every" && (stale || !d.date)) {
      const b = h.createEl("button", { cls: "zzf-new", text: k === "today" ? "🔄 new day" : k === "week" ? "🔄 new week" : "🔄 new month", attr: { title: "Remove ticked items, keep the open ones" } });
      b.onclick = () => save(D => { D[k].items = D[k].items.filter(i => !i.done); D[k].date = cur; });
    }
    if (stale) card.createEl("div", { cls: "zzf-muted", text: `from ${d.date}: open items carry over` });
    d.items.forEach((it, idx) => {
      const row = card.createEl("div", { cls: "zzf-row" + (it.done ? " done" : "") });
      if (k !== "every") { const cb = row.createEl("input", { attr: { type: "checkbox" } }); cb.checked = it.done; cb.onchange = () => save(D => { if (D[k].items[idx]) D[k].items[idx].done = cb.checked; }); }
      else row.createEl("span", { text: "•" });
      const t = row.createEl("span", { cls: "zzf-t" }); t.append(dv.el("span", it.text));
      const x = row.createEl("button", { cls: "zzf-x", text: "✕", attr: { title: "Remove" } }); x.onclick = () => save(D => { D[k].items.splice(idx, 1); });
    });
    const inp = card.createEl("input", { cls: "zzf-add", attr: { type: "text", placeholder: "＋ add (Enter)" } });
    inp.onkeydown = e => { if (e.key === "Enter" && inp.value.trim()) { const v = inp.value.trim().replace(/\n/g, " "); save(D => { D[k].items.push({ done: false, text: v }); if (k !== "every" && !D[k].date) D[k].date = cur; }); } };
  }
};
await render();
// keep the scroll position when Dataview re-renders Home after a change
const keep = window.__zzfScroll; if (keep && Date.now() - keep.t < 15000) { const sc = box.closest(".cm-scroller, .markdown-preview-view"); if (sc) for (const ms of [0, 150, 400, 900, 1600]) setTimeout(() => { sc.scrollTop = keep.top; }, ms); }
```


```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/finance", {base: B, mode: "add"});
```

```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/home", {base: B, mode: "sections"});
```
