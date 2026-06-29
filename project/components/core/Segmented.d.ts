import React from "react";

export interface SegmentedOption {
  value: string;
  label: React.ReactNode;
}

export interface SegmentedProps {
  /** Options as plain strings or {value,label} objects. */
  options: (string | SegmentedOption)[];
  /** Currently selected value. */
  value: string;
  /** Called with the new value. */
  onChange?: (value: string) => void;
  /** "sm" for the compact variant used inside settings rows. */
  size?: "sm" | "md";
  style?: React.CSSProperties;
}

/**
 * Single-select segmented control. The active segment fills with the accent
 * gradient and lifts on a soft glow. Used for Mode, Difficulty, Duration.
 *
 * @startingPoint section="Core" subtitle="Single-select segmented control" viewport="700x140"
 */
export function Segmented(props: SegmentedProps): JSX.Element;
