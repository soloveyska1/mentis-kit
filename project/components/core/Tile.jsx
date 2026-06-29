import React from "react";

/**
 * mentis Tile — a tappable module launcher. Lucide icon in an accent-faint
 * chip, title, one-line subtitle, and a mono best-result footer. Lifts on hover.
 * `icon` is any node (pass a Lucide <i data-lucide> or an SVG/glyph).
 */
export function Tile({ icon, title, subtitle, best, bestEmpty, style = {}, ...rest }) {
  const [hover, setHover] = React.useState(false);
  return (
    <button
      type="button"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        textAlign: "left",
        background: "var(--s1)",
        border: `1px solid ${hover ? "var(--line-strong)" : "var(--line)"}`,
        borderRadius: "var(--radius-sm)",
        padding: 18,
        display: "flex",
        flexDirection: "column",
        gap: 6,
        minHeight: 132,
        fontFamily: "var(--font-sans)",
        cursor: "pointer",
        color: "var(--text)",
        boxShadow: hover ? "var(--shadow-lift)" : "var(--shadow-elevated)",
        transform: hover ? "translateY(-3px)" : "none",
        transition:
          "transform var(--dur-fast) var(--ease), border-color var(--dur), box-shadow var(--dur)",
        ...style,
      }}
      {...rest}
    >
      <span
        style={{
          width: 44,
          height: 44,
          borderRadius: 11,
          display: "grid",
          placeItems: "center",
          background: "var(--accent-faint)",
          color: "var(--accent)",
          marginBottom: 4,
        }}
      >
        {icon}
      </span>
      <span style={{ fontWeight: 600, fontSize: 16, letterSpacing: "-.01em" }}>{title}</span>
      <span style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.45, flex: 1 }}>
        {subtitle}
      </span>
      <span style={{ marginTop: 4 }}>
        {best != null ? (
          <span
            className="tnum"
            style={{ fontSize: 12, fontWeight: 500, color: "var(--accent)", letterSpacing: ".02em" }}
          >
            {best}
          </span>
        ) : (
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: 11,
              letterSpacing: ".06em",
              textTransform: "uppercase",
              color: "var(--faint)",
            }}
          >
            {bestEmpty || "не начато"}
          </span>
        )}
      </span>
    </button>
  );
}
