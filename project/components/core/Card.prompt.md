One-liner: The base surface — a 20px-radius `--s1` panel with a hairline border and no drop-shadow; `glass` makes it a translucent blurred floating panel.

```jsx
<Card>…config rows…</Card>
<Card glass>…sticky overlay content…</Card>
```

Depth in mentis comes from the surface ramp (`bg → s1 → s2 → s3`) plus hairline borders — NOT shadows. Reserve `glass` for things floating over the ambient background glow (sticky bars, dialogs). Inner wells/inputs use `--s2`; active items use `--s3`.
