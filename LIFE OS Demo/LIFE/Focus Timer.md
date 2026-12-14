---
title: Focus Timer
tags: [focus]
cssclasses:
  - zz-home
---

# ⏱ Focus Timer
← [[Home]] · 🎓 [[Uni]]

*Pick a course, start the timer. It keeps running in the background (pill + status bar) and logs the minutes into that course's study log.*

```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/home", {base: B, mode: "focus"});
```
