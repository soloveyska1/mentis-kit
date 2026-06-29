import React from "react";

/**
 * mentis Segmented — single-select control. The active segment is filled with
 * the solid iris accent and lifts on a soft glow. Used for Mode, Difficulty,
 * Duration, "On mistake".
 */
export function Segmented({ options = [], value, onChange, size = "md", style = {} }) {
  const sm = size === "sm";
  return (
    <div
      style={{
        display: "inline-flex",
        background: "var(--s2)",
        border: "1px solid var(--line)",
        borderRadius: 12,
        padding: 4,
        gap: 3,
        ...style,
      }}
    >
      {options.map((opt) => {
        const val = typeof opt === "string" ? opt : opt.value;
        const label = typeof opt === "string" ? opt : opt.label;
        const on = val === value;
        return (
          <button
            key={val}
            type="button"
            onClick={() => onChange && onChange(val)}
            style={{
              padding: sm ? "7px 13px" : "9px 16px",
              borderRadius: 9,
              border: "none",
              fontFamily: "var(--font-sans)",
              fontWeight: on ? 600 : 500,
              fontSize: sm ? 13 : 14,
              letterSpacing: "-.01em",
              cursor: "pointer",
              color: on ? "var(--on-accent)" : "var(--muted)",
              background: on ? "var(--accent)" : "transparent",
              boxShadow: on ? "var(--glow-accent-sm)" : "none",
              transition: "all var(--dur)",
            }}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
