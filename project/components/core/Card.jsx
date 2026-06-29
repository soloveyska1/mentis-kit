import React from "react";

/**
 * mentis Card — the base surface. Depth from the surface ramp + hairline (dark)
 * or a soft neutral shadow (light). `glass` is a translucent blurred panel that
 * floats over the ambient page wash.
 */
export function Card({ children, glass = false, style = {}, ...rest }) {
  return (
    <div
      style={{
        background: glass ? "var(--glass-bg)" : "var(--s1)",
        border: "1px solid var(--line)",
        borderRadius: "var(--radius)",
        padding: "var(--pad-card)",
        color: "var(--text)",
        boxShadow: glass ? "var(--shadow-lift)" : "var(--shadow-elevated)",
        ...(glass
          ? { WebkitBackdropFilter: "var(--glass-blur)", backdropFilter: "var(--glass-blur)" }
          : {}),
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
