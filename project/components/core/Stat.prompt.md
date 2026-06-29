One-liner: A value-over-label metric — a big tabular number above a small uppercase caption; bare for inline score rows, `boxed` as a results-screen metric tile.

```jsx
<Stat value="92%" label="точность" tone="good" />
<Stat boxed value="1.4с" label="медиана" />
<Stat size="lg" value={47} label="всего задач" />
```

Always tabular (`.tnum`) — values must not jump as digits change. `tone="good"` for accuracy/positive, `tone="accent"` for records. Sizes: `sm` (score-row mini), `md` (default), `lg` (stats summary). Lay several `boxed` stats in a 4-up grid for the results metrics.
