One-liner: A tappable module launcher — a Lucide icon in an accent-faint chip, title, one-line subtitle, and a mono best-result footer; lifts with a soft shadow on hover.

```jsx
<Tile icon={<i data-lucide="brain" />} title="Числовой ряд"
  subtitle="Цифры вперёд и наоборот — рабочая память"
  best="рек. 8 цифр" />
<Tile icon={<i data-lucide="grid-3x3" />} title="Таблица Шульте" subtitle="Скорость взгляда и внимание" />
```

`icon` is any node — pass a Lucide `<i data-lucide="…">` (call `lucide.createIcons()` after mount) for the brand stroke-icon look; never hand-roll SVG. The chip uses `--accent-faint` + `--accent`. Pass `best` (mono, accent) for a record, else the faint uppercase "не начато" empty state. Arrange tiles in an `auto-fill minmax(212px,1fr)` grid.
