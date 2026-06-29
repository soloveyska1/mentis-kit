import React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Default "primary". */
  variant?: "primary" | "ghost";
  /** Size. Default "md". */
  size?: "sm" | "md" | "lg";
  /** Stretch to fill container width. */
  full?: boolean;
  children?: React.ReactNode;
}

/**
 * The primary action control in mentis. Filled accent-gradient button with a
 * soft accent glow, or a neutral inset "ghost" for secondary actions.
 *
 * @startingPoint section="Core" subtitle="Primary & ghost action buttons" viewport="700x150"
 */
export function Button(props: ButtonProps): JSX.Element;
