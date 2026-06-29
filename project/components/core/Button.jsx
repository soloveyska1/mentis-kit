import React from "react";

/**
 * mentis Button — the primary action control.
 * Filled = solid iris accent with a soft glow (dark) / shadow (light);
 * ghost = inset neutral surface with a hairline.
 */
export function Button({
  children,
  variant = "primary",   // "primary" | "ghost"
  size = "md",           // "sm" | "md" | "lg"
  full = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const pads = { sm: "9px 16px", md: "14px 24px", lg: "17px 34px" };
  const fontSizes = { sm: 14, md: 16, lg: 17 };
  const radii = { sm: 10, md: 13, lg: 14 };

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    padding: pads[size],
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    fontSize: fontSizes[size],
    lineHeight: 1,
    letterSpacing: "-.01em",
    borderRadius: radii[size],
    border: "1px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    width: full ? "100%" : undefined,
    transition:
      "transform var(--dur-fast) var(--ease), box-shadow var(--dur), background var(--dur), border-color var(--dur)",
    transform: hover && !disabled ? "translateY(-1px)" : "none",
    ...(variant === "primary"
      ? {
          background: hover && !disabled ? "var(--accent-strong)" : "var(--accent)",
          color: "var(--on-accent)",
          boxShadow: hover && !disabled ? "var(--glow-accent-hover)" : "var(--glow-accent)",
        }
      : {
          background: hover && !disabled ? "var(--s3)" : "var(--s2)",
          color: "var(--text)",
          borderColor: "var(--line)",
          boxShadow: "var(--shadow-elevated)",
        }),
    ...style,
  };

  return (
    <button
      type="button"
      disabled={disabled}
      style={base}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      {...rest}
    >
      {children}
    </button>
  );
}
