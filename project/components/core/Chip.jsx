import React from "react";

/**
 * mentis Chip — a toggleable pill for multi-select (which operations are in
 * play). The operator glyph is mono; selecting tints the fill accent-faint,
 * brings the border to accent, and lights the glyph.
 */
export function Chip({ children, op, on = false, style = {}, ...rest }) {
  return (
    <button
      type="button"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 9,
        padding: "10px 16px",
        borderRadius: "var(--radius-sm)",
        background: on ? "var(--accent-faint)" : "var(--s2)",
        border: `1px solid ${on ? "var(--accent)" : "var(--line)"}`,
        fontFamily: "var(--font-sans)",
        fontWeight: 500,
        fontSize: 15,
        color: on ? "var(--text)" : "var(--muted)",
        cursor: "pointer",
        transition: "all var(--dur) var(--ease)",
        ...style,
      }}
      {...rest}
    >
      {op != null && (
        <span
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: 17,
            width: 18,
            textAlign: "center",
            color: on ? "var(--accent)" : "var(--faint)",
            transition: "color var(--dur)",
          }}
        >
          {op}
        </span>
      )}
      {children}
    </button>
  );
}
