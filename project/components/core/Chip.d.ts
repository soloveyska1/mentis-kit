import React from "react";

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Leading operator glyph, e.g. "+" "−" "×" "÷". Turns accent when `on`. */
  op?: string;
  /** Selected state. */
  on?: boolean;
  children?: React.ReactNode;
}

/**
 * A toggleable pill for multi-select. In mentis it selects which arithmetic
 * operations are in play; the operator glyph turns accent when selected.
 */
export function Chip(props: ChipProps): JSX.Element;
