# CFA Mastery — Level I, II & III Interactive Study Workbench

Zero-build, offline-first CFA curriculum mastery workbench (Level I → Level II → Level III) engineered for desktop web, mobile PWA, Telegram Mini App, and Zalo Mini App.

## Key Features

- **Full CFA Charter Progression (L1 → L2 → L3):** 27 structured topics across all 3 levels with bilingual Vietnamese / English support and official CFA terminology.
- **3-Depth Editorial Study Book:** Toggle between **ELI5**, **Standard**, and **Expert** explanations, with worked examples, traps/tricks callouts, rendered mathematical formulas, spoken forms, and BA II Plus keystrokes.
- **Interactive Quantitative Labs & BA II Plus Calculator:** Live SVG visualizations for TVM, Bonds/Duration/Convexity, Equity Valuation, Options/Black-Scholes, Efficient Frontier, and Level III IPS Allocation.
- **Adaptive Quiz Engine & 3-Error Recovery:** Supports MCQ (shuffled options with per-distractor misconception feedback), Multi-select, Numeric tolerance, True/False, and Level III Constructed Response with point-by-point grading rubrics.
- **True SM-2 Spaced Repetition & Anki Export:** Scheduled flashcards with 1-click UTF-8 `.tsv` export for Anki.
- **CBT Mock Exam Simulator:** Timed Level I MCQ, Level II split-pane Item-Set vignettes, and Level III Case + Essay exams with MPS score reports.
- **12-Section Study Guide & JSON Backup:** Export Markdown study guides, Anki decks, or full JSON progress backups.

---

## Quick Start

### Option 1 — Open Directly (Zero Server)
Double-click `index.html` in File Explorer. All core study, lab, quiz, flashcard, and mock exam features work directly over `file://` with no build step and no dependencies.

### Option 2 — Local HTTP Server (PWA & Service Worker)
Run the zero-dependency Windows PowerShell 5.1 server from the project folder:

```powershell
.\serve.ps1
```

Then open [http://localhost:8765/](http://localhost:8765/) in Chrome or Edge. Press `Ctrl+C` to stop.

### Option 3 — Install as PWA
When served over `http://localhost:8765/` or HTTPS (e.g., Vercel), click the browser's **Install App** icon in the address bar. The Service Worker (`sw.js`) caches all assets for full offline study.

---

## Deployment

### Vercel (Static Deploy)
This repository includes `vercel.json` for zero-config static deployment:
1. Push the folder to GitHub or deploy directly via Vercel CLI / Vercel Dashboard (`Output Directory: .`, `Build Command: none`).
2. `vercel.json` configures clean security headers and ensures `sw.js` always checks for updates (`Cache-Control: no-cache`).

### Telegram Mini App
1. Deploy over HTTPS (Vercel or any static HTTPS host).
2. Create a bot via `@BotFather` and set the Mini App URL to your HTTPS URL.
3. `index.html` and `js/core/miniapp-bridge.js` automatically detect Telegram, invoke `WebApp.ready()` and `WebApp.expand()`, hook the native `BackButton`, trigger `HapticFeedback`, and respect safe-area insets.

### Zalo Mini App
1. Package static assets inside a Zalo Mini App shell or load via ZMP WebView.
2. `js/core/miniapp-bridge.js` detects Zalo environments (`getPlatform() === 'zalo'`), respects mobile safe areas (`env(safe-area-inset-bottom)`), enforces `>=44x44px` touch targets, and caps mobile bottom navigation at 5 items.

---

## Project Architecture

```text
cfa-mastery-app/
├── index.html               # App shell + ordered defer script manifest
├── manifest.json            # PWA manifest
├── icon.svg                 # Institutional crest vector icon
├── sw.js                    # Offline-first Service Worker
├── serve.ps1                # Zero-dependency PowerShell 5.1 HTTP server
├── vercel.json              # Static deployment & header config
├── DESIGN.md                # Chartered Institutional Editorial design tokens
├── css/
│   ├── tokens.css           # 4 Reader Looks + typography + accessibility modes
│   └── app.css              # Responsive layout & component library
└── js/
    ├── core/                # icons, math renderer, miniapp-bridge, state/SM-2
    ├── data/                # level1, level2, level3, glossary, exams
    ├── views/               # dashboard, study-book, labs, quiz, flashcards, exam, tools
    └── app.js               # Router, shell chrome, Ctrl+K search, toasts
```
