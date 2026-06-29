One-liner: The primary action control — a filled accent-gradient button (with glow) for the main action, or a neutral inset "ghost" for secondary actions.

```jsx
<Button onClick={start}>Начать тренировку ⏎</Button>
<Button variant="ghost" size="sm">Завершить</Button>
<Button size="lg" full>Старт</Button>
```

Variants: `primary` (default, **solid iris accent** + `--glow-accent`, lightens to `--accent-strong` on hover) · `ghost` (`--s2` surface, hairline border).
Sizes: `sm` (12px radius) · `md` (default) · `lg` (full-width hero CTA, used under the config card).
Use ONE primary per view. Trailing `⏎` glyph signals the Enter shortcut on hero CTAs. Labels are sentence-case Russian.
