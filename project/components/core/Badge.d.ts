import React from "react";

export interface BadgeProps {
  /** "soft" tinted pill (default) or "solid" accent-gradient eyebrow badge. */
  variant?: "soft" | "solid";
  /** Color family for the soft variant. */
  tone?: "accent" | "good" | "bad";
  children?: React.ReactNode;
  style?: React.CSSProperties;
}

/**
 * A small rounded pill. `solid` is the uppercase accent-gradient "new record"
 * badge; `soft` is a tinted status pill (accent / good / bad).
 */
export function Badge(props: BadgeProps): JSX.Element;
