import React from "react";

export interface ToggleProps {
  /** On/off state. */
  on?: boolean;
  /** Called with the next boolean state. */
  onChange?: (next: boolean) => void;
  style?: React.CSSProperties;
}

/**
 * Binary switch used throughout Settings. Off = neutral track + faint knob;
 * on = accent-soft track, accent knob slid to the right.
 */
export function Toggle(props: ToggleProps): JSX.Element;
