# mentis — UI kit

Interactive, click-through recreation of the **mentis** mental-arithmetic
trainer. Open `index.html`: it boots on **Home**, you can start a timed
training run (real problem generation, live timer + score, on-screen numpad,
auto-advance on correct), reach the **Results** screen with per-operation
breakdown and a mistake list, and browse **Stats** (sample data) and
**Settings**. A **dark / light theme toggle** lives in the glass topbar (and in
Settings) and re-themes the whole app live. Module/CTA icons are **Lucide**.

## Files

| File | Surface |
|---|---|
| `App.jsx` | Shell: brand topbar, nav, screen router, shared problem generator |
| `Home.jsx` | Hero, «Сеанс дня» CTA, training config card, module catalog |
| `Game.jsx` | Live arena: timer, problem, answer field, numpad, score |
| `Results.jsx` | Score, record badge, metric tiles, op-breakdown, mistakes |
| `Stats.jsx` | Summary tiles, ppm sparkline, per-op cards, consistency heatmap |
| `Settings.jsx` | Behavior toggles, "On mistake" segmented, accent swatches |
| `Modules.jsx` | Module shell/dispatcher + shared answer pad; «Приёмы счёта», «Проценты» |
| `ModulesB.jsx` | «Числовой ряд», «Таблица Шульте», «Флеш-анзан», dual «N-back» |
| `ModulesC.jsx` | «Проверка девяткой» (casting-out-nines), «Карта мастерства» (skill map) |

All screens compose the design-system primitives from
`window.MentisDesignSystem_065cba` (Button, Card, Chip, Segmented, Toggle,
Stat, Badge, Numpad, Tile) — they don't re-implement them. The arithmetic
engine and stats are simplified for the kit; the original is fully adaptive
(rating-per-operation targeting ~85 % success).

## Notes / fidelity

- Source of truth was the single-file `index.html` app (`Тренажёр/`).
- The cognitive & technique modules are now real, interactive screens:
  **dual N-back** (3×3 grid with the digit *inside* the lit cell, position +
  number as one stimulus, A/L keys, warm-up gating), de-algebra'd technique
  drills (plain-Russian rules, no `n·(n+1)`), **Проверка девяткой** (judge with
  full digital-root reduction), and a **Карта мастерства** skill map that shows
  honest «Не начато» states (no fabricated %) and unlocks techniques once the
  parent operation reaches «Осваиваю» (≥45 %).
- The arithmetic engine and stats remain simplified for the kit; the original is
  fully adaptive (rating-per-operation targeting ~85 % success).
- Still catalog-only / future passes: the «teach on mistake» pretest overlay and
  the spaced-repetition «Работа над ошибками» ledger.
