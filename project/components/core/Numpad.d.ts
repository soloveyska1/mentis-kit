import React from "react";

export interface NumpadProps {
  /** Called with the pressed key: "0".."9", "back", or "enter". */
  onKey?: (key: string) => void;
  style?: React.CSSProperties;
}

/**
 * The on-screen numeric keypad shown during practice: a 3-column grid of digit
 * keys plus ⌫ (back) and ↵ (enter) accent action keys.
 *
 * @startingPoint section="Core" subtitle="On-screen numeric keypad" viewport="700x300"
 */
export function Numpad(props: NumpadProps): JSX.Element;
