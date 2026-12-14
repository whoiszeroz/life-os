---
title: Grocery List
tags: [money, groceries]
---

# 🛒 Grocery List
← [[Money]] · 🛍 [[Shopping List]]

*Plan it at home, tick things off in the supermarket. Sorted in supermarket order.*

```dataviewjs
const P = dv.current().file.path, H = app.vault.getFiles().map(f => f.path).filter(p => p.endsWith("Scripts/home.js")).map(p => p.slice(0, -15)).sort((a, b) => b.length - a.length), B = H.find(b => P.startsWith(b)) ?? H[0] ?? "";
await dv.view(B + "Scripts/finance", {base: B, mode: "grocery"});
```

## The list (the page reads this)
| Item | Qty | Section | Got |
|---|---|---|---|
| bananas | 6 | 🥦 Fruit & veg |  |
| oats | 1 kg | 🍞 Bread & cereals |  |
| milk | 2 | 🥛 Dairy |  |
| chicken breast | 600 g | 🥩 Meat & fish |  |

## Usuals (filled automatically)
| Usual | Section | Times |
|---|---|---|
