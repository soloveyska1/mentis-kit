import React from "react";

/**
 * mentis Toggle — a binary switch. Off = neutral track + faint knob;
 * on = solid accent track with a white knob slid right.
 */
export function Toggle({ on = false, onChange, style = {}, ...rest }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange && onChange(!on)}
      style={{
        position: "relative",
        width: 48,
        height: 28,
        borderRadius: 999,
        background: on ? "var(--accent)" : "var(--s3)",
        border: `1px solid ${on ? "var(--accent)" : "var(--line)"}`,
        cursor: "pointer",
        flex: "none",
        boxShadow: on ? "var(--glow-accent-sm)" : "none",
        transition: "background var(--dur), box-shadow var(--dur)",
        padding: 0,
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          position: "absolute",
          top: 3,
          left: 3,
          width: 20,
          height: 20,
          borderRadius: "50%",
          background: on ? "#fff" : "var(--faint)",
          transform: on ? "translateX(20px)" : "none",
          transition: "transform var(--dur) var(--ease), background var(--dur)",
        }}
      />
    </button>
  );
}
