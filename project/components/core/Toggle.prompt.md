One-liner: A binary switch used throughout Settings — neutral track + faint knob when off, accent-soft track + accent knob slid right when on.

```jsx
<Toggle on={sound} onChange={setSound} />
```

50×28 pill. Off = neutral `--s3` track + faint knob; on = **solid accent track** with a white knob slid right. Pair with a left-aligned label block (`.t` title + `.d` faint description) in a settings row. For single-select among 2–3 options use `Segmented size="sm"` instead.
