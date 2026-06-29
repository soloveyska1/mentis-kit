import React from "react";

/**
 * mentis Numpad — the on-screen numeric keypad. A 3-col grid of mono digit keys
 * with ⌫ (back) and ↵ (enter) accent action keys. Keys press-scale on tap.
 */
export function Numpad({ onKey, style = {} }) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "back", "0", "enter"];
  const glyph = { back: "⌫", enter: "↵" };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(3, 1fr)",
        gap: 9,
        width: "min(330px, 86vw)",
        ...style,
      }}
    >
      {keys.map((k) => {
        const act = k === "back" || k === "enter";
        return (
          <button
            key={k}
            type="button"
            onClick={() => onKey && onKey(k)}
            style={{
              padding: "15px 0",
              borderRadius: 12,
              background: "var(--s2)",
              border: "1px solid var(--line)",
              fontFamily: "var(--font-mono)",
              fontSize: act ? 18 : 21,
              fontWeight: 500,
              color: act ? "var(--accent)" : "var(--text)",
              cursor: "pointer",
              transition: "transform var(--dur-fast), background var(--dur), border-color var(--dur)",
            }}
          >
            {glyph[k] || k}
          </button>
        );
      })}
    </div>
  );
}
