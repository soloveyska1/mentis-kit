One-liner: The on-screen numeric keypad shown during practice — a 3-column grid of digit keys plus ⌫ (back) and ↵ (enter) accent action keys.

```jsx
<Numpad onKey={(k) => {
  if (k === "back") setVal(v => v.slice(0,-1));
  else if (k === "enter") commit();
  else setVal(v => v + k);
}} />
```

Digit keys are neutral `--s2`; the two action keys (`back`, `enter`) render their glyph in accent. In the live product the pad auto-hides on fine-pointer (mouse) devices and can be forced on via Settings. Keys press-scale and flash accent-soft on tap.
