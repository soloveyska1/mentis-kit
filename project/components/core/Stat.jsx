import React from "react";

/**
 * mentis Stat — a value-over-label metric. The value is the mono "instrument"
 * face (tabular); the caption is a small UPPERCASE mono eyebrow. `boxed` wraps
 * it in an inset tile (results metrics); plain is the bare inline stat.
 */
export function Stat({
  value,
  label,
  tone = "default",     // "default" | "good" | "accent" | "bad"
  size = "md",          // "sm" | "md" | "lg"
  boxed = false,
  style = {},
}) {
  const valSizes = { sm: 23, md: 27, lg: 34 };
  const valColor =
    tone === "good" ? "var(--good)"
    : tone === "bad" ? "var(--bad)"
    : tone === "accent" ? "var(--accent)"
    : "var(--text)";

  const inner = (
    <div style={{ textAlign: boxed ? "center" : "inherit" }}>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "-.02em",
          fontSize: valSizes[size],
          fontWeight: 600,
          color: valColor,
          lineHeight: 1,
        }}
      >
        {value}
      </div>
      <div
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: 10.5,
          color: "var(--faint)",
          letterSpacing: ".1em",
          textTransform: "uppercase",
          marginTop: boxed ? 7 : 5,
        }}
      >
        {label}
      </div>
    </div>
  );

  if (!boxed) return <div style={style}>{inner}</div>;
  return (
    <div
      style={{
        background: "var(--s2)",
        border: "1px solid var(--line)",
        borderRadius: "var(--radius-sm)",
        padding: "16px 14px",
        ...style,
      }}
    >
      {inner}
    </div>
  );
}
