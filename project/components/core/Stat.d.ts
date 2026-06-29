import React from "react";

export interface StatProps {
  /** The big tabular value, e.g. "92%" or 47. */
  value: React.ReactNode;
  /** Small uppercase caption beneath. */
  label: React.ReactNode;
  /** Value color. */
  tone?: "default" | "good" | "accent";
  size?: "sm" | "md" | "lg";
  /** Wrap in an inset surface tile (results-screen metric). */
  boxed?: boolean;
  style?: React.CSSProperties;
}

/**
 * A value-over-label metric: a big tabular number with a small uppercase
 * caption. Bare for inline score rows, or `boxed` as a metric tile.
 */
export function Stat(props: StatProps): JSX.Element;
