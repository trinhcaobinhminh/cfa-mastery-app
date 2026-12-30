# CFA Mastery — Chartered Institutional Editorial Design System

## 1. Visual Identity & Aesthetic Direction

**Concept:** *Chartered Institutional Editorial* — inspired by CFA Institute curriculum volumes, equity research monographs, and Bloomberg/FactSet analytical clarity. Every pixel prioritizes quantitative legibility, calm cognitive ergonomics during multi-hour study sessions, and institutional authority.

**Deliberate Anti-Patterns (Strictly Prohibited):**
- No SaaS purple/neon gradients or decorative glowing blobs.
- No warm-cream `#F4F1EA` + terracotta `#D97757` editorial cliché.
- No emoji glyphs anywhere in UI chrome — crisp geometric 1.75px inline SVGs only (`CFAMastery.Core.Icons`).
- No tracked-out ALL-CAPS eyebrow labels above every heading.
- No conflating gamification metrics (XP/streaks) with true curriculum mastery.

---

## 2. Reader Looks (`data-look` on `<html>`)

| Token | Institutional (`institutional`) | Terminal Dark (`terminal`) | Archival Linen (`archival`) | High Contrast (`high-contrast`) |
|---|---|---|---|---|
| `--bg` (Canvas) | `#F7F8FA` | `#0B111B` | `#F4F5F0` | `#000000` |
| `--surface` | `#FFFFFF` | `#121B2B` | `#FCFDF9` | `#0A0A0A` |
| `--surface-2` | `#EFF2F7` | `#19253A` | `#E9ECE3` | `#161616` |
| `--ink` (Primary text) | `#0F1C2E` | `#EDF2F8` | `#1C2421` | `#FFFFFF` |
| `--ink-muted` | `#5B6B7F` | `#8B9BB2` | `#5C6B65` | `#D4D4D4` |
| `--primary` | `#163A6B` | `#5B9BFF` | `#1F4E46` | `#FFD166` |
| `--accent` | `#9E7623` | `#D4AF5A` | `#8F6D28` | `#FFD166` |
| `--success` | `#0E7A53` | `#2CC68B` | `#1F6E4A` | `#4CE09B` |
| `--danger` | `#B83232` | `#F06A6A` | `#A63434` | `#FF6B6B` |
| `--border` | `#D7DEE8` | `#25344D` | `#D2D8CC` | `#FFFFFF` |

All pairings exceed WCAG 2.1 AA (4.5:1) in normal looks and WCAG AAA (7:1+) in `high-contrast`.

---

## 3. Typography Scale

- **Display / Chapter Headings (`--font-serif`):** `Newsreader`, `Georgia`, `Times New Roman`, serif — calm, authoritative textbook cadence.
- **UI & Body Prose (`--font-sans`):** `Inter`, `-apple-system`, `BlinkMacSystemFont`, `Segoe UI`, `Roboto`, sans-serif — `16px` base, `1.6` line-height, `74ch` max measure for study prose.
- **Quantitative & Formulas (`--font-mono`):** `JetBrains Mono`, `Consolas`, `Cascadia Code`, monospace — `font-variant-numeric: tabular-nums` enforced across financial exhibits, CBT timers, calculators, and SVG readouts.

**Accessibility Modes:**
- `data-dyslexia="true"` on `<html>`: expands letter spacing (`0.04em`), word spacing (`0.12em`), line height (`1.85`), and base body size (`17px`).
- `data-reduced-motion="true"` + `@media (prefers-reduced-motion: reduce)`: disables transitions and 3D flip animations cleanly.

---

## 4. Layout Architecture

```
Desktop (>= 768px)
+------------------+-----------------------------------------------------+
|  Fixed Sidebar   |  Sticky Top Context Bar (L1|L2|L3, Depth, VI|EN,    |
|     (272px)      |  Search Ctrl+K, Calc, Look)                         |
|  - Brand & Lvl   +-----------------------------------------------------+
|  - 7 Nav Routes  |                                                     |
|  - Exam Countdown|  Fluid Main Workbench (.main-content)               |
|  - Mastery Meter |  - Editorial prose capped at 74ch                   |
|                  |  - Split panes for Labs & CBT Vignettes             |
+------------------+-----------------------------------------------------+

Mobile (< 768px)
+------------------------------------------------------------------------+
|  Compact Top Bar (Brand, Level Pill, Search, Calc, Look)               |
+------------------------------------------------------------------------+
|  Main Workbench (0px horizontal overflow, tables wrapped in .table-wrap)|
+------------------------------------------------------------------------+
|  Fixed Bottom Nav (max 5 items, >=44x44px, env(safe-area-inset-bottom))|
+------------------------------------------------------------------------+
```

---

## 5. Key CSS Class Reference (`css/app.css`)

- **Shell:** `.app-shell`, `.sidebar`, `.sidebar-nav`, `.nav-item`, `.topbar`, `.main-wrap`, `.main-content`, `.bottom-nav`, `.bottom-nav-item`
- **Cards & Grids:** `.card`, `.card-header`, `.card-body`, `.grid-2`, `.grid-3`, `.grid-4`, `.stat-card`, `.stat-value`, `.stat-label`
- **Controls:** `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`, `.btn-danger`, `.btn-sm`, `.btn-icon`, `.segmented`, `.segmented-btn`, `.pill`, `.badge`, `.badge-success`, `.badge-danger`, `.badge-warning`, `.badge-accent`, `.badge-neutral`, `.input`, `.select`, `.textarea`
- **Editorial Study Book:** `.prose`, `.chapter-header`, `.section-card`, `.callout`, `.callout-trap`, `.callout-trick`, `.callout-pattern`, `.callout-exam`, `.callout-intuition`, `.callout-recovery`, `.formula-card`, `.formula-spoken`, `.formula-ba2`, `.example-card`, `.example-step`
- **Math:** `.math-block`, `.math-inline`, `.math-frac`, `.math-num`, `.math-den`, `.math-sqrt`, `.math-radicand`, `.math-op`, `.math-lim`, `.math-sup`, `.math-sub`
- **Tables & Exhibits:** `.table-wrap`, `.exhibit-table`, `.exhibit-card`
- **Labs & Calculator:** `.lab-layout`, `.lab-controls`, `.lab-stage`, `.slider-row`, `.kpi-strip`, `.calc-drawer`, `.calc-screen`, `.calc-grid`, `.calc-key`
- **Quiz & Recovery:** `.quiz-card`, `.option-list`, `.option-card`, `.option-card.is-selected`, `.option-card.is-correct`, `.option-card.is-wrong`, `.feedback-box`, `.recovery-panel`, `.rubric-list`, `.rubric-item`
- **Flashcards:** `.flashcard-stage`, `.flashcard`, `.flashcard-inner`, `.flashcard.is-flipped`, `.flashcard-face`, `.flashcard-front`, `.flashcard-back`, `.sm2-actions`
- **CBT Exam:** `.cbt-topbar`, `.cbt-timer`, `.cbt-timer.is-warning`, `.cbt-split`, `.cbt-pane`, `.q-nav-grid`, `.q-nav-btn`, `.bar-row`, `.bar-track`, `.bar-fill`
- **Graph, Modal, Toast:** `.prereq-graph-wrap`, `.modal-backdrop`, `.modal`, `.search-modal`, `.toast-container`, `.toast`, `.progress-bar`, `.progress-fill`, `.tabs`, `.tab-btn`
