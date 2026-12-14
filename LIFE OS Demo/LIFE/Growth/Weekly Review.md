---
title: Weekly Review
tags: [growth, review]
---

# 🔁 Weekly Review: every Sunday, 30 min
← [[Working Towards]] · 🎯 [[TO DO|Focus]] · [[Vision & Identity]]

*Press the button: it saves this week's review as its own note in `Growth/Reviews` (everything from section 2 down is the template). Then go through it top to bottom.*

```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/self", {base: B, mode: "reviews"});
```

## 1. Look at the numbers (live)
```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/fitness", {base: B, mode: "week", target: 2});
```

```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/finance", {base: B, mode: "food-week", categories: ["Groceries"]});
```

## 2. Update everything
- ☐ Every expense of the week logged, balances checked against the bank app ([[Money]])
- ☐ Monthly payments ticked ([[Monthly Payments]])
- ☐ Study minutes logged on the course pages ([[Uni]])
- ☐ Followers / subscribers updated ([[Social Media]])
- ☐ Job week checked off ([[Part-time Job]])
- ☐ Next week's events in the calendar ([[Calendar]])

## 3. Did I hit this week's Focus?
| Focus | ✅ / ❌ | Why / what got in the way |
|---|---|---|
| This week's points (top of [[TO DO]]) | | |
| 📚 Study 2 h a day (1 h on lecture days) | | |
| 🏋️ Gym twice | | |
| 🌅 Sleep 7–8 h · 2 L water · max 30 min social media | | |
| 🎬 One YouTube video | | |

## 4. Score the week (1–10)
| Area | Score | One line |
|---|---|---|
| 🎓 Uni | | |
| 💶 Money | | |
| 📱 Social Media | | |
| 🕹 Job | | |
| 💪 Body | | |
| 📜 Certificates | | |

## 5. Plan next week
- ☐ Look at the next 2 weeks: exams, deadlines, events ([[Calendar]])
- ☐ Rewrite **This week** in the 🎯 Focus (3–5 points max)
- ☐ Check **This month** in the Focus is still right
- ☐ Give every to-do for next week a date ([[TO DO]])
- The ONE thing that matters most next week:
- The biggest thing to avoid:
