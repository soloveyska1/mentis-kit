One-liner: Single-select segmented control — the active segment fills with the accent gradient and a soft glow; used for Mode, Difficulty, Duration, and "On mistake".

```jsx
<Segmented
  value={mode}
  onChange={setMode}
  options={[{value:"adaptive",label:"Адаптив · поток"},{value:"sprint",label:"Спринт · Zetamac"}]}
/>
<Segmented size="sm" value={tm} onChange={setTm}
  options={["Учить","Кратко","Отметить"]} />
```

`size="sm"` is the compact form used inside settings rows. Exactly one segment is always active. For multi-select toggles use `Chip`; for booleans use `Toggle`.
