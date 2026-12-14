---
title: Overview
tags: [overview]
cssclasses:
  - zz-home
---

# 🗺 Overview
← [[Home]] · [[TO DO]] · [[Working Towards]]

*Everything at a glance: exams, open to-dos, money, content and certificates. It all updates by itself from the notes.*

```dataviewjs
// 🗺 Overview: exams, open to-dos per area, money, content, certificates. Everything is read live from the notes.
const css = `.zo{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px;margin:8px 0}
.zo-c{border:1px solid var(--background-modifier-border);border-radius:12px;padding:10px 14px;background:var(--background-secondary)}
.zo-c h4{margin:0 0 6px}.zo-r{display:flex;justify-content:space-between;gap:8px;padding:2px 0}
.zo-m{color:var(--text-muted);font-size:.85em}.zo-b{height:6px;border-radius:4px;background:var(--background-modifier-border);margin:2px 0 6px}
.zo-b>div{height:6px;border-radius:4px;background:var(--interactive-accent)}`;
const root = dv.el("div", "", { cls: "zo" }); root.createEl("style", { text: css });
const base = dv.current().file.folder ? dv.current().file.folder + "/" : "";
const card = t => { const c = root.createEl("div", { cls: "zo-c" }); c.createEl("h4", { text: t }); return c; };
const row = (c, l, r) => { const d = c.createEl("div", { cls: "zo-r" }); d.append(dv.el("span", l)); d.createEl("span", { cls: "zo-m", text: r }); return d; };
const bar = (c, pc) => { const b = c.createEl("div", { cls: "zo-b" }); b.createEl("div", { attr: { style: `width:${pc}%` } }); };
const read = async p => { const f = app.vault.getAbstractFileByPath(p); return f ? await app.vault.cachedRead(f) : ""; };
const days = d => Math.round((new Date(String(d).slice(0, 10) + "T12:00") - new Date()) / 864e5);

// 1) exams + learning checklists
const ex = card("🎓 Exams + learning");
const lists = dv.pages().where(p => p.exam_date && p.file.path.startsWith(base)).sort(p => String(p.exam_date));
if (!lists.length) ex.createEl("div", { cls: "zo-m", text: "No learning checklists yet (a note with exam_date in its properties)." });
for (const p of lists) {
  const t = await read(p.file.path), done = (t.match(/- \[x\]/gi) || []).length, all = (t.match(/- \[[ x]\]/gi) || []).length, pc = all ? Math.round(done / all * 100) : 0;
  row(ex, `[[${p.file.name}|${p.exam_label || p.file.name}]]`, `${pc}% · ${days(p.exam_date)} days`); bar(ex, pc);
}

// 2) open to-dos per area (top folder)
const td = card("✅ Open to-dos per area");
const counts = {};
for (const f of app.vault.getMarkdownFiles().filter(f => f.path.startsWith(base) && !f.path.includes("/Scripts/"))) {
  const n = ((await app.vault.cachedRead(f)).match(/^\s*[-*+] \[ \]/gm) || []).length; if (!n) continue;
  const rel = f.path.slice(base.length), area = rel.includes("/") ? rel.split("/")[0] : "General";
  counts[area] = (counts[area] || 0) + n;
}
const tot = Object.values(counts).reduce((a, b) => a + b, 0);
for (const [a, n] of Object.entries(counts).sort((x, y) => y[1] - x[1])) row(td, a, `${n}`);
row(td, "**Total**", `${tot}`);

// 3) money: accounts table in Budget Settings
const mo = card("💶 Money");
const bs = await read(base + "Money/Budget Settings.md"), i = bs.search(/^\| Account \| Emoji/m);
if (i >= 0) {
  const L = bs.slice(i).split("\n").filter(l => l.startsWith("|")).slice(2);
  let spend = 0, aside = 0;
  for (const l of L) { const c = l.split("|").map(x => x.trim()); const bal = parseFloat(c[3]) || 0, kind = c[6] || ""; if (kind) aside += bal; else spend += bal; row(mo, `${c[2]} ${c[1]}`, `€${bal.toFixed(2)}${kind ? " · " + kind : ""}`); }
  row(mo, "**To spend now**", `€${spend.toFixed(2)}`); row(mo, "Put aside", `€${aside.toFixed(2)}`);
}

// 4) content
const co = card("📱 Content");
const vids = dv.pages(`"${base}Social Media/YouTube/Content"`).where(p => p.stage), shorts = dv.pages(`"${base}Social Media/TikTok + Instagram"`).where(p => p.stage);
const by = ps => { const m = {}; for (const p of ps) m[p.stage] = (m[p.stage] || 0) + 1; return Object.entries(m).map(([k, v]) => `${v} ${k}`).join(" · ") || "–"; };
row(co, "📺 YouTube videos", by(vids)); row(co, "📸🎵 Shorts", by(shorts));
const next = vids.where(p => p.publish_date && p.stage !== "published" && days(p.publish_date) >= 0).sort(p => String(p.publish_date)).first();
if (next) row(co, `Next upload: [[${next.file.name}]]`, String(next.publish_date).slice(0, 10));

// 5) certificates
const ce = card("📜 Certificates");
const ct = await read(base + "Growth/Certificates.md");
const st = (ct.match(/^\| \d+ \|.*$/gm) || []).map(l => l.split("|").slice(-2, -1)[0].trim());
row(ce, "✅ done", `${st.filter(s => s.includes("✅")).length}`); row(ce, "🔜 next", `${st.filter(s => s.includes("🔜")).length}`); row(ce, "📝 planned", `${st.filter(s => s.includes("📝")).length}`);
```

## 🧭 Where everything is
| Area | Start here |
|---|---|
| 📋 Daily | [[Home]] · [[TO DO]] · [[Calendar]] · [[Focus Timer]] |
| 🚀 Growth | [[Working Towards]] · [[Certificates]] · [[Portfolio]] · [[Weekly Review]] |
| 💪 Body | [[Body]] · [[Workouts]] · [[Golf]] · [[Food]] |
| 💶 Money | [[Money]] · [[Budget Settings]] · [[Savings Goals]] |
| 🎓 Uni | [[Uni]] · [[Statistics Learning Checklist]] |
| 💼 Work & Business | [[Business]] · [[Part-time Job]] · [[Project ideas]] |
| 📱 Social Media | [[Social Media]] · [[YouTube]] · [[TikTok]] · [[Instagram]] |
