# mentis Design System

Design system for **mentis** (`mentis · устный счёт`) — a premium, fully offline
**mental-arithmetic trainer**. The product is a single self-contained
`index.html`: embedded CSS + JS, zero external requests, runs by double-click on
`file://`, progress kept in `localStorage`. The interface language is **Russian**.

What the product does: adaptive arithmetic drills (addition / subtraction /
multiplication / division) that hold the learner in a ~85 % success zone, plus
secondary trainers for calculation techniques (×11, square-of-5, rounding,
cross-multiply), working memory & attention (N-back, number span, number Stroop,
Schulte table, flash-anzan), and number sense (percentments, roots, casting-out-
nines). Mistakes feed a spaced-repetition ledger and an interactive "teach the
technique" overlay.

## Sources

- **Codebase:** `Тренажёр/` (read-only mount). Entry point `index.html`
  (~10.5k lines, single-file app). Module sources also split out as
  `coach.js`, `mastery.js`, `_session_component.js`, `mastery.css`,
  `_session_component.css` (inlined into `index.html` in production).
- No Figma, no external brand kit. The visual system was lifted directly from
  the app's `:root` token block and component CSS.

---

## CONTENT FUNDAMENTALS

**Language & address.** All copy is **Russian**, and addresses the user with the
informal **«ты»** ("Тренируй устный счёт", "держит тебя в зоне", "Начать
тренировку"). Warm, direct, coach-like — never corporate or clinical.

**Casing.** Sentence case for everything readable ("Начать тренировку",
"Лучший результат"). Eyebrow/section labels and metric captions are **UPPERCASE**
with wide tracking ("СВОДКА", "ТОЧНОСТЬ", "ЗАДАЧ / МИН"). No Title Case.

**Tone.** Confident, encouraging, and **honest**. The product explicitly refuses
to over-promise — the settings footnote says brain-training games don't raise IQ
and "мы этого не обещаем" ("we don't promise that"). Copy favors concrete benefit
("полезный ежедневный навык", "сфокусированная тренировка внимания").

**Numerals & units.** Numbers are first-class. Russian short units: `с` (seconds,
"1.4с"), `мин` ("2мин"), `дн.` ("4 дн."), `ур.` (level, "ур. 6.2"), `рек.`
(record, "рек. 8 цифр"). `∞` for untimed. Percentages with a space before `%` in
prose ("~85 %") but tight in compact metrics ("94%").

**Microcopy patterns.** Trailing `⏎` on hero CTAs signals the Enter shortcut
("Начать тренировку ⏎", "Ещё раз ⏎"). Hints are quiet and faint
("Совет: верный ответ переключает задачу сам · Enter — проверить · Esc —
пропустить"). The `·` middot is the standard separator inside a single line.

**Voice examples.**
- Hero: *"Тренируй устный счёт"* / *"Адаптивная сложность держит тебя в зоне ~85 % успеха — там, где мозг учится быстрее всего."*
- Empty record: *"Новая конфигурация — установи первый рекорд"*
- Perfect run: *"Без единой ошибки 🎯"*
- Mistake teach CTA: *"Разобрать интерактивно →"*

**Icons & emoji.** The redesigned system uses **Lucide** stroke icons (1.75px)
in place of emoji. The original app's emoji are retired from the UI; only the
Unicode math operators (`+ − × ÷`) remain as first-class typographic glyphs.

---

## VISUAL FOUNDATIONS  *(v2 — premium "instrument" redesign)*

> The system was reworked from a faithful code-extraction into a deliberate,
> premium, instrument-grade identity. Signature idea: **"Grotesk speaks, mono
> counts."** Everything reads as a finely-made measuring instrument.

**Overall vibe.** Precise, restrained, instrument-grade — like a premium
chronometer. The screen is mostly quiet space around one large mono numeral; a
single iris accent does all the pointing.

**Themes.** Full **dual token set** — dark is default (`:root`), light is opt-in
via `[data-theme="light"]` on the root. Every component reads the same semantic
names; both themes set them. The UI kit toggles live from the glass topbar.

**Color.** *Dark:* near-black base `--bg #08090d` with a precise neutral ramp
`s1 #101218 (cards) → s2 #171a22 (inputs/chips) → s3 #20232e (active)`. *Light:*
cool off-white `--bg #f5f6fb`, white cards, `s2 #eef0f6`, `s3 #e4e7f0`. One
confident **iris accent** — dark `--accent #6f5cf5` (hover `--accent-strong
#8273ff`), light `#5d4be8` — used **solid**, not as a gradient-everywhere. The
gradient (`--grad-accent`, 135°) is reserved for the logo and rare hero accents.
Tints: `--accent-soft` (16/12 %) and `--accent-faint` (8/6 %). Status hues
`--good #46d39a`, `--bad #ff6b78`, `--warn #ffc861`, each with a `-soft` tint.
Text ramp `--text → --muted → --faint`; ink on accent is white (`--on-accent`).

**Type.** Two **webfonts** (Google Fonts, full Cyrillic): **Onest** — a refined
neutral grotesk (Söhne-class) for all UI text, prose and headings; **IBM Plex
Mono** — for **every numeral, timer, metric and eyebrow/data label**. The rule is
absolute: *numbers and instrument labels are mono, prose is grotesk.* Mono is
tabular by nature so values never reflow. Display/hero: Onest 800, `-.025em`. The
on-screen problem & score: IBM Plex Mono `clamp(52→116px)` / `clamp(60→120px)`,
600, `-.03em`, operator in accent. Body Onest 16/1.5. Eyebrows: IBM Plex Mono
11px, 500, `.14em`, UPPERCASE.

**Spacing & radius.** 4px rhythm; cards pad 24px. Moderate, precise rounding:
`--radius 18` (cards), `--radius-sm 12` (inputs/chips/tiles/segments),
`--radius-xs 8` (keys), full pills for badges. Column maxes at 1000px.

**Backgrounds.** No photos or patterns — an **ambient accent wash** only: two
soft radial blooms (top-right + bottom-left) whose alpha is theme-driven (`--glow-a1/a2`),
strong on dark, a whisper on light (`--page-glow`).

**Elevation & shadow.** *Dark:* surfaces are shadowless — depth comes from the
ramp + hairlines; shadow appears only as **accent glow** on the accent itself
(buttons/toggles/badges: `--glow-accent`, hover `--glow-accent-hover`). *Light:*
cards pick up a soft neutral shadow (`--shadow-card` via `--shadow-elevated`)
since there's no ramp contrast. **Glass** (`blur(20px) saturate(160%)` over
`--glass-bg`) is used for the sticky topbar and floating panels in both themes.

**Borders.** Hairline borders everywhere (`--line`, emphasized `--line-strong`);
active state tints fill `--accent-faint` + brings the border to `--accent` rather
than only swapping a background.

**Corners / cards.** Cards = `s1` + hairline + 18px + 24px pad (shadowless on
dark, soft shadow on light). Tiles = `s1`, 12px, lift `translateY(-3px)` + soft
shadow + border brighten on hover; a 44px `--accent-faint` chip holds the Lucide
icon. Buttons are solid accent (13px radius) that lighten + lift on hover.

**Animation.** Signature ease `cubic-bezier(.22,.61,.36,1)`; `--dur-fast 120ms`,
`--dur 200ms`, `--dur-slow 360ms`. Quick and confident, never bouncy: views fade
+ rise, the problem swaps (fade + rise + slight scale), correct pops, wrong shakes.
Disabled under `prefers-reduced-motion`.

**Hover / press.** Hover: border `line → line-strong`, surface lift, accent
buttons lighten to `--accent-strong` + deepen glow + rise 1–3px. Press: keys
scale down. **Focus:** always-visible `2px solid var(--accent)` at 2px offset.

**Transparency & blur.** Deliberate — translucent borders, `-soft` tints, the
glass topbar/panels, the ambient wash. Never frosted-everything.

---

## ICONOGRAPHY

The redesign adopts **Lucide** (CDN, `lucide@0.460.0`) as the icon system —
1.75px stroke, monochrome, low-ornament, matching the instrument feel. Usage:
`<i data-lucide="brain"></i>` then `lucide.createIcons({attrs:{"stroke-width":1.75}})`
(React kit calls it in an effect on every render). Icons in play: `brain`,
`zap`, `target`, `repeat`, `grid-3x3`, `layers`, `percent`, `calendar-check`,
`star`, `check`, `x`, `sun`, `moon`.

**Substitution flag:** the source app had **no icon set** (it used emoji +
geometric Unicode). Lucide is a deliberate substitution to reach a premium look —
swap for a licensed/self-hosted set if the brand later standardises one.

**Operators stay typographic.** `+ − × ÷` (real minus `−` U+2212), plus `²`,
`√`, `%`, rendered in **IBM Plex Mono** and tinted `--accent` on chips and in
problems. These are type, not icons.

**Logo.** CSS monogram: an `m` (Onest 800, white) on a 10–16px-radius
**`--grad-accent` rounded square** with accent glow, locked up with the wordmark
"mentis · устный счёт" (suffix in `--faint`). No raster file; see
`guidelines/brand-logo.html`.

---

## Index / manifest

**Root**
- `styles.css` — global entry (import-only). Consumers link this.
- `tokens/` — `fonts.css` (Onest + IBM Plex Mono), `colors.css` (dual theme),
  `typography.css`, `spacing.css`, `motion.css`, `effects.css`, `base.css`.
- `readme.md` (this file) · `SKILL.md` (Agent-Skills wrapper).

**Components** — `components/core/` (`window.MentisDesignSystem_065cba`):
`Button`, `Chip`, `Segmented`, `Card`, `Tile`, `Toggle`, `Stat`, `Badge`,
`Numpad`. Each has `.jsx` + `.d.ts` + `.prompt.md`; demo card `core.card.html`.

**Foundations** — `guidelines/*.html` (Design System tab cards):
Colors (iris accent, surfaces, text, status, dark+light theming), Type (Onest
display, mono numeral, scale, the pairing), Spacing (radii, scale, elevation),
Brand (logo, iconography).

**UI kits** — `ui_kits/mentis/`: interactive full-app recreation with live
dark/light toggle (Home / Game / Results / Stats / Settings). See its `README.md`.

## Caveats / substitutions

- **Fonts:** the redesign introduces **Onest** + **IBM Plex Mono** via Google
  Fonts (`tokens/fonts.css`). Both cover Cyrillic. The original app shipped no
  webfonts (system stack) — this is an intentional premium upgrade. For a truly
  offline build, self-host the two families and swap the `@import` for local
  `@font-face` rules.
- **Icons:** Lucide is a substitution for the source's emoji (see ICONOGRAPHY).
- The advanced trainer modules and the "teach on mistake" overlay are documented
  and present as catalog tiles in the kit, but not yet rebuilt as full screens.
