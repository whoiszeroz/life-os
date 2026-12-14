# 🧭 LIFE OS: an Obsidian vault for running your whole life

A ready-to-use Obsidian vault that puts focus, to-dos, money, uni, fitness, side projects and content creation into one place. Each area has its own live dashboard, and Home gives you the daily overview.

The dashboards are built with Dataview JS, so the vault behaves like an app: quick-add forms, progress tiles, calendars, budgets and checklists. Your data still stays in plain Markdown tables that you own.

⚠️ **All data in this demo (expenses, workouts, events, courses) is made up.** Delete it or overwrite it with your own.

## 📦 Versions
| Version | When | What |
|---|---|---|
| **v2** (this one) | December 2026 | New structure, 🎯 Focus box, 🗺 Overview page, Apple Calendar inside Obsidian, stored account balances, learning checklists, YouTube + TikTok/Instagram split. Full list: `LIFE/What's new in v2.md` |
| v1 | November 2026 | The first public version → [browse v1](https://github.com/whoiszeroz/life-os/tree/bd84133) |

## ✨ Features
- 🏠 **Home**: 🎯 Focus box (today · this week · this month · every week, editable right on Home), today's timeline + next 7 days, studied-today tile, quick-add for spending, one to-do board that collects the to-dos from every note
- 🗺 **Overview**: exams with progress + countdown, open to-dos per area, money, content and certificates on one page
- 📅 **Calendar**: month / week / day view; with the Full Calendar plugin your Apple / iCloud calendars show up and sync both ways
- ⏱ **Focus Timer**: keeps running in the background and logs study minutes into the course
- 🚀 **Growth**: working-towards goals, vision & identity, certificates ranked, portfolio, weekly review
- 💪 **Body**: your own workout plan + log of every session, weight & strength tests, golf rounds, food
- 💶 **Money**: accounts with stored balances (spending / emergency fund / next month's cash), categories, monthly payments checklist, expected income, savings goals, "Can I afford it?", trips, grocery + shopping list
- 🎓 **Uni**: one folder per course (notes, documents, study log, timetable import), learning checklists per exam, quizzes, grades, internship tracker
- 💼 **Work & Business**: idea research, prompt library, part-time-job tracker and an inbox Claude can sort for you
- 📱 **Social Media**: YouTube (one note per long video) and TikTok + Instagram (one note per short), content ideas, X posts, production guide, filming gear
- ⏳ Open-task badges in the sidebar show how much is still unfinished in each note or folder

## 🗂 Structure
```
LIFE/
├── Home.md                 ← daily dashboard (opens on start)
├── TO DO.md                ← all to-dos + the 🎯 Focus
├── Overview.md             ← everything at a glance
├── Calendar.md  +  Calendar/Events/
├── Focus Timer.md
├── CLAUDE.md               ← rules for AI assistants working in the vault
├── What's new in v2.md
├── Growth/
├── Body/
├── Money/
├── UNI/<Course>/{Notes, Documents}
├── Work & Business/{Research, Inbox}
├── Social Media/{YouTube/Content, TikTok + Instagram}
├── Templates/
└── Scripts/                ← the dashboard engine (JS, hidden in sidebar)
```

One rule: every folder has one dashboard note with the same name as the folder. Logs sit as a table at the bottom of the note they belong to, so you don't need separate data folders.

## 🔌 Requirements
| Plugin | Why | Setting |
|---|---|---|
| Dataview | powers every dashboard & form | Enable JavaScript Queries = on |
| Tasks | tick to-dos inside notes (adds the done date) | – |
| Homepage | opens Home on start | homepage = Home |
| Full Calendar (optional) | Apple / iCloud calendar inside the vault | add your calendars in its settings |
| Claudian (optional) | Claude inside Obsidian | see `Work & Business/Claude.md` |

## 🚀 Getting started
1. Download or clone this repo.
2. In Obsidian, choose **Open folder as vault** and select the `LIFE OS Demo` folder.
3. Trust the vault and enable community plugins.
4. Make sure Dataview's **Enable JavaScript Queries** is on.
5. Open **Home**, read `What's new in v2`, then clear the demo data and start logging.

## 🔁 Suggested rhythm
- **Daily (2 min):** Home → tick the Focus, log spending, check to-dos
- **Sunday (30 min):** Weekly Review + a new 🎯 Focus for the week
- **1st of the month (30 min):** Monthly Money Review

## 🤖 Works with Claude
`CLAUDE.md` tells an AI assistant how the vault is built and which data formats to keep. Drop receipts, PDFs or screenshots into `Work & Business/Inbox/` and say "process my inbox". Claude files each item into the right note and moves the original to `Done/`.

## 📏 Keep it working
- Don't rename the section folders or the dashboard notes
- Don't change table column names (adding rows is fine)
- Dates are always `YYYY-MM-DD`; amounts use a dot (`12.4`)
- Leave `Scripts/` alone unless you know what you're changing

Seeing code instead of dashboards? Dataview's **Enable JavaScript Queries** is off.

If this helps you, leave a ⭐
