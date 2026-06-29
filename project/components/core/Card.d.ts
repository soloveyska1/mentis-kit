import React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Translucent blurred glass panel that floats over the page glow. */
  glass?: boolean;
  children?: React.ReactNode;
}

/**
 * The base surface. 20px radius, hairline border, no drop-shadow — depth is
 * carried by the stepped surface ramp. `glass` blurs the ambient glow behind it.
 */
export function Card(props: CardProps): JSX.Element;
