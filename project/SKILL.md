---
name: mentis-design
description: Use this skill to generate well-branded interfaces and assets for mentis (mentis · устный счёт), a premium offline mental-arithmetic trainer, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## Quick orientation
- **Brand:** mentis — premium, instrument-grade, Russian-language, fully offline mental-arithmetic trainer. Precise and restrained, like a fine chronometer. Numerals are the hero.
- **Signature rule:** “Grotesk speaks, mono counts.” All prose/UI in **Onest**; **every** numeral, timer, metric and eyebrow label in **IBM Plex Mono** (tabular). Both webfonts cover Cyrillic.
- **Theming:** full dual token set — dark default (`:root`), light via `[data-theme="light"]` on the root. Use the semantic vars; both themes set them.
- **Tokens:** `styles.css` is the import-only entry; values live in `tokens/`. Key vars: `--bg`, `--s1..s3`, single iris `--accent`/`--accent-strong`/`--accent-soft`/`--accent-faint`, `--good/--bad/--warn`, `--text/--muted/--faint`, `--radius*` (18/12/8), `--ease`, `--grad-accent` (rare), `--glow-accent`, `--shadow-elevated`, `--glass-bg`/`--glass-blur`, `--page-glow`, `--font-sans`/`--font-mono`.
- **Icons:** Lucide (CDN `lucide@0.460.0`, 1.75px stroke) — `<i data-lucide="…">` + `lucide.createIcons()`. No emoji. Operators `+ − × ÷` stay typographic in mono.
- **Components:** `components/core/*.jsx` — Button, Chip, Segmented, Card, Tile, Toggle, Stat, Badge, Numpad. See each `.prompt.md`.
- **Full app reference:** `ui_kits/mentis/` (with live dark/light toggle).
- **Non-negotiables:** mono tabular numerals on every value; solid iris accent for interactivity (gradient only for the mark); depth via ramp + hairlines (dark) / soft shadow (light); informal Russian «ты»; UPPERCASE mono eyebrows; `−` (U+2212) for minus.
