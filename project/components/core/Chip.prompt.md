One-liner: A toggleable pill for multi-select — selects arithmetic operations on the home screen, with a leading operator glyph that turns accent when on.

```jsx
<Chip op="+" on>Сложение</Chip>
<Chip op="×">Умножение</Chip>
```

`on` tints the fill `--accent-faint`, brings the border to `--accent`, and lights the mono glyph. Keep at least one chip selected (the product forbids deselecting the last one). For single-select use `Segmented` instead.
