# ✅ TO DO
All to-dos from every note in one place. 📌 one to put it on Home.

🚀 Bigger things that aren't to-dos live in [[Working Towards]] · 🗺 everything at a glance: [[Overview]]

> [!tip] 🎯 Focus
> **Today · 2026-12-14**
> - [x] 📚 Study 2 h (Statistics chapter 4)
> - [ ] 🏋️ Gym
> - [ ] 🛒 Groceries for the week → [[Grocery List]]
>
> **This week · 2026-12-14**
> - [ ] 📊 Statistics: chapters 4 + 5, one old exam → [[Statistics Learning Checklist]]
> - [ ] 🎬 Film + post video 004 → [[004 Tour of My Life OS]]
> - [ ] 📱 First short for TikTok + Instagram → [[S01 Example Short]]
> - [ ] 💶 Stay under €60 for groceries
>
> **This month · 2026-12**
> - [ ] 🎓 Statistics final prep
> - [ ] 📜 Finish 2 free certificates → [[Certificates]]
> - [ ] 🎬 One video a week
>
> **Every week**
> - 📚 Study 2 h a day (1 h on days with lectures)
> - 🏋️ Gym twice a week
> - 🌅 Daily basics: sleep 7–8 h · 2 L water · max 30 min social media a day
>
> *Edit it right on Home (tick, ✕, ＋ add, 🔄 new day/week/month) or here.*

- [ ] Weekly review ([[Weekly Review]]): 30 min, update everything + the 🎯 Focus #home 🔁 every week 📅 2026-12-20

```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/home", {base: B, mode: "todos"});
```

## ↩️ Recently done
```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/home", {base: B, mode: "undo"});
```

---

*General to-dos (they're on the board above as 📋 General):*

## ✅ To-dos
- [ ] Call the dentist for a check-up
- [ ] Renew bike lock
- [x] Clean up the downloads folder #home ✅ 2026-11-17
