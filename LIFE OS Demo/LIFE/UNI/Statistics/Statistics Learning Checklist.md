---
title: Statistics Learning Checklist
tags: [uni, checklist]
exam_date: 2027-01-20
exam_label: "📊 Statistics final · Wed 20 Jan"
---

# ✅ Statistics Learning Checklist
← [[Statistics]]


```dataviewjs
// progress per chapter/unit, from the tick boxes below
const f = app.vault.getAbstractFileByPath(dv.current().file.path);
const t = await app.vault.cachedRead(f);
const parts = t.split(/^### /m).slice(1).filter(p => /- \[[ x]\]/i.test(p));
const rows = parts.map(p => ({ title: p.split("\n")[0], done: (p.match(/- \[x\]/gi) || []).length, all: (p.match(/- \[[ x]\]/gi) || []).length }));
const bar = (d, a) => { const pc = a ? Math.round(d / a * 100) : 0; return `<div style="display:flex;align-items:center;gap:8px"><div style="flex:1;height:8px;border-radius:6px;background:var(--background-modifier-border)"><div style="width:${pc}%;height:8px;border-radius:6px;background:${pc === 100 ? "#2e9e5b" : "var(--interactive-accent)"}"></div></div><span style="min-width:44px;text-align:right;font-size:.85em">${pc}%</span></div>`; };
const me = dv.current(), left = me.exam_date ? Math.round((new Date(String(me.exam_date).slice(0, 10) + "T12:00") - new Date()) / 864e5) : null;
const d = rows.reduce((s, r) => s + r.done, 0), a = rows.reduce((s, r) => s + r.all, 0);
const card = dv.el("div", "", { attr: { style: "border:1px solid var(--background-modifier-border);border-radius:12px;padding:12px;background:var(--background-secondary)" } });
card.innerHTML = `<div style="font-weight:700">${me.exam_label || "Exam"}</div><div style="font-size:.85em;color:var(--text-muted);margin-bottom:6px">${me.exam_date ? String(me.exam_date).slice(0, 10) : ""}${left !== null ? " · " + (left > 0 ? left + " days left" : left === 0 ? "today" : "done") : ""}</div>${bar(d, a)}` + rows.map(r => `<div style="font-size:.85em;margin-top:6px">${r.title}</div>${bar(r.done, r.all)}`).join("");
```


> [!tip] How to learn one chapter
> 1. Read it, redo the examples by hand.
> 2. Do the end-of-chapter exercises.
> 3. Tick each section when you could explain it without notes.

## 📅 Plan
| Day | What |
|---|---|
| Mon 4 Jan | Ch. 1–2 |
| Wed 6 Jan | Ch. 3 |
| Fri 8 Jan | Ch. 4 |
| Mon 11 Jan | Ch. 5 |
| Wed 13 Jan | Ch. 6 |
| Sat 16 Jan | Old exam |
| **Wed 20 Jan** | **Final** |


### Ch. 1 Descriptive statistics
> [!todo]- Chapter 1 checklist
> - [x] 📖 Read
> - [x] Mean, median, mode
> - [x] Variance and standard deviation
> - [x] Charts: histogram, boxplot
> - [ ] ✏️ Exercises done

### Ch. 2 Probability
> [!todo]- Chapter 2 checklist
> - [x] 📖 Read
> - [x] Events and rules
> - [ ] Conditional probability
> - [ ] Bayes' theorem
> - [ ] ✏️ Exercises done

### Ch. 3 Random variables
> [!todo]- Chapter 3 checklist
> - [ ] 📖 Read
> - [ ] Discrete distributions
> - [ ] Expected value and variance
> - [ ] Binomial distribution
> - [ ] ✏️ Exercises done

### Ch. 4 Normal distribution
> [!todo]- Chapter 4 checklist
> - [ ] 📖 Read
> - [ ] Standard normal and z-scores
> - [ ] Central limit theorem
> - [ ] ✏️ Exercises done

### Ch. 5 Confidence intervals
> [!todo]- Chapter 5 checklist
> - [ ] 📖 Read
> - [ ] Interval for a mean
> - [ ] Interval for a proportion
> - [ ] ✏️ Exercises done

### Ch. 6 Hypothesis tests
> [!todo]- Chapter 6 checklist
> - [ ] 📖 Read
> - [ ] Null and alternative
> - [ ] p-values
> - [ ] t-test
> - [ ] ✏️ Exercises done
