---
title: Monthly History
tags: [money, history]
---

# 📚 Monthly History
← [[Money]] · [[Monthly Money Review]]

Your catalog of every month: how much came in, how much went out, per category. **It updates itself** from the [[Expense Log]] and is saved right here as normal tables, so it stays readable even without plugins.

```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/finance", {base: B, mode: "history"});
```

<!-- zz:history:start -->
*Updated automatically · last update 2026-11-17 · current month marked 🔄 (still running)*

📒 **Month logs:** [[2026-11 November 2026|Nov 2026]] · [[2026-10 October 2026|Oct 2026]]

### Summary per month

| Month | Income | Spent | Budget | vs budget | Saved | Left | Entries |
|---|---|---|---|---|---|---|---|
| Nov 2026 🔄 | €1.000,00 | €185,89 | €575,89 | 🟢 €390,00 | €0,00 | €814,11 | 6 |
| Oct 2026 | €984,50 | €534,28 | €575,89 | 🟢 €41,61 | €280,00 | €170,22 | 29 |

### Spent per category (newest first)

| Category | Group | Nov 2026 🔄 | Oct 2026 | Ø month | Budget |
|---|---|---|---|---|---|
| 🛒 Groceries | 🍽 Food | €100,00 | €255,03 | €255,03 | €250 |
| 🍔 Eating out | 🍽 Food | – | €28,58 | €28,58 | €60 |
| 🎵 Spotify | 🔁 Monthly payments | €10,99 | €10,99 | €10,99 | €10,99 |
| 📱 Phone | 🔁 Monthly payments | €15,00 | €15,00 | €15,00 | €15 |
| 🏋️ Gym membership | 🔁 Monthly payments | €29,90 | €29,90 | €29,90 | €29,90 |
| 🚇 Public transport | 🔁 Monthly payments | €30,00 | €30,00 | €30,00 | €30 |
| 🎉 Going out | 🎉 Life & fun | – | €92,39 | €92,39 | €80 |
| 👕 Clothes | 🎉 Life & fun | – | €34,99 | €34,99 | €40 |
| 💻 Tech | 🎉 Life & fun | – | €24,90 | €24,90 | €30 |
| 📦 Other | 📦 Other | – | €12,50 | €12,50 | €30 |
| **Total spent** |  | **€185,89** | **€534,28** | **€534,28** | **€575,89** |
<!-- zz:history:end -->

*Don't type between the two hidden markers above: that part gets rewritten automatically. Write your own notes below.*

## My notes per month
-
