import React from "react";

/**
 * mentis Badge — a small rounded pill. `solid` is the iris "new record" badge
 * (UPPERCASE mono); `soft` is a tinted status pill (accent / good / bad / warn).
 */
export function Badge({ children, variant = "soft", tone = "accent", style = {} }) {
  const tones = {
    accent: { soft: "var(--accent-soft)", fg: "var(--accent)" },
    good: { soft: "var(--good-soft)", fg: "var(--good)" },
    bad: { soft: "var(--bad-soft)", fg: "var(--bad)" },
    warn: { soft: "var(--warn-soft)", fg: "var(--warn)" },
  };
  const t = tones[tone] || tones.accent;

  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    borderRadius: 999,
    lineHeight: 1,
    ...style,
  };

  if (variant === "solid") {
    return (
      <span
        style={{
          ...base,
          padding: "5px 12px",
          fontFamily: "var(--font-mono)",
          fontWeight: 600,
          fontSize: 11,
          letterSpacing: ".1em",
          textTransform: "uppercase",
          color: "var(--on-accent)",
          background: "var(--accent)",
          boxShadow: "var(--glow-accent-sm)",
        }}
      >
        {children}
      </span>
    );
  }
  return (
    <span
      style={{
        ...base,
        padding: "6px 13px",
        fontFamily: "var(--font-sans)",
        fontWeight: 500,
        fontSize: 13,
        color: t.fg,
        background: t.soft,
      }}
    >
      {children}
    </span>
  );
}
