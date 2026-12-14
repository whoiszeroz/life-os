---
title: YouTube
tags: [social, platform]
platform_key: youtube
status: active
goal: "500 subscribers in year 1"
---

# 📺 YouTube
← [[Social Media]] · [[Instagram]] · [[TikTok]]

> [!info] Plan · status: **active**
> **1 long video (16:9) every Wednesday.** No Shorts. Main platform: build up the video library first.

```dataviewjs
// content planned for this platform + latest stats
const me = dv.current(), key = String(me.platform_key || "").toLowerCase(), match = String(me.match || key).toLowerCase().split(",").map(s => s.trim());
const notes = dv.pages(`"${me.file.folder}/Content"`).where(p => p.stage || p.file.path.includes("/Done/"));
const order = { idea: 0, script: 1, filming: 2, editing: 3, scheduled: 4, published: 5, done: 6 };
const open = notes.where(p => String(p.stage || "") !== "published" && !p.file.path.includes("/Done/")).sort(p => order[String(p.stage || "idea").toLowerCase()] ?? 0, "desc");
const done = notes.where(p => String(p.stage || "") === "published" || p.file.path.includes("/Done/"));
dv.header(3, `🎬 Content for ${me.title} (${open.length} in progress · ${done.length} published)`);
if (open.length) dv.table(["Video / post", "Stage", "Publish date"], open.map(p => [p.file.link, p.stage || "idea", p.publish_date || "–"]));
else dv.paragraph("*Nothing planned yet. Add a new video with the ＋ form on [[Social Media]].*");
if (done.length) dv.paragraph("✅ Published: " + done.map(p => p.file.link).join(" · "));
// stats from the log on the Social Media page
const sm = app.vault.getFiles().find(f => f.path.endsWith("Social Media/Social Media.md"));
if (sm) {
  const rows = (await app.vault.cachedRead(sm)).split("\n").filter(l => /^\|\s*\d{4}-\d{2}-\d{2}/.test(l)).map(l => l.split("|").map(c => c.trim())).filter(c => c[2].toLowerCase() === key);
  const last = rows.sort((a, b) => a[1].localeCompare(b[1])).pop();
  dv.header(3, "📊 Stats");
  dv.paragraph(last ? `**${last[3] || 0}** followers · **${last[4] || 0}** views (updated ${last[1]}) · goal: ${me.goal || "–"}` : `No stats logged yet (log them with the Update form on [[Social Media]]). Goal: ${me.goal || "–"}`);
}
```

## 📝 Notes
- Channel: LIFE OS (@mychannel)

## 💡 Ideas for YouTube
- 

## ✅ To-dos
*YouTube to-dos (they also show on Home). Write one like `- [ ] task #social`.*
