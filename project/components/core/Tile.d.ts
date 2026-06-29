import React from "react";

export interface TileProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Emoji or glyph shown in the accent icon chip. */
  icon?: React.ReactNode;
  title: React.ReactNode;
  subtitle?: React.ReactNode;
  /** Best-result line (accent). Omit to show the empty label. */
  best?: React.ReactNode;
  /** Text shown when `best` is absent. Default "не начато". */
  bestEmpty?: string;
}

/**
 * A tappable module launcher from the home catalog: accent icon chip, title,
 * one-line subtitle, and a footer best-result line. Lifts on hover.
 *
 * @startingPoint section="Core" subtitle="Module launcher tile" viewport="700x170"
 */
export function Tile(props: TileProps): JSX.Element;
