/* @ds-bundle: {"format":3,"namespace":"MentisDesignSystem_065cba","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Chip","sourcePath":"components/core/Chip.jsx"},{"name":"Numpad","sourcePath":"components/core/Numpad.jsx"},{"name":"Segmented","sourcePath":"components/core/Segmented.jsx"},{"name":"Stat","sourcePath":"components/core/Stat.jsx"},{"name":"Tile","sourcePath":"components/core/Tile.jsx"},{"name":"Toggle","sourcePath":"components/core/Toggle.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"7ce88bf33716","components/core/Button.jsx":"a400f7f344c0","components/core/Card.jsx":"26df0ed38bc9","components/core/Chip.jsx":"2a19ac62aaa9","components/core/Numpad.jsx":"6d3b41b88d87","components/core/Segmented.jsx":"cf8fd83e2065","components/core/Stat.jsx":"ed5700b06dc8","components/core/Tile.jsx":"0c0f8d4ed89f","components/core/Toggle.jsx":"742b64e6bb7d","ui_kits/mentis/App.jsx":"3cd2cdf7f771","ui_kits/mentis/Game.jsx":"e4a37eae2b54","ui_kits/mentis/Home.jsx":"443b4c19830d","ui_kits/mentis/Modules.jsx":"a71184b6b704","ui_kits/mentis/ModulesB.jsx":"b970f72d1869","ui_kits/mentis/Results.jsx":"8c81261a5328","ui_kits/mentis/Settings.jsx":"0da03868f862","ui_kits/mentis/Stats.jsx":"57095172c10d"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MentisDesignSystem_065cba = window.MentisDesignSystem_065cba || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
/**
 * mentis Badge — a small rounded pill. `solid` is the iris "new record" badge
 * (UPPERCASE mono); `soft` is a tinted status pill (accent / good / bad / warn).
 */
function Badge({
  children,
  variant = "soft",
  tone = "accent",
  style = {}
}) {
  const tones = {
    accent: {
      soft: "var(--accent-soft)",
      fg: "var(--accent)"
    },
    good: {
      soft: "var(--good-soft)",
      fg: "var(--good)"
    },
    bad: {
      soft: "var(--bad-soft)",
      fg: "var(--bad)"
    },
    warn: {
      soft: "var(--warn-soft)",
      fg: "var(--warn)"
    }
  };
  const t = tones[tone] || tones.accent;
  const base = {
    display: "inline-flex",
    alignItems: "center",
    gap: 7,
    borderRadius: 999,
    lineHeight: 1,
    ...style
  };
  if (variant === "solid") {
    return /*#__PURE__*/React.createElement("span", {
      style: {
        ...base,
        padding: "5px 12px",
        fontFamily: "var(--font-mono)",
        fontWeight: 600,
        fontSize: 11,
        letterSpacing: ".1em",
        textTransform: "uppercase",
        color: "var(--on-accent)",
        background: "var(--accent)",
        boxShadow: "var(--glow-accent-sm)"
      }
    }, children);
  }
  return /*#__PURE__*/React.createElement("span", {
    style: {
      ...base,
      padding: "6px 13px",
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 13,
      color: t.fg,
      background: t.soft
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * mentis Button — the primary action control.
 * Filled = solid iris accent with a soft glow (dark) / shadow (light);
 * ghost = inset neutral surface with a hairline.
 */
function Button({
  children,
  variant = "primary",
  // "primary" | "ghost"
  size = "md",
  // "sm" | "md" | "lg"
  full = false,
  disabled = false,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const pads = {
    sm: "9px 16px",
    md: "14px 24px",
    lg: "17px 34px"
  };
  const fontSizes = {
    sm: 14,
    md: 16,
    lg: 17
  };
  const radii = {
    sm: 10,
    md: 13,
    lg: 14
  };
  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    padding: pads[size],
    fontFamily: "var(--font-sans)",
    fontWeight: 600,
    fontSize: fontSizes[size],
    lineHeight: 1,
    letterSpacing: "-.01em",
    borderRadius: radii[size],
    border: "1px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    width: full ? "100%" : undefined,
    transition: "transform var(--dur-fast) var(--ease), box-shadow var(--dur), background var(--dur), border-color var(--dur)",
    transform: hover && !disabled ? "translateY(-1px)" : "none",
    ...(variant === "primary" ? {
      background: hover && !disabled ? "var(--accent-strong)" : "var(--accent)",
      color: "var(--on-accent)",
      boxShadow: hover && !disabled ? "var(--glow-accent-hover)" : "var(--glow-accent)"
    } : {
      background: hover && !disabled ? "var(--s3)" : "var(--s2)",
      color: "var(--text)",
      borderColor: "var(--line)",
      boxShadow: "var(--shadow-elevated)"
    }),
    ...style
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: base,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false)
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * mentis Card — the base surface. Depth from the surface ramp + hairline (dark)
 * or a soft neutral shadow (light). `glass` is a translucent blurred panel that
 * floats over the ambient page wash.
 */
function Card({
  children,
  glass = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: glass ? "var(--glass-bg)" : "var(--s1)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius)",
      padding: "var(--pad-card)",
      color: "var(--text)",
      boxShadow: glass ? "var(--shadow-lift)" : "var(--shadow-elevated)",
      ...(glass ? {
        WebkitBackdropFilter: "var(--glass-blur)",
        backdropFilter: "var(--glass-blur)"
      } : {}),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Chip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * mentis Chip — a toggleable pill for multi-select (which operations are in
 * play). The operator glyph is mono; selecting tints the fill accent-faint,
 * brings the border to accent, and lights the glyph.
 */
function Chip({
  children,
  op,
  on = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 9,
      padding: "10px 16px",
      borderRadius: "var(--radius-sm)",
      background: on ? "var(--accent-faint)" : "var(--s2)",
      border: `1px solid ${on ? "var(--accent)" : "var(--line)"}`,
      fontFamily: "var(--font-sans)",
      fontWeight: 500,
      fontSize: 15,
      color: on ? "var(--text)" : "var(--muted)",
      cursor: "pointer",
      transition: "all var(--dur) var(--ease)",
      ...style
    }
  }, rest), op != null && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 17,
      width: 18,
      textAlign: "center",
      color: on ? "var(--accent)" : "var(--faint)",
      transition: "color var(--dur)"
    }
  }, op), children);
}
Object.assign(__ds_scope, { Chip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Chip.jsx", error: String((e && e.message) || e) }); }

// components/core/Numpad.jsx
try { (() => {
/**
 * mentis Numpad — the on-screen numeric keypad. A 3-col grid of mono digit keys
 * with ⌫ (back) and ↵ (enter) accent action keys. Keys press-scale on tap.
 */
function Numpad({
  onKey,
  style = {}
}) {
  const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "back", "0", "enter"];
  const glyph = {
    back: "⌫",
    enter: "↵"
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: 9,
      width: "min(330px, 86vw)",
      ...style
    }
  }, keys.map(k => {
    const act = k === "back" || k === "enter";
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      type: "button",
      onClick: () => onKey && onKey(k),
      style: {
        padding: "15px 0",
        borderRadius: 12,
        background: "var(--s2)",
        border: "1px solid var(--line)",
        fontFamily: "var(--font-mono)",
        fontSize: act ? 18 : 21,
        fontWeight: 500,
        color: act ? "var(--accent)" : "var(--text)",
        cursor: "pointer",
        transition: "transform var(--dur-fast), background var(--dur), border-color var(--dur)"
      }
    }, glyph[k] || k);
  }));
}
Object.assign(__ds_scope, { Numpad });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Numpad.jsx", error: String((e && e.message) || e) }); }

// components/core/Segmented.jsx
try { (() => {
/**
 * mentis Segmented — single-select control. The active segment is filled with
 * the solid iris accent and lifts on a soft glow. Used for Mode, Difficulty,
 * Duration, "On mistake".
 */
function Segmented({
  options = [],
  value,
  onChange,
  size = "md",
  style = {}
}) {
  const sm = size === "sm";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      background: "var(--s2)",
      border: "1px solid var(--line)",
      borderRadius: 12,
      padding: 4,
      gap: 3,
      ...style
    }
  }, options.map(opt => {
    const val = typeof opt === "string" ? opt : opt.value;
    const label = typeof opt === "string" ? opt : opt.label;
    const on = val === value;
    return /*#__PURE__*/React.createElement("button", {
      key: val,
      type: "button",
      onClick: () => onChange && onChange(val),
      style: {
        padding: sm ? "7px 13px" : "9px 16px",
        borderRadius: 9,
        border: "none",
        fontFamily: "var(--font-sans)",
        fontWeight: on ? 600 : 500,
        fontSize: sm ? 13 : 14,
        letterSpacing: "-.01em",
        cursor: "pointer",
        color: on ? "var(--on-accent)" : "var(--muted)",
        background: on ? "var(--accent)" : "transparent",
        boxShadow: on ? "var(--glow-accent-sm)" : "none",
        transition: "all var(--dur)"
      }
    }, label);
  }));
}
Object.assign(__ds_scope, { Segmented });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Segmented.jsx", error: String((e && e.message) || e) }); }

// components/core/Stat.jsx
try { (() => {
/**
 * mentis Stat — a value-over-label metric. The value is the mono "instrument"
 * face (tabular); the caption is a small UPPERCASE mono eyebrow. `boxed` wraps
 * it in an inset tile (results metrics); plain is the bare inline stat.
 */
function Stat({
  value,
  label,
  tone = "default",
  // "default" | "good" | "accent" | "bad"
  size = "md",
  // "sm" | "md" | "lg"
  boxed = false,
  style = {}
}) {
  const valSizes = {
    sm: 23,
    md: 27,
    lg: 34
  };
  const valColor = tone === "good" ? "var(--good)" : tone === "bad" ? "var(--bad)" : tone === "accent" ? "var(--accent)" : "var(--text)";
  const inner = /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: boxed ? "center" : "inherit"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontVariantNumeric: "tabular-nums",
      letterSpacing: "-.02em",
      fontSize: valSizes[size],
      fontWeight: 600,
      color: valColor,
      lineHeight: 1
    }
  }, value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 10.5,
      color: "var(--faint)",
      letterSpacing: ".1em",
      textTransform: "uppercase",
      marginTop: boxed ? 7 : 5
    }
  }, label));
  if (!boxed) return /*#__PURE__*/React.createElement("div", {
    style: style
  }, inner);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--s2)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius-sm)",
      padding: "16px 14px",
      ...style
    }
  }, inner);
}
Object.assign(__ds_scope, { Stat });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Stat.jsx", error: String((e && e.message) || e) }); }

// components/core/Tile.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * mentis Tile — a tappable module launcher. Lucide icon in an accent-faint
 * chip, title, one-line subtitle, and a mono best-result footer. Lifts on hover.
 * `icon` is any node (pass a Lucide <i data-lucide> or an SVG/glyph).
 */
function Tile({
  icon,
  title,
  subtitle,
  best,
  bestEmpty,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      textAlign: "left",
      background: "var(--s1)",
      border: `1px solid ${hover ? "var(--line-strong)" : "var(--line)"}`,
      borderRadius: "var(--radius-sm)",
      padding: 18,
      display: "flex",
      flexDirection: "column",
      gap: 6,
      minHeight: 132,
      fontFamily: "var(--font-sans)",
      cursor: "pointer",
      color: "var(--text)",
      boxShadow: hover ? "var(--shadow-lift)" : "var(--shadow-elevated)",
      transform: hover ? "translateY(-3px)" : "none",
      transition: "transform var(--dur-fast) var(--ease), border-color var(--dur), box-shadow var(--dur)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: 11,
      display: "grid",
      placeItems: "center",
      background: "var(--accent-faint)",
      color: "var(--accent)",
      marginBottom: 4
    }
  }, icon), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 16,
      letterSpacing: "-.01em"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13.5,
      color: "var(--muted)",
      lineHeight: 1.45,
      flex: 1
    }
  }, subtitle), /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 4
    }
  }, best != null ? /*#__PURE__*/React.createElement("span", {
    className: "tnum",
    style: {
      fontSize: 12,
      fontWeight: 500,
      color: "var(--accent)",
      letterSpacing: ".02em"
    }
  }, best) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: 11,
      letterSpacing: ".06em",
      textTransform: "uppercase",
      color: "var(--faint)"
    }
  }, bestEmpty || "не начато")));
}
Object.assign(__ds_scope, { Tile });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tile.jsx", error: String((e && e.message) || e) }); }

// components/core/Toggle.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * mentis Toggle — a binary switch. Off = neutral track + faint knob;
 * on = solid accent track with a white knob slid right.
 */
function Toggle({
  on = false,
  onChange,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    role: "switch",
    "aria-checked": on,
    onClick: () => onChange && onChange(!on),
    style: {
      position: "relative",
      width: 48,
      height: 28,
      borderRadius: 999,
      background: on ? "var(--accent)" : "var(--s3)",
      border: `1px solid ${on ? "var(--accent)" : "var(--line)"}`,
      cursor: "pointer",
      flex: "none",
      boxShadow: on ? "var(--glow-accent-sm)" : "none",
      transition: "background var(--dur), box-shadow var(--dur)",
      padding: 0,
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 3,
      left: 3,
      width: 20,
      height: 20,
      borderRadius: "50%",
      background: on ? "#fff" : "var(--faint)",
      transform: on ? "translateX(20px)" : "none",
      transition: "transform var(--dur) var(--ease), background var(--dur)"
    }
  }));
}
Object.assign(__ds_scope, { Toggle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Toggle.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mentis/App.jsx
try { (() => {
/* mentis UI kit — root shell: glass topbar, nav, dark/light toggle, and the
   screen router (Home → Game → Results, plus Stats / Settings). */
const DS = window.MentisDesignSystem_065cba;
const {
  Button
} = DS;
const OPS = {
  add: "+",
  sub: "−",
  mul: "×",
  div: "÷"
};
const OP_NAMES = {
  add: "Сложение",
  sub: "Вычитание",
  mul: "Умножение",
  div: "Деление"
};
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
function genProblem(activeOps, preset) {
  const ranges = {
    easy: {
      add: [2, 20],
      mul: [2, 12]
    },
    zetamac: {
      add: [2, 100],
      mul: [2, 12]
    },
    hard: {
      add: [2, 999],
      mul: [12, 99]
    }
  }[preset] || {
    add: [2, 100],
    mul: [2, 12]
  };
  const op = activeOps[Math.floor(Math.random() * activeOps.length)];
  let a, b, ans;
  if (op === "add") {
    a = rand(...ranges.add);
    b = rand(...ranges.add);
    ans = a + b;
  } else if (op === "sub") {
    const s = rand(...ranges.add),
      d = rand(...ranges.add);
    a = s + d;
    b = d;
    ans = s;
  } else if (op === "mul") {
    a = rand(...ranges.mul);
    b = rand(2, 100);
    ans = a * b;
  } else {
    const div = rand(2, 12),
      q = rand(2, 12);
    a = div * q;
    b = div;
    ans = q;
  }
  return {
    op,
    a,
    b,
    sym: OPS[op],
    ans
  };
}
function Icon({
  name,
  size = 18,
  style
}) {
  return /*#__PURE__*/React.createElement("i", {
    "data-lucide": name,
    style: {
      width: size,
      height: size,
      display: "inline-flex",
      ...style
    }
  });
}
function useLucide() {
  React.useEffect(() => {
    if (window.lucide) window.lucide.createIcons({
      attrs: {
        "stroke-width": 1.75
      }
    });
  });
}
function Brand() {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 11,
      userSelect: "none"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: 34,
      height: 34,
      borderRadius: 10,
      flex: "none",
      background: "var(--grad-accent)",
      display: "grid",
      placeItems: "center",
      fontWeight: 800,
      color: "#fff",
      fontSize: 18,
      boxShadow: "var(--glow-accent-sm)"
    }
  }, "m"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      letterSpacing: "-.01em",
      fontSize: 18,
      whiteSpace: "nowrap"
    }
  }, "mentis ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--faint)",
      fontWeight: 500
    }
  }, "\xB7 \u0443\u0441\u0442\u043D\u044B\u0439 \u0441\u0447\u0451\u0442")));
}
function Nav({
  view,
  onNav
}) {
  const items = [["home", "Тренировка"], ["stats", "Статистика"], ["settings", "Настройки"]];
  return /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: 3,
      background: "var(--s2)",
      padding: 4,
      borderRadius: 12,
      border: "1px solid var(--line)"
    }
  }, items.map(([id, label]) => {
    const active = view === id || id === "home" && (view === "game" || view === "results");
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      type: "button",
      onClick: () => onNav(id),
      style: {
        padding: "8px 15px",
        borderRadius: 9,
        fontSize: 14,
        fontWeight: active ? 600 : 500,
        border: "none",
        cursor: "pointer",
        fontFamily: "var(--font-sans)",
        letterSpacing: "-.01em",
        background: active ? "var(--s3)" : "transparent",
        color: active ? "var(--text)" : "var(--muted)",
        transition: "color var(--dur), background var(--dur)"
      }
    }, label);
  }));
}
function ThemeToggle({
  theme,
  onToggle
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: onToggle,
    "aria-label": "\u0421\u043C\u0435\u043D\u0438\u0442\u044C \u0442\u0435\u043C\u0443",
    style: {
      width: 38,
      height: 38,
      borderRadius: 10,
      flex: "none",
      display: "grid",
      placeItems: "center",
      background: "var(--s2)",
      border: "1px solid var(--line)",
      color: "var(--muted)",
      cursor: "pointer",
      transition: "color var(--dur), background var(--dur)"
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: theme === "light" ? "moon" : "sun",
    size: 18
  }));
}
function App() {
  const [view, setView] = React.useState("home");
  const [moduleId, setModuleId] = React.useState(null);
  const [theme, setTheme] = React.useState("dark");
  const [cfg, setCfg] = React.useState({
    mode: "adaptive",
    preset: "zetamac",
    duration: 120,
    ops: {
      add: true,
      sub: true,
      mul: true,
      div: true
    },
    sound: true,
    autoAdvance: true,
    calm: false,
    teach: "interactive"
  });
  const [session, setSession] = React.useState(null);
  useLucide();
  const setView2 = v => {
    setView(v);
    window.scrollTo({
      top: 0
    });
  };
  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") root.setAttribute("data-theme", "light");else root.removeAttribute("data-theme");
  }, [theme]);
  const start = () => {
    setSession(null);
    setView2("game");
  };
  const finish = result => {
    setSession(result);
    setView2("results");
  };
  const openModule = id => {
    setModuleId(id);
    setView2("module");
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--app-max)",
      margin: "0 auto",
      padding: "0 24px 72px",
      minHeight: "100%"
    }
  }, /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 16,
      padding: "16px 16px",
      margin: "14px 0 22px",
      position: "sticky",
      top: 14,
      zIndex: 40,
      background: "var(--glass-bg)",
      WebkitBackdropFilter: "var(--glass-blur)",
      backdropFilter: "var(--glass-blur)",
      border: "1px solid var(--line)",
      borderRadius: "var(--radius)",
      boxShadow: "var(--shadow-lift)"
    }
  }, /*#__PURE__*/React.createElement(Brand, null), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10
    }
  }, /*#__PURE__*/React.createElement(Nav, {
    view: view,
    onNav: setView2
  }), /*#__PURE__*/React.createElement(ThemeToggle, {
    theme: theme,
    onToggle: () => setTheme(t => t === "light" ? "dark" : "light")
  }))), view === "home" && /*#__PURE__*/React.createElement(window.MK.Home, {
    cfg: cfg,
    setCfg: setCfg,
    onStart: start,
    onOpenModule: openModule
  }), view === "game" && /*#__PURE__*/React.createElement(window.MK.Game, {
    cfg: cfg,
    onFinish: finish,
    onQuit: () => setView2("home")
  }), view === "results" && /*#__PURE__*/React.createElement(window.MK.Results, {
    session: session,
    onHome: () => setView2("home"),
    onAgain: start
  }), view === "module" && /*#__PURE__*/React.createElement(window.MK.Module, {
    id: moduleId,
    onHome: () => setView2("home")
  }), view === "stats" && /*#__PURE__*/React.createElement(window.MK.Stats, null), view === "settings" && /*#__PURE__*/React.createElement(window.MK.Settings, {
    cfg: cfg,
    setCfg: setCfg,
    theme: theme,
    setTheme: setTheme
  }));
}
window.MK = window.MK || {};
Object.assign(window.MK, {
  App,
  Brand,
  Nav,
  Icon,
  useLucide,
  genProblem,
  OPS,
  OP_NAMES,
  rand
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mentis/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mentis/Game.jsx
try { (() => {
/* mentis UI kit — Game: the live training arena. Timer + progress bar, the big
   problem, an underline answer field, on-screen Numpad, and live score chips. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const {
    Button,
    Numpad
  } = DS;
  function fmt(sec) {
    const m = Math.floor(sec / 60),
      s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }
  function Game({
    cfg,
    onFinish,
    onQuit
  }) {
    const activeOps = Object.keys(cfg.ops).filter(o => cfg.ops[o]);
    const total = cfg.duration || 0;
    const [cur, setCur] = React.useState(() => window.MK.genProblem(activeOps, cfg.preset));
    const [val, setVal] = React.useState("");
    const [remain, setRemain] = React.useState(total || 120);
    const [feedback, setFeedback] = React.useState(null); // {ok, ans}
    const [swap, setSwap] = React.useState(0);
    const stats = React.useRef({
      correct: 0,
      attempts: 0,
      perOp: {},
      rts: [],
      mistakes: [],
      shownAt: performance.now()
    });
    const lockRef = React.useRef(false);
    const end = React.useCallback(() => {
      const s = stats.current;
      const elapsed = total || (s.attempts ? 90 : 1);
      onFinish({
        correct: s.correct,
        attempts: s.attempts,
        mode: cfg.mode,
        ppm: s.correct / ((total || 90) / 60),
        acc: s.attempts ? s.correct / s.attempts : 0,
        medRt: 1400,
        p90Rt: 2800,
        perOp: s.perOp,
        mistakes: s.mistakes,
        record: s.correct >= 47
      });
    }, [cfg.mode, total, onFinish]);
    React.useEffect(() => {
      if (total === 0) return; // untimed
      const id = setInterval(() => setRemain(r => {
        if (r <= 0.25) {
          clearInterval(id);
          end();
          return 0;
        }
        return r - 0.25;
      }), 250);
      return () => clearInterval(id);
    }, [total, end]);
    const next = () => {
      setCur(window.MK.genProblem(activeOps, cfg.preset));
      setVal("");
      setFeedback(null);
      setSwap(n => n + 1);
      stats.current.shownAt = performance.now();
      lockRef.current = false;
    };
    const register = correct => {
      const s = stats.current,
        op = cur.op;
      s.attempts++;
      s.perOp[op] = s.perOp[op] || {
        correct: 0,
        attempts: 0
      };
      s.perOp[op].attempts++;
      if (correct) {
        s.correct++;
        s.perOp[op].correct++;
      } else s.mistakes.push({
        a: cur.a,
        b: cur.b,
        sym: cur.sym,
        ans: cur.ans,
        you: val || "—"
      });
    };
    const commit = () => {
      if (lockRef.current || val === "") return;
      lockRef.current = true;
      if (Number(val) === cur.ans) {
        register(true);
        setFeedback({
          ok: true
        });
        setTimeout(next, 150);
      } else {
        register(false);
        setFeedback({
          ok: false,
          ans: cur.ans
        });
        setTimeout(next, 900);
      }
    };
    const onKey = k => {
      if (k === "back") setVal(v => v.slice(0, -1));else if (k === "enter") commit();else setVal(v => (v + k).replace(/[^\d]/g, ""));
    };

    // auto-advance on correct typed value
    React.useEffect(() => {
      if (cfg.autoAdvance && val !== "" && Number(val) === cur.ans && !lockRef.current) {
        lockRef.current = true;
        register(true);
        setFeedback({
          ok: true
        });
        setTimeout(next, 150);
      }
    }, [val]);
    const acc = stats.current.attempts ? Math.round(stats.current.correct / stats.current.attempts * 100) + "%" : "—";
    const pct = total ? remain / total * 100 : 100;
    const low = total && remain <= 10;
    return /*#__PURE__*/React.createElement("section", {
      style: {
        position: "relative"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: "72vh",
        display: "flex",
        flexDirection: "column"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 14,
        paddingTop: 4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "tnum",
      style: {
        fontSize: 24,
        fontWeight: 600,
        color: low ? "var(--bad)" : "var(--text)"
      }
    }, cfg.calm ? "" : total ? fmt(Math.ceil(remain)) : "∞"), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 6,
        borderRadius: 99,
        background: "var(--s2)",
        marginTop: 8,
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("i", {
      style: {
        display: "block",
        height: "100%",
        width: pct + "%",
        borderRadius: 99,
        background: low ? "var(--bad)" : "var(--accent)",
        transition: "width .25s linear"
      }
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 22,
        alignItems: "baseline"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "tnum",
      style: {
        fontSize: 24,
        fontWeight: 600,
        color: "var(--good)"
      }
    }, stats.current.correct), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 10.5,
        color: "var(--faint)",
        letterSpacing: ".1em",
        textTransform: "uppercase"
      }
    }, "\u0432\u0435\u0440\u043D\u043E")), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "tnum",
      style: {
        fontSize: 24,
        fontWeight: 600
      }
    }, acc), /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 10.5,
        color: "var(--faint)",
        letterSpacing: ".1em",
        textTransform: "uppercase"
      }
    }, "\u0442\u043E\u0447\u043D\u043E\u0441\u0442\u044C")))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 26,
        padding: "30px 0"
      }
    }, /*#__PURE__*/React.createElement("div", {
      key: swap,
      className: "tnum",
      style: {
        fontSize: "clamp(46px,13vw,104px)",
        fontWeight: 700,
        letterSpacing: "-.025em",
        lineHeight: 1,
        display: "flex",
        alignItems: "center",
        gap: ".28em",
        animation: "mentis-swap var(--dur-slow) var(--ease)"
      }
    }, /*#__PURE__*/React.createElement("span", null, cur.a), /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--accent)",
        fontWeight: 600
      }
    }, cur.sym), /*#__PURE__*/React.createElement("span", null, cur.b)), /*#__PURE__*/React.createElement("div", {
      style: {
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 14,
        width: "min(440px, 90vw)"
      }
    }, /*#__PURE__*/React.createElement("input", {
      value: val,
      onChange: e => setVal(e.target.value.replace(/[^\d]/g, "")),
      onKeyDown: e => {
        if (e.key === "Enter") {
          e.preventDefault();
          commit();
        }
      },
      autoFocus: true,
      inputMode: "numeric",
      placeholder: "?",
      "aria-label": "\u0412\u0430\u0448 \u043E\u0442\u0432\u0435\u0442",
      style: {
        width: "100%",
        textAlign: "center",
        background: "transparent",
        color: "var(--text)",
        border: "none",
        borderBottom: `2px solid ${feedback ? feedback.ok ? "var(--good)" : "var(--bad)" : "var(--line-strong)"}`,
        padding: "10px 0 14px",
        fontSize: "clamp(34px,9vw,58px)",
        fontWeight: 700,
        outline: "none",
        caretColor: "var(--accent)",
        fontVariantNumeric: "tabular-nums",
        fontFamily: "var(--font-mono)",
        letterSpacing: "-.02em"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 30,
        fontSize: 16,
        fontWeight: 600,
        display: "flex",
        alignItems: "center",
        gap: 8,
        opacity: feedback && !feedback.ok ? 1 : 0,
        color: "var(--bad)",
        transition: "opacity var(--dur)"
      }
    }, feedback && !feedback.ok && /*#__PURE__*/React.createElement("span", null, "\u2715 \u0412\u0435\u0440\u043D\u043E: ", feedback.ans))), /*#__PURE__*/React.createElement(Numpad, {
      onKey: onKey
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        justifyContent: "center",
        gap: 12,
        paddingBottom: 6
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      onClick: total ? end : onQuit
    }, "\u0417\u0430\u0432\u0435\u0440\u0448\u0438\u0442\u044C"))));
  }
  window.MK = window.MK || {};
  window.MK.Game = Game;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mentis/Game.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mentis/Home.jsx
try { (() => {
/* mentis UI kit — Home: hero, «Сеанс дня» CTA, the training config card,
   and the module catalog (Lucide icons). */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const {
    Button,
    Card,
    Chip,
    Segmented,
    Tile
  } = DS;
  const Icon = p => window.MK.Icon(p);
  const OPS_LOCAL = {
    add: "+",
    sub: "−",
    mul: "×",
    div: "÷"
  };
  const NAMES_LOCAL = {
    add: "Сложение",
    sub: "Вычитание",
    mul: "Умножение",
    div: "Деление"
  };
  function SessionCTA({
    onStart
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 16,
        width: "100%",
        maxWidth: 560,
        margin: "0 auto",
        padding: "16px 18px",
        background: "var(--accent-faint)",
        border: "1px solid var(--accent)",
        borderRadius: "var(--radius)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 42,
        height: 42,
        borderRadius: 11,
        flex: "none",
        display: "grid",
        placeItems: "center",
        background: "var(--accent)",
        color: "#fff"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar-check",
      size: 20
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        textAlign: "left"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 600,
        fontSize: "1.05rem",
        letterSpacing: "-.01em"
      }
    }, "\u0421\u0435\u0430\u043D\u0441 \u0434\u043D\u044F"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--muted)",
        fontSize: ".9rem",
        marginTop: 2
      }
    }, "5 \u043C\u0438\u043D\u0443\u0442 \u0430\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u043E\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438 \xB7 ", /*#__PURE__*/React.createElement("b", {
      className: "tnum",
      style: {
        color: "var(--text)",
        fontWeight: 600
      }
    }, "\u0441\u0435\u0440\u0438\u044F 4 \u0434\u043D\u044F"))), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      onClick: onStart
    }, "\u041D\u0430\u0447\u0430\u0442\u044C"));
  }
  function ConfigRow({
    label,
    children
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 10,
        alignItems: "center"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: 108,
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        fontWeight: 500,
        color: "var(--faint)",
        letterSpacing: ".12em",
        textTransform: "uppercase"
      }
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 220,
        display: "flex",
        gap: 10,
        flexWrap: "wrap"
      }
    }, children));
  }
  function DurRow({
    value,
    onChange
  }) {
    const opts = [["30", "30с"], ["120", "2мин"], ["60", "60с"], ["300", "5мин"], ["0", "∞"]];
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexWrap: "wrap",
        gap: 8
      }
    }, opts.map(([v, l]) => {
      const on = String(value) === v;
      return /*#__PURE__*/React.createElement("button", {
        key: v,
        type: "button",
        onClick: () => onChange(Number(v)),
        style: {
          padding: "10px 0",
          width: 64,
          textAlign: "center",
          borderRadius: 11,
          background: on ? "var(--accent-faint)" : "var(--s2)",
          fontFamily: "var(--font-mono)",
          border: `1px solid ${on ? "var(--accent)" : "var(--line)"}`,
          fontWeight: 500,
          fontSize: 14,
          color: on ? "var(--accent)" : "var(--muted)",
          cursor: "pointer",
          transition: "all var(--dur)"
        }
      }, l);
    }));
  }
  const MODULES = [{
    group: "Техники счёта",
    items: [{
      id: "technique",
      icon: "x",
      title: "Приёмы счёта",
      sub: "×11, квадрат на 5, округление, крест-накрест",
      best: "рек. 24"
    }, {
      id: "percents",
      icon: "percent",
      title: "Проценты и прикидка",
      sub: "Быстрая оценка долей и процентов"
    }]
  }, {
    group: "Память и внимание",
    items: [{
      id: "numspan",
      icon: "brain",
      title: "Числовой ряд",
      sub: "Цифры вперёд и наоборот — рабочая память",
      best: "рек. 8 цифр"
    }, {
      id: "nback",
      icon: "layers",
      title: "N-back",
      sub: "Удержание потока в рабочей памяти"
    }, {
      id: "schulte",
      icon: "grid-3x3",
      title: "Таблица Шульте",
      sub: "Скорость взгляда и периферия",
      best: "рек. 18.4с"
    }, {
      id: "anzan",
      icon: "zap",
      title: "Флеш-анзан",
      sub: "Мгновенное сложение вспышек"
    }]
  }];
  function Home({
    cfg,
    setCfg,
    onStart,
    onOpenModule
  }) {
    const set = patch => setCfg(c => ({
      ...c,
      ...patch
    }));
    const toggleOp = k => {
      const on = Object.values(cfg.ops).filter(Boolean).length;
      if (cfg.ops[k] && on <= 1) return;
      set({
        ops: {
          ...cfg.ops,
          [k]: !cfg.ops[k]
        }
      });
    };
    return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        paddingTop: 8
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        fontFamily: "var(--font-sans)",
        fontSize: "clamp(32px,6vw,50px)",
        fontWeight: 800,
        letterSpacing: "-.025em",
        lineHeight: 1.04,
        margin: 0
      }
    }, "\u0422\u0440\u0435\u043D\u0438\u0440\u0443\u0439 \u0443\u0441\u0442\u043D\u044B\u0439 \u0441\u0447\u0451\u0442"), /*#__PURE__*/React.createElement("p", {
      style: {
        color: "var(--muted)",
        marginTop: 12,
        fontSize: 16,
        lineHeight: 1.5,
        maxWidth: 560,
        marginLeft: "auto",
        marginRight: "auto"
      }
    }, "\u0410\u0434\u0430\u043F\u0442\u0438\u0432\u043D\u0430\u044F \u0441\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C \u0434\u0435\u0440\u0436\u0438\u0442 \u0442\u0435\u0431\u044F \u0432 \u0437\u043E\u043D\u0435 ~85 % \u0443\u0441\u043F\u0435\u0445\u0430 \u2014 \u0442\u0430\u043C, \u0433\u0434\u0435 \u043C\u043E\u0437\u0433 \u0443\u0447\u0438\u0442\u0441\u044F \u0431\u044B\u0441\u0442\u0440\u0435\u0435 \u0432\u0441\u0435\u0433\u043E. \u041F\u0440\u043E\u0433\u0440\u0435\u0441\u0441 \u0445\u0440\u0430\u043D\u0438\u0442\u0441\u044F \u043B\u043E\u043A\u0430\u043B\u044C\u043D\u043E.")), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 26
      }
    }, /*#__PURE__*/React.createElement(SessionCTA, {
      onStart: onStart
    })), /*#__PURE__*/React.createElement(Card, {
      style: {
        marginTop: 24,
        display: "grid",
        gap: 18
      }
    }, /*#__PURE__*/React.createElement(ConfigRow, {
      label: "\u0420\u0435\u0436\u0438\u043C"
    }, /*#__PURE__*/React.createElement(Segmented, {
      value: cfg.mode,
      onChange: v => set({
        mode: v
      }),
      options: [{
        value: "adaptive",
        label: "Адаптив · поток"
      }, {
        value: "sprint",
        label: "Спринт · Zetamac"
      }]
    })), /*#__PURE__*/React.createElement(ConfigRow, {
      label: "\u041E\u043F\u0435\u0440\u0430\u0446\u0438\u0438"
    }, Object.keys(OPS_LOCAL).map(k => /*#__PURE__*/React.createElement(Chip, {
      key: k,
      op: OPS_LOCAL[k],
      on: cfg.ops[k],
      onClick: () => toggleOp(k)
    }, NAMES_LOCAL[k]))), cfg.mode === "sprint" && /*#__PURE__*/React.createElement(ConfigRow, {
      label: "\u0421\u043B\u043E\u0436\u043D\u043E\u0441\u0442\u044C"
    }, /*#__PURE__*/React.createElement(Segmented, {
      size: "sm",
      value: cfg.preset,
      onChange: v => set({
        preset: v
      }),
      options: [{
        value: "easy",
        label: "Лёгкий"
      }, {
        value: "zetamac",
        label: "Базовый"
      }, {
        value: "hard",
        label: "Сложный"
      }]
    })), /*#__PURE__*/React.createElement(ConfigRow, {
      label: "\u0412\u0440\u0435\u043C\u044F"
    }, /*#__PURE__*/React.createElement(DurRow, {
      value: cfg.duration,
      onChange: v => set({
        duration: v
      })
    })), /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      full: true,
      onClick: onStart,
      style: {
        marginTop: 8
      }
    }, "\u041D\u0430\u0447\u0430\u0442\u044C \u0442\u0440\u0435\u043D\u0438\u0440\u043E\u0432\u043A\u0443 \u23CE"), /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        fontSize: 14,
        color: "var(--muted)"
      }
    }, "\u041B\u0443\u0447\u0448\u0438\u0439 \u0440\u0435\u0437\u0443\u043B\u044C\u0442\u0430\u0442: ", /*#__PURE__*/React.createElement("b", {
      className: "tnum",
      style: {
        color: "var(--accent)",
        fontWeight: 600
      }
    }, "47"), " \u0432\u0435\u0440\u043D\u044B\u0445")), MODULES.map(g => /*#__PURE__*/React.createElement("div", {
      key: g.group
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: ".14em",
        textTransform: "uppercase",
        color: "var(--faint)",
        margin: "30px 0 14px"
      }
    }, g.group), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(212px, 1fr))",
        gap: 14
      }
    }, g.items.map(m => /*#__PURE__*/React.createElement(Tile, {
      key: m.title,
      icon: /*#__PURE__*/React.createElement(Icon, {
        name: m.icon,
        size: 21
      }),
      title: m.title,
      subtitle: m.sub,
      best: m.best,
      onClick: () => onOpenModule && onOpenModule(m.id)
    }))))));
  }
  window.MK = window.MK || {};
  window.MK.Home = Home;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mentis/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mentis/Modules.jsx
try { (() => {
/* mentis UI kit — module screens (shell + dispatcher + shared answer pad),
   plus the «Приёмы счёта» technique drill and «Проценты» drill.
   Other modules register into window.MK.MODS from ModulesB.jsx. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const {
    Button,
    Card,
    Segmented,
    Stat,
    Numpad
  } = DS;
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  /* ---------- shared shell ---------- */
  function ModuleShell({
    title,
    onHome,
    children
  }) {
    return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        marginBottom: 8
      }
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      onClick: onHome,
      style: {
        display: "inline-flex",
        alignItems: "center",
        gap: 7,
        padding: "9px 15px",
        borderRadius: 11,
        background: "var(--s2)",
        border: "1px solid var(--line)",
        color: "var(--text)",
        fontFamily: "var(--font-sans)",
        fontWeight: 500,
        fontSize: 14,
        cursor: "pointer"
      }
    }, "\u2190 \u041C\u0435\u043D\u044E"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 600,
        fontSize: 17,
        letterSpacing: "-.01em"
      }
    }, title)), /*#__PURE__*/React.createElement("div", {
      style: {
        paddingTop: 4
      }
    }, children));
  }

  /* ---------- shared exercise scaffold ---------- */
  function ExWrap({
    children
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: "58vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 22,
        textAlign: "center",
        padding: "18px 0"
      }
    }, children);
  }
  function Lead({
    children
  }) {
    return /*#__PURE__*/React.createElement("p", {
      style: {
        maxWidth: 600,
        margin: "0 auto",
        color: "var(--muted)",
        lineHeight: 1.6,
        fontSize: 15.5
      }
    }, children);
  }
  function Pills({
    items
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        flexWrap: "wrap",
        justifyContent: "center"
      }
    }, items.map((it, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      className: "tnum",
      style: {
        background: "var(--s2)",
        border: "1px solid var(--line)",
        borderRadius: 999,
        padding: "8px 16px",
        fontSize: 13,
        fontWeight: 500,
        color: "var(--muted)",
        fontFamily: "var(--font-mono)"
      }
    }, it)));
  }
  function Dots({
    total,
    idx,
    results
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 6,
        justifyContent: "center"
      }
    }, Array.from({
      length: total
    }).map((_, i) => {
      let bg = "var(--line)";
      if (results[i] === true) bg = "var(--good)";else if (results[i] === false) bg = "var(--bad)";else if (i === idx) bg = "var(--accent)";
      return /*#__PURE__*/React.createElement("span", {
        key: i,
        style: {
          width: 26,
          height: 5,
          borderRadius: 3,
          background: bg,
          transition: "background var(--dur)"
        }
      });
    }));
  }

  /* Answer field + on-screen numpad, shared by drills. */
  function AnswerPad({
    value,
    onChange,
    onSubmit,
    msg,
    accent
  }) {
    const inpRef = React.useRef(null);
    React.useEffect(() => {
      if (inpRef.current) inpRef.current.focus();
    }, []);
    const onKey = k => {
      if (k === "back") onChange(value.slice(0, -1));else if (k === "enter") onSubmit();else onChange((value + k).replace(/[^\d]/g, ""));
    };
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("input", {
      ref: inpRef,
      value: value,
      onChange: e => onChange(e.target.value.replace(/[^\d]/g, "")),
      onKeyDown: e => {
        if (e.key === "Enter") {
          e.preventDefault();
          onSubmit();
        }
      },
      inputMode: "numeric",
      placeholder: "?",
      "aria-label": "\u041E\u0442\u0432\u0435\u0442",
      style: {
        width: "min(360px, 86vw)",
        textAlign: "center",
        background: "transparent",
        color: "var(--text)",
        border: "none",
        borderBottom: `2px solid ${msg ? msg.ok ? "var(--good)" : "var(--bad)" : "var(--line-strong)"}`,
        padding: "8px 0 12px",
        fontSize: "clamp(30px,8vw,52px)",
        fontWeight: 600,
        outline: "none",
        caretColor: "var(--accent)",
        fontFamily: "var(--font-mono)",
        letterSpacing: "-.02em",
        fontVariantNumeric: "tabular-nums"
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: 26,
        fontSize: 15,
        fontWeight: 500,
        color: msg ? msg.ok ? "var(--good)" : "var(--bad)" : "transparent"
      }
    }, msg ? msg.ok ? "✓ Верно" : msg.text : "·"), /*#__PURE__*/React.createElement(Numpad, {
      onKey: onKey
    }));
  }

  /* ====================== ПРИЁМЫ СЧЁТА ====================== */
  const TECHS = [{
    key: "x11",
    name: "×11 (двузначные)",
    tag: "Крайние по краям, сумма — в середину",
    rule: ["Чтобы умножить двузначное ab на 11: крайние цифры остаются по краям, а между ними ставится их сумма (с переносом, если сумма ≥ 10).", "36 × 11 — 3 и 6 по краям, 3+6=9 в середину → 396", "57 × 11 — 5+7=12, пишем 2, переносим 1 → 627"],
    gen: () => {
      const ab = rand(13, 98);
      const a = Math.floor(ab / 10),
        b = ab % 10;
      return {
        q: ab + " × 11",
        a: ab * 11,
        hint: "по краям " + a + " и " + b + ", в середину " + a + "+" + b + "=" + (a + b) + (a + b >= 10 ? " (перенос 1)" : "")
      };
    }
  }, {
    key: "sq5",
    name: "Квадрат на 5",
    tag: "n·(n+1), приписать 25",
    rule: ["Квадрат числа, оканчивающегося на 5: возьми старшую часть n, посчитай n·(n+1) и припиши справа 25.", "35² — n=3, 3·4=12, приписываем 25 → 1225", "85² — n=8, 8·9=72 → 7225"],
    gen: () => {
      const a = rand(2, 12);
      const n = 10 * a + 5;
      return {
        q: n + "²",
        a: n * n,
        hint: "n=" + a + ", " + a + "·" + (a + 1) + "=" + a * (a + 1) + ", приписать 25"
      };
    }
  }, {
    key: "round",
    name: "Округление",
    tag: "+99 = +100 −1 и т.п.",
    rule: ["Прибавляя или вычитая число, близкое к круглому, округли его, а потом поправь на разницу.", "476 + 99 — +100 −1 → 575", "512 − 98 — −100 +2 → 414"],
    gen: () => {
      const deltas = [99, 98, 199];
      const d = deltas[rand(0, 2)];
      const round = d === 199 ? 200 : 100;
      const corr = round - d;
      const x = rand(220, 880);
      const sub = rand(0, 1) === 1;
      if (sub) return {
        q: x + " − " + d,
        a: x - d,
        hint: "−" + round + " +" + corr + " = " + (x - d)
      };
      return {
        q: x + " + " + d,
        a: x + d,
        hint: "+" + round + " −" + corr + " = " + (x + d)
      };
    }
  }, {
    key: "l2r",
    name: "Слева направо",
    tag: "Сначала старшие разряды",
    rule: ["Складывай со старших разрядов: сначала десятки, потом единицы — и уточняй сумму по ходу.", "58 + 67 — 50+60=110, 8+7=15 → 125", "47 + 36 — 40+30=70, 7+6=13 → 83"],
    gen: () => {
      const x = rand(24, 89),
        y = rand(24, 89);
      const a1 = Math.floor(x / 10) * 10,
        b1 = Math.floor(y / 10) * 10;
      return {
        q: x + " + " + y,
        a: x + y,
        hint: "десятки " + a1 + "+" + b1 + "=" + (a1 + b1) + ", единицы +" + (x % 10 + y % 10)
      };
    }
  }];
  function TechniqueModule() {
    const TOTAL = 6;
    const [phase, setPhase] = React.useState("menu");
    const [ti, setTi] = React.useState(0);
    const [idx, setIdx] = React.useState(0);
    const [results, setResults] = React.useState([]);
    const [prob, setProb] = React.useState(null);
    const [val, setVal] = React.useState("");
    const [msg, setMsg] = React.useState(null);
    const tech = TECHS[ti];
    const startDrill = i => {
      setTi(i);
      setIdx(0);
      setResults([]);
      setProb(TECHS[i].gen());
      setVal("");
      setMsg(null);
      setPhase("drill");
    };
    const advance = ok => {
      const r = results.slice();
      r[idx] = ok;
      setResults(r);
      if (idx + 1 >= TOTAL) {
        setPhase("done");
        return;
      }
      setIdx(idx + 1);
      setProb(tech.gen());
      setVal("");
      setMsg(null);
    };
    const submit = () => {
      if (val === "" || msg && !msg.ok) return;
      if (Number(val) === prob.a) {
        setMsg({
          ok: true
        });
        setTimeout(() => advance(true), 600);
      } else setMsg({
        ok: false,
        text: "✕ " + prob.a + " · " + prob.hint
      });
    };
    const score = results.filter(Boolean).length;
    if (phase === "menu") {
      return /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 520,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 10,
          paddingTop: 6
        }
      }, /*#__PURE__*/React.createElement(Lead, null, "\u0412\u044B\u0431\u0435\u0440\u0438 \u043F\u0440\u0438\u0451\u043C: \u0441\u043D\u0430\u0447\u0430\u043B\u0430 \u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0435 \u043F\u0440\u0430\u0432\u0438\u043B\u043E \u0441 \u043F\u0440\u0438\u043C\u0435\u0440\u0430\u043C\u0438, \u0437\u0430\u0442\u0435\u043C \u0434\u0440\u0438\u043B\u043B \u0438\u0437 ", TOTAL, " \u0437\u0430\u0434\u0430\u0447 \u0438\u043C\u0435\u043D\u043D\u043E \u043D\u0430 \u043D\u0435\u0433\u043E."), TECHS.map((t, i) => /*#__PURE__*/React.createElement("button", {
        key: t.key,
        type: "button",
        onClick: () => {
          setTi(i);
          setPhase("rule");
        },
        style: {
          textAlign: "left",
          background: "var(--s1)",
          border: "1px solid var(--line)",
          borderRadius: "var(--radius-sm)",
          padding: "15px 17px",
          cursor: "pointer",
          color: "var(--text)",
          boxShadow: "var(--shadow-elevated)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: 12
        }
      }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
        style: {
          fontWeight: 600,
          fontSize: 15.5
        }
      }, t.name), /*#__PURE__*/React.createElement("span", {
        style: {
          display: "block",
          color: "var(--muted)",
          fontSize: 13.5,
          marginTop: 2
        }
      }, t.tag)), /*#__PURE__*/React.createElement("span", {
        style: {
          color: "var(--accent)",
          fontWeight: 600
        }
      }, "\u2192"))));
    }
    if (phase === "rule") {
      return /*#__PURE__*/React.createElement("div", {
        style: {
          maxWidth: 480,
          margin: "0 auto",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          paddingTop: 10
        }
      }, /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
        className: "mentis-eyebrow",
        style: {
          marginBottom: 8
        }
      }, tech.tag), /*#__PURE__*/React.createElement("div", {
        style: {
          fontWeight: 600,
          fontSize: 18,
          marginBottom: 12
        }
      }, tech.name), tech.rule.map((r, i) => /*#__PURE__*/React.createElement("p", {
        key: i,
        style: {
          color: i === 0 ? "var(--text)" : "var(--accent)",
          fontSize: 14.5,
          lineHeight: 1.55,
          margin: "0 0 8px",
          fontFamily: i === 0 ? "var(--font-sans)" : "var(--font-mono)",
          fontWeight: i === 0 ? 400 : 500
        }
      }, r))), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 10
        }
      }, /*#__PURE__*/React.createElement(Button, {
        variant: "ghost",
        onClick: () => setPhase("menu"),
        style: {
          flex: "none"
        }
      }, "\u2190 \u0422\u0435\u0445\u043D\u0438\u043A\u0438"), /*#__PURE__*/React.createElement(Button, {
        full: true,
        onClick: () => startDrill(ti)
      }, "\u041D\u0430\u0447\u0430\u0442\u044C \u0434\u0440\u0438\u043B\u043B")));
    }
    if (phase === "done") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 26
        }
      }, /*#__PURE__*/React.createElement(Stat, {
        size: "lg",
        value: score + "/" + TOTAL,
        label: "\u0432\u0435\u0440\u043D\u043E",
        tone: score >= TOTAL - 1 ? "good" : "default"
      }), /*#__PURE__*/React.createElement(Stat, {
        size: "lg",
        value: tech.name,
        label: "\u043F\u0440\u0438\u0451\u043C"
      })), /*#__PURE__*/React.createElement(Lead, null, "\u0417\u0430\u043A\u0440\u0435\u043F\u043B\u044F\u0439 \u043F\u0440\u0438\u0451\u043C \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u043C\u0438 \u043F\u043E\u0434\u0445\u043E\u0434\u0430\u043C\u0438 \u2014 \u0447\u0435\u0440\u0435\u0437 2\u20133 \u0434\u0440\u0438\u043B\u043B\u0430 \u043E\u043D \u043F\u0435\u0440\u0435\u0445\u043E\u0434\u0438\u0442 \u0432 \u0430\u0432\u0442\u043E\u043C\u0430\u0442\u0438\u0437\u043C."), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 10
        }
      }, /*#__PURE__*/React.createElement(Button, {
        variant: "ghost",
        onClick: () => setPhase("menu")
      }, "\u041A \u043F\u0440\u0438\u0451\u043C\u0430\u043C"), /*#__PURE__*/React.createElement(Button, {
        onClick: () => startDrill(ti)
      }, "\u0415\u0449\u0451 \u0440\u0430\u0437")));
    }
    // drill
    return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Dots, {
      total: TOTAL,
      idx: idx,
      results: results
    }), /*#__PURE__*/React.createElement(Pills, {
      items: [tech.name]
    }), /*#__PURE__*/React.createElement("div", {
      className: "tnum",
      style: {
        fontSize: "clamp(44px,11vw,88px)",
        fontWeight: 600,
        letterSpacing: "-.03em",
        lineHeight: 1,
        fontFamily: "var(--font-mono)"
      }
    }, prob.q), /*#__PURE__*/React.createElement(AnswerPad, {
      value: val,
      onChange: setVal,
      onSubmit: () => msg && !msg.ok ? advance(false) : submit(),
      msg: msg
    }), msg && !msg.ok && /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      onClick: () => advance(false)
    }, "\u0414\u0430\u043B\u044C\u0448\u0435 \u2192"));
  }

  /* ====================== ПРОЦЕНТЫ ====================== */
  function PercentsModule() {
    const TOTAL = 10;
    const PS = [5, 10, 15, 20, 25, 30, 40, 50, 75];
    const gen = () => {
      const p = PS[rand(0, PS.length - 1)];
      const N = rand(1, 20) * 20;
      return {
        p,
        N,
        a: N * p / 100
      };
    };
    const [idx, setIdx] = React.useState(0);
    const [results, setResults] = React.useState([]);
    const [prob, setProb] = React.useState(gen);
    const [val, setVal] = React.useState("");
    const [msg, setMsg] = React.useState(null);
    const [done, setDone] = React.useState(false);
    const score = results.filter(Boolean).length;
    const advance = ok => {
      const r = results.slice();
      r[idx] = ok;
      setResults(r);
      if (idx + 1 >= TOTAL) {
        setDone(true);
        return;
      }
      setIdx(idx + 1);
      setProb(gen());
      setVal("");
      setMsg(null);
    };
    const submit = () => {
      if (val === "" || msg && !msg.ok) return;
      if (Number(val) === prob.a) {
        setMsg({
          ok: true
        });
        setTimeout(() => advance(true), 600);
      } else setMsg({
        ok: false,
        text: "✕ " + prob.a
      });
    };
    const restart = () => {
      setIdx(0);
      setResults([]);
      setProb(gen());
      setVal("");
      setMsg(null);
      setDone(false);
    };
    if (done) {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Stat, {
        size: "lg",
        value: score + "/" + TOTAL,
        label: "\u0432\u0435\u0440\u043D\u043E",
        tone: score >= 8 ? "good" : "default"
      }), /*#__PURE__*/React.createElement(Lead, null, "\u041F\u0440\u0438\u0451\u043C \u043F\u0440\u0438\u043A\u0438\u0434\u043A\u0438: \u0431\u0435\u0440\u0438 10 % (\u0441\u0434\u0432\u0438\u0433 \u0437\u0430\u043F\u044F\u0442\u043E\u0439), \u0437\u0430\u0442\u0435\u043C \u043C\u0430\u0441\u0448\u0442\u0430\u0431\u0438\u0440\u0443\u0439 \u2014 30 % \u044D\u0442\u043E \u0442\u0440\u0438 \u0440\u0430\u0437\u0430 \u043F\u043E 10 %, 15 % \u044D\u0442\u043E 10 % \u043F\u043B\u044E\u0441 \u043F\u043E\u043B\u043E\u0432\u0438\u043D\u0430 \u043E\u0442 \u043D\u0438\u0445."), /*#__PURE__*/React.createElement(Button, {
        onClick: restart
      }, "\u0415\u0449\u0451 \u0440\u0430\u0437"));
    }
    return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Dots, {
      total: TOTAL,
      idx: idx,
      results: results
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: "clamp(28px,7vw,52px)",
        fontWeight: 600,
        letterSpacing: "-.02em",
        lineHeight: 1.1,
        fontFamily: "var(--font-sans)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "tnum",
      style: {
        color: "var(--accent)"
      }
    }, prob.p, "%"), " \u043E\u0442 ", /*#__PURE__*/React.createElement("span", {
      className: "tnum"
    }, prob.N)), /*#__PURE__*/React.createElement(AnswerPad, {
      value: val,
      onChange: setVal,
      onSubmit: () => msg && !msg.ok ? advance(false) : submit(),
      msg: msg
    }), msg && !msg.ok && /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      onClick: () => advance(false)
    }, "\u0414\u0430\u043B\u044C\u0448\u0435 \u2192"));
  }

  /* ---------- register + dispatcher ---------- */
  window.MK = window.MK || {};
  window.MK.MODS = window.MK.MODS || {};
  Object.assign(window.MK.MODS, {
    technique: {
      title: "Приёмы счёта",
      Component: TechniqueModule
    },
    percents: {
      title: "Проценты и прикидка",
      Component: PercentsModule
    }
  });
  window.MK._modShared = {
    ModuleShell,
    ExWrap,
    Lead,
    Pills,
    Dots,
    AnswerPad,
    rand
  };
  function Module({
    id,
    onHome
  }) {
    const def = (window.MK.MODS || {})[id];
    const title = def ? def.title : "Модуль";
    return /*#__PURE__*/React.createElement(window.MK._modShared.ModuleShell, {
      title: title,
      onHome: onHome
    }, def ? /*#__PURE__*/React.createElement(def.Component, null) : /*#__PURE__*/React.createElement(Lead, null, "\u041C\u043E\u0434\u0443\u043B\u044C \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D."));
  }
  window.MK.Module = Module;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mentis/Modules.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mentis/ModulesB.jsx
try { (() => {
/* mentis UI kit — module screens B: «Числовой ряд», «Таблица Шульте»,
   «Флеш-анзан», «N-back». Register into window.MK.MODS. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const {
    Button,
    Segmented,
    Stat,
    Numpad
  } = DS;
  const S = window.MK._modShared;
  const {
    ExWrap,
    Lead,
    Pills,
    AnswerPad,
    rand
  } = S;
  function useTimers() {
    const ref = React.useRef([]);
    React.useEffect(() => () => ref.current.forEach(clearTimeout), []);
    const after = (fn, ms) => {
      const t = setTimeout(fn, ms);
      ref.current.push(t);
      return t;
    };
    const clearAll = () => {
      ref.current.forEach(clearTimeout);
      ref.current = [];
    };
    return {
      after,
      clearAll
    };
  }

  /* ====================== ЧИСЛОВОЙ РЯД ====================== */
  function NumberSpanModule() {
    const {
      after,
      clearAll
    } = useTimers();
    const [phase, setPhase] = React.useState("intro"); // intro | show | input | done
    const [dir, setDir] = React.useState("fwd");
    const [len, setLen] = React.useState(3);
    const [seq, setSeq] = React.useState([]);
    const [shown, setShown] = React.useState("");
    const [val, setVal] = React.useState("");
    const [msg, setMsg] = React.useState(null);
    const span = React.useRef(0);
    const fails = React.useRef(0);
    const trials = React.useRef(0);
    const runShow = n => {
      clearAll();
      const s = Array.from({
        length: n
      }, () => rand(0, 9));
      setSeq(s);
      setVal("");
      setMsg(null);
      setShown("");
      setPhase("show");
      let i = 0;
      const step = () => {
        if (i >= s.length) {
          after(() => setPhase("input"), 200);
          return;
        }
        setShown(String(s[i]));
        i++;
        after(() => {
          setShown("");
          after(step, 170);
        }, 760);
      };
      after(step, 350);
    };
    const begin = () => {
      setLen(3);
      span.current = 0;
      fails.current = 0;
      trials.current = 0;
      runShow(3);
    };
    const submit = () => {
      if (val === "") return;
      const want = dir === "fwd" ? seq.join("") : [...seq].reverse().join("");
      trials.current++;
      if (val === want) {
        span.current = Math.max(span.current, len);
        fails.current = 0;
        setMsg({
          ok: true
        });
        after(() => {
          const nl = len + 1;
          setLen(nl);
          if (trials.current >= 14) setPhase("done");else runShow(nl);
        }, 700);
      } else {
        fails.current++;
        setMsg({
          ok: false,
          text: "✕ было " + want
        });
        after(() => {
          if (fails.current >= 2) {
            setPhase("done");
            return;
          }
          const nl = Math.max(3, len - 1);
          setLen(nl);
          runShow(nl);
        }, 1300);
      }
    };
    if (phase === "intro") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Lead, null, "\u0417\u0430\u043F\u043E\u043C\u043D\u0438 \u0440\u044F\u0434 \u0446\u0438\u0444\u0440, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u0432\u0441\u043F\u044B\u0445\u043D\u0451\u0442 \u043F\u043E \u043E\u0434\u043D\u043E\u0439, \u0438 \u0432\u0432\u0435\u0434\u0438 \u0435\u0433\u043E. ", /*#__PURE__*/React.createElement("b", {
        style: {
          color: "var(--text)"
        }
      }, "\u0412\u043F\u0435\u0440\u0451\u0434"), " \u2014 \u0432 \u0442\u043E\u043C \u0436\u0435 \u043F\u043E\u0440\u044F\u0434\u043A\u0435, ", /*#__PURE__*/React.createElement("b", {
        style: {
          color: "var(--text)"
        }
      }, "\u043D\u0430\u043E\u0431\u043E\u0440\u043E\u0442"), " \u2014 \u0437\u0430\u0434\u043E\u043C \u043D\u0430\u043F\u0435\u0440\u0451\u0434. \u0420\u044F\u0434 \u0440\u0430\u0441\u0442\u0451\u0442, \u043F\u043E\u043A\u0430 \u043D\u0435 \u043E\u0448\u0438\u0431\u0451\u0448\u044C\u0441\u044F \u0434\u0432\u0430\u0436\u0434\u044B. \u0422\u0440\u0435\u043D\u0438\u0440\u0443\u0435\u0442 \u0440\u0430\u0431\u043E\u0447\u0443\u044E \u043F\u0430\u043C\u044F\u0442\u044C."), /*#__PURE__*/React.createElement(Segmented, {
        value: dir,
        onChange: setDir,
        options: [{
          value: "fwd",
          label: "Вперёд →"
        }, {
          value: "back",
          label: "← Наоборот"
        }]
      }), /*#__PURE__*/React.createElement(Button, {
        onClick: begin
      }, "\u0421\u0442\u0430\u0440\u0442"));
    }
    if (phase === "done") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 26
        }
      }, /*#__PURE__*/React.createElement(Stat, {
        size: "lg",
        value: span.current,
        label: "\u0440\u0430\u0437\u043C\u0430\u0445",
        tone: "accent"
      }), /*#__PURE__*/React.createElement(Stat, {
        size: "lg",
        value: dir === "fwd" ? "вперёд" : "наоборот",
        label: "\u0440\u0435\u0436\u0438\u043C"
      })), /*#__PURE__*/React.createElement(Lead, null, "\u0421\u0440\u0435\u0434\u043D\u0438\u0439 \u0432\u0437\u0440\u043E\u0441\u043B\u044B\u0439 \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0435\u0442 \u043E\u043A\u043E\u043B\u043E 7 \u0446\u0438\u0444\u0440 \u0432\u043F\u0435\u0440\u0451\u0434 \u0438 5 \u043D\u0430\u043E\u0431\u043E\u0440\u043E\u0442. \u0422\u0440\u0435\u043D\u0438\u0440\u0443\u0439\u0441\u044F \u043A\u043E\u0440\u043E\u0442\u043A\u0438\u043C\u0438 \u043F\u043E\u0434\u0445\u043E\u0434\u0430\u043C\u0438."), /*#__PURE__*/React.createElement(Button, {
        onClick: begin
      }, "\u0415\u0449\u0451 \u0440\u0430\u0437"));
    }
    if (phase === "show") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Pills, {
        items: ["размах " + len, dir === "fwd" ? "вперёд" : "наоборот"]
      }), /*#__PURE__*/React.createElement("div", {
        className: "tnum",
        style: {
          fontSize: "clamp(64px,18vw,140px)",
          fontWeight: 600,
          lineHeight: 1,
          minHeight: "1.1em",
          letterSpacing: "0",
          fontFamily: "var(--font-mono)"
        }
      }, shown), /*#__PURE__*/React.createElement("div", {
        style: {
          color: "var(--faint)",
          fontSize: 14
        }
      }, "\u0441\u043C\u043E\u0442\u0440\u0438\u2026"));
    }
    return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Pills, {
      items: ["размах " + len, dir === "fwd" ? "вперёд" : "наоборот"]
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--muted)",
        fontSize: 15
      }
    }, "\u0412\u0432\u0435\u0434\u0438 ", dir === "fwd" ? "в том же порядке" : "задом наперёд", ":"), /*#__PURE__*/React.createElement(AnswerPad, {
      value: val,
      onChange: setVal,
      onSubmit: submit,
      msg: msg
    }));
  }

  /* ====================== ТАБЛИЦА ШУЛЬТЕ ====================== */
  function shuffle(n) {
    const a = Array.from({
      length: n
    }, (_, i) => i + 1);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function SchulteModule() {
    const SIZE = 5,
      N = SIZE * SIZE;
    const [phase, setPhase] = React.useState("intro"); // intro | play | done
    const [cells, setCells] = React.useState([]);
    const [next, setNext] = React.useState(1);
    const [bad, setBad] = React.useState(null);
    const [elapsed, setElapsed] = React.useState(0);
    const startTs = React.useRef(0);
    const raf = React.useRef(null);
    const tick = () => {
      setElapsed((performance.now() - startTs.current) / 1000);
      raf.current = requestAnimationFrame(tick);
    };
    const begin = () => {
      setCells(shuffle(N));
      setNext(1);
      setBad(null);
      setElapsed(0);
      setPhase("play");
      startTs.current = performance.now();
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(tick);
    };
    React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
    const tap = v => {
      if (phase !== "play") return;
      if (v === next) {
        if (next >= N) {
          cancelAnimationFrame(raf.current);
          setElapsed((performance.now() - startTs.current) / 1000);
          setPhase("done");
        } else setNext(next + 1);
      } else {
        setBad(v);
        setTimeout(() => setBad(null), 220);
      }
    };
    if (phase === "intro") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Lead, null, "\u041D\u0430\u0445\u043E\u0434\u0438 \u0447\u0438\u0441\u043B\u0430 \u043F\u043E \u043F\u043E\u0440\u044F\u0434\u043A\u0443 \u2014 \u043E\u0442 1 \u0434\u043E ", N, " \u2014 \u043A\u0430\u043A \u043C\u043E\u0436\u043D\u043E \u0431\u044B\u0441\u0442\u0440\u0435\u0435, \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u044F \u0432\u0437\u0433\u043B\u044F\u0434 \u0432 \u0446\u0435\u043D\u0442\u0440\u0435 \u0442\u0430\u0431\u043B\u0438\u0446\u044B. \u0422\u0440\u0435\u043D\u0438\u0440\u0443\u0435\u0442 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u0437\u0433\u043B\u044F\u0434\u0430 \u0438 \u043F\u0435\u0440\u0438\u0444\u0435\u0440\u0438\u0439\u043D\u043E\u0435 \u0432\u043D\u0438\u043C\u0430\u043D\u0438\u0435."), /*#__PURE__*/React.createElement(Button, {
        onClick: begin
      }, "\u0421\u0442\u0430\u0440\u0442"));
    }
    if (phase === "done") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Stat, {
        size: "lg",
        value: elapsed.toFixed(1) + "с",
        label: "\u0432\u0440\u0435\u043C\u044F",
        tone: "accent"
      }), /*#__PURE__*/React.createElement(Lead, null, "\u0425\u043E\u0440\u043E\u0448\u0438\u0439 \u043E\u0440\u0438\u0435\u043D\u0442\u0438\u0440 \u0434\u043B\u044F 5\xD75 \u2014 \u043E\u043A\u043E\u043B\u043E 25\u201330 \u0441\u0435\u043A\u0443\u043D\u0434. \u0414\u0435\u0440\u0436\u0438 \u0432\u0437\u0433\u043B\u044F\u0434 \u0432 \u0446\u0435\u043D\u0442\u0440\u0435: \u0438\u0449\u044C \u043F\u0435\u0440\u0438\u0444\u0435\u0440\u0438\u0435\u0439, \u0430 \u043D\u0435 \u0431\u0435\u0433\u0430\u0439 \u0433\u043B\u0430\u0437\u0430\u043C\u0438."), /*#__PURE__*/React.createElement(Button, {
        onClick: begin
      }, "\u0415\u0449\u0451 \u0440\u0430\u0437"));
    }
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        paddingTop: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 24,
        alignItems: "baseline"
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      value: elapsed.toFixed(1) + "с",
      label: "\u0432\u0440\u0435\u043C\u044F"
    }), /*#__PURE__*/React.createElement(Stat, {
      value: next - 1 + "/" + N,
      label: "\u043D\u0430\u0439\u0434\u0435\u043D\u043E",
      tone: "accent"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: `repeat(${SIZE}, 1fr)`,
        gap: 8,
        width: "min(440px, 92vw)"
      }
    }, cells.map(v => {
      const done = v < next;
      const isBad = bad === v;
      return /*#__PURE__*/React.createElement("button", {
        key: v,
        type: "button",
        onClick: () => tap(v),
        className: "tnum",
        style: {
          aspectRatio: "1 / 1",
          display: "grid",
          placeItems: "center",
          borderRadius: 12,
          background: isBad ? "var(--bad)" : done ? "var(--accent-faint)" : "var(--s2)",
          border: `1px solid ${isBad ? "var(--bad)" : done ? "var(--accent)" : "var(--line)"}`,
          color: isBad ? "#fff" : done ? "var(--accent)" : "var(--text)",
          fontFamily: "var(--font-mono)",
          fontWeight: 500,
          fontSize: "clamp(16px,4.4vw,26px)",
          cursor: done ? "default" : "pointer",
          opacity: done ? 0.5 : 1,
          transition: "background var(--dur-fast), border-color var(--dur-fast), opacity var(--dur)"
        }
      }, v);
    })));
  }

  /* ====================== ФЛЕШ-АНЗАН ====================== */
  function AnzanModule() {
    const {
      after,
      clearAll
    } = useTimers();
    const [phase, setPhase] = React.useState("intro"); // intro | show | input | done
    const [terms, setTerms] = React.useState(5);
    const [flash, setFlash] = React.useState("");
    const [val, setVal] = React.useState("");
    const [msg, setMsg] = React.useState(null);
    const sum = React.useRef(0);
    const begin = () => {
      clearAll();
      setVal("");
      setMsg(null);
      setPhase("show");
      const nums = Array.from({
        length: terms
      }, () => rand(2, 19));
      sum.current = nums.reduce((a, b) => a + b, 0);
      let i = 0;
      const step = () => {
        if (i >= nums.length) {
          after(() => setPhase("input"), 150);
          return;
        }
        setFlash(String(nums[i]));
        i++;
        after(() => {
          setFlash("");
          after(step, 140);
        }, 640);
      };
      after(step, 300);
    };
    const submit = () => {
      if (val === "") return;
      setMsg(Number(val) === sum.current ? {
        ok: true
      } : {
        ok: false,
        text: "✕ сумма " + sum.current
      });
      after(() => setPhase("done"), 900);
    };
    if (phase === "intro") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Lead, null, "\u0427\u0438\u0441\u043B\u0430 \u0432\u0441\u043F\u044B\u0445\u043D\u0443\u0442 \u043F\u043E \u043E\u0434\u043D\u043E\u043C\u0443 \u2014 \u0443\u0434\u0435\u0440\u0436\u0438\u0432\u0430\u0439 \u0438 \u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0439 \u0438\u0445 \u0432 \u0443\u043C\u0435. \u0412 \u043A\u043E\u043D\u0446\u0435 \u0432\u0432\u0435\u0434\u0438 \u0441\u0443\u043C\u043C\u0443. \u0422\u0440\u0435\u043D\u0438\u0440\u0443\u0435\u0442 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u0432\u043E\u0441\u043F\u0440\u0438\u044F\u0442\u0438\u044F \u0438 \u0443\u0441\u0442\u043D\u044B\u0439 \u0441\u0447\u0451\u0442."), /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          alignItems: "center",
          gap: 12
        }
      }, /*#__PURE__*/React.createElement("span", {
        className: "mentis-eyebrow"
      }, "\u0441\u043B\u0430\u0433\u0430\u0435\u043C\u044B\u0445"), /*#__PURE__*/React.createElement(Segmented, {
        size: "sm",
        value: String(terms),
        onChange: v => setTerms(Number(v)),
        options: [{
          value: "4",
          label: "4"
        }, {
          value: "5",
          label: "5"
        }, {
          value: "6",
          label: "6"
        }]
      })), /*#__PURE__*/React.createElement(Button, {
        onClick: begin
      }, "\u0421\u0442\u0430\u0440\u0442"));
    }
    if (phase === "show") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Pills, {
        items: [terms + " слагаемых"]
      }), /*#__PURE__*/React.createElement("div", {
        className: "tnum",
        style: {
          fontSize: "clamp(64px,18vw,140px)",
          fontWeight: 600,
          lineHeight: 1,
          minHeight: "1.1em",
          color: "var(--accent)",
          fontFamily: "var(--font-mono)"
        }
      }, flash), /*#__PURE__*/React.createElement("div", {
        style: {
          color: "var(--faint)",
          fontSize: 14
        }
      }, "\u0441\u043A\u043B\u0430\u0434\u044B\u0432\u0430\u0439\u2026"));
    }
    if (phase === "done") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 17,
          fontWeight: 600,
          color: msg && msg.ok ? "var(--good)" : "var(--bad)"
        }
      }, msg && msg.ok ? "✓ Верно" : msg ? msg.text : ""), /*#__PURE__*/React.createElement(Stat, {
        size: "lg",
        value: sum.current,
        label: "\u0441\u0443\u043C\u043C\u0430",
        tone: "accent"
      }), /*#__PURE__*/React.createElement(Button, {
        onClick: begin
      }, "\u0415\u0449\u0451 \u0440\u0430\u0437"));
    }
    return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--muted)",
        fontSize: 15
      }
    }, "\u0421\u0443\u043C\u043C\u0430 \u0440\u044F\u0434\u0430?"), /*#__PURE__*/React.createElement(AnswerPad, {
      value: val,
      onChange: setVal,
      onSubmit: submit,
      msg: msg
    }));
  }

  /* ====================== N-BACK ====================== */
  function NBackModule() {
    const {
      after,
      clearAll
    } = useTimers();
    const N = 2,
      LEN = 16;
    const [phase, setPhase] = React.useState("intro"); // intro | run | done
    const [cur, setCur] = React.useState("");
    const [armed, setArmed] = React.useState(false);
    const seq = React.useRef([]);
    const pos = React.useRef(0);
    const score = React.useRef({
      hit: 0,
      miss: 0,
      fa: 0,
      targets: 0
    });
    const respondedRef = React.useRef(false);
    const begin = () => {
      clearAll();
      const s = Array.from({
        length: LEN
      }, () => rand(1, 6));
      // ensure a few matches
      for (let i = N; i < LEN; i++) if (Math.random() < 0.3) s[i] = s[i - N];
      seq.current = s;
      pos.current = 0;
      score.current = {
        hit: 0,
        miss: 0,
        fa: 0,
        targets: 0
      };
      setPhase("run");
      step();
    };
    const step = () => {
      const i = pos.current;
      if (i >= seq.current.length) {
        setPhase("done");
        return;
      }
      const isTarget = i >= N && seq.current[i] === seq.current[i - N];
      if (isTarget) score.current.targets++;
      respondedRef.current = false;
      setCur(String(seq.current[i]));
      setArmed(false);
      after(() => {
        // resolve previous
        if (isTarget && !respondedRef.current) score.current.miss++;
        setCur("");
        pos.current = i + 1;
        after(step, 240);
      }, 1500);
    };
    const respond = () => {
      if (phase !== "run" || respondedRef.current || pos.current < N) return;
      respondedRef.current = true;
      setArmed(true);
      const i = pos.current;
      const isTarget = seq.current[i] === seq.current[i - N];
      if (isTarget) score.current.hit++;else score.current.fa++;
    };
    if (phase === "intro") {
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Lead, null, "\u0426\u0438\u0444\u0440\u044B \u0438\u0434\u0443\u0442 \u043F\u043E\u0442\u043E\u043A\u043E\u043C. \u0416\u043C\u0438 ", /*#__PURE__*/React.createElement("b", {
        style: {
          color: "var(--text)"
        }
      }, "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435"), ", \u0435\u0441\u043B\u0438 \u0442\u0435\u043A\u0443\u0449\u0430\u044F \u0441\u043E\u0432\u043F\u0430\u0434\u0430\u0435\u0442 \u0441 \u0442\u043E\u0439, \u0447\u0442\u043E \u0431\u044B\u043B\u0430 ", /*#__PURE__*/React.createElement("b", {
        style: {
          color: "var(--text)"
        }
      }, N), " \u0448\u0430\u0433\u0430 \u043D\u0430\u0437\u0430\u0434. \u042D\u0442\u043E \u043A\u043B\u0430\u0441\u0441\u0438\u0447\u0435\u0441\u043A\u0438\u0439 \u0442\u0440\u0435\u043D\u0430\u0436\u0451\u0440 \u0440\u0430\u0431\u043E\u0447\u0435\u0439 \u043F\u0430\u043C\u044F\u0442\u0438."), /*#__PURE__*/React.createElement(Button, {
        onClick: begin
      }, "\u0421\u0442\u0430\u0440\u0442 \xB7 ", N, "-back"));
    }
    if (phase === "done") {
      const acc = score.current.targets ? Math.round(score.current.hit / score.current.targets * 100) : 0;
      return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement("div", {
        style: {
          display: "flex",
          gap: 22
        }
      }, /*#__PURE__*/React.createElement(Stat, {
        size: "lg",
        value: acc + "%",
        label: "\u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u044F",
        tone: acc >= 70 ? "good" : "default"
      }), /*#__PURE__*/React.createElement(Stat, {
        size: "lg",
        value: score.current.fa,
        label: "\u043B\u043E\u0436\u043D\u044B\u0435",
        tone: score.current.fa > 2 ? "bad" : "default"
      })), /*#__PURE__*/React.createElement(Lead, null, "\u0426\u0435\u043B\u044C \u2014 \u0432\u044B\u0441\u043E\u043A\u0438\u0439 \u043F\u0440\u043E\u0446\u0435\u043D\u0442 \u043F\u043E\u043F\u0430\u0434\u0430\u043D\u0438\u0439 \u043F\u0440\u0438 \u043C\u0438\u043D\u0438\u043C\u0443\u043C\u0435 \u043B\u043E\u0436\u043D\u044B\u0445 \u043D\u0430\u0436\u0430\u0442\u0438\u0439. \u041D\u0430\u0447\u043D\u0438 \u0441 2-back \u0438 \u043D\u0430\u0440\u0430\u0449\u0438\u0432\u0430\u0439."), /*#__PURE__*/React.createElement(Button, {
        onClick: begin
      }, "\u0415\u0449\u0451 \u0440\u0430\u0437"));
    }
    return /*#__PURE__*/React.createElement(ExWrap, null, /*#__PURE__*/React.createElement(Pills, {
      items: [N + "-back"]
    }), /*#__PURE__*/React.createElement("div", {
      className: "tnum",
      style: {
        fontSize: "clamp(72px,20vw,150px)",
        fontWeight: 600,
        lineHeight: 1,
        minHeight: "1.1em",
        fontFamily: "var(--font-mono)"
      }
    }, cur), /*#__PURE__*/React.createElement(Button, {
      onClick: respond,
      disabled: armed,
      style: {
        minWidth: 200
      }
    }, "\u0421\u043E\u0432\u043F\u0430\u0434\u0435\u043D\u0438\u0435"));
  }

  /* ---------- register ---------- */
  window.MK = window.MK || {};
  window.MK.MODS = window.MK.MODS || {};
  Object.assign(window.MK.MODS, {
    numspan: {
      title: "Числовой ряд",
      Component: NumberSpanModule
    },
    schulte: {
      title: "Таблица Шульте",
      Component: SchulteModule
    },
    anzan: {
      title: "Флеш-анзан",
      Component: AnzanModule
    },
    nback: {
      title: "N-back",
      Component: NBackModule
    }
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mentis/ModulesB.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mentis/Results.jsx
try { (() => {
/* mentis UI kit — Results: big score, record badge, four metric tiles,
   per-operation accuracy bars, and a mistake review list. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const {
    Button,
    Card,
    Badge,
    Stat
  } = DS;
  const Icon = p => window.MK.Icon(p);
  const OPS = {
    add: "+",
    sub: "−",
    mul: "×",
    div: "÷"
  };
  const NAMES = {
    add: "Сложение",
    sub: "Вычитание",
    mul: "Умножение",
    div: "Деление"
  };
  function Results({
    session,
    onHome,
    onAgain
  }) {
    const s = session || {
      correct: 0,
      attempts: 0,
      mode: "adaptive",
      ppm: 0,
      acc: 0,
      medRt: 0,
      p90Rt: 0,
      perOp: {},
      mistakes: [],
      record: false
    };
    return /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        padding: "8px 0 4px"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "tnum",
      style: {
        fontSize: "clamp(56px,16vw,108px)",
        fontWeight: 600,
        letterSpacing: "-.03em",
        lineHeight: 1,
        color: s.record ? "var(--accent)" : "var(--text)"
      }
    }, s.correct), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--muted)",
        fontSize: 16,
        marginTop: 2
      }
    }, s.attempts ? `из ${s.attempts} задач · ${s.mode === "adaptive" ? "адаптив" : "спринт"}` : "нет ответов"), s.record && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      variant: "solid"
    }, "\u2605 \u041D\u043E\u0432\u044B\u0439 \u0440\u0435\u043A\u043E\u0440\u0434!"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(4,1fr)",
        gap: 12,
        marginTop: 24
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      boxed: true,
      value: s.ppm.toFixed(1),
      label: "\u0437\u0430\u0434\u0430\u0447 / \u043C\u0438\u043D"
    }), /*#__PURE__*/React.createElement(Stat, {
      boxed: true,
      value: Math.round(s.acc * 100) + "%",
      label: "\u0442\u043E\u0447\u043D\u043E\u0441\u0442\u044C",
      tone: "good"
    }), /*#__PURE__*/React.createElement(Stat, {
      boxed: true,
      value: (s.medRt / 1000).toFixed(1) + "с",
      label: "\u043C\u0435\u0434\u0438\u0430\u043D\u0430"
    }), /*#__PURE__*/React.createElement(Stat, {
      boxed: true,
      value: (s.p90Rt / 1000).toFixed(1) + "с",
      label: "p90 \u0432\u0440\u0435\u043C\u044F"
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 18,
        display: "grid",
        gap: 8
      }
    }, Object.entries(s.perOp).filter(([, d]) => d.attempts).map(([o, d]) => {
      const pc = Math.round(d.correct / d.attempts * 100);
      return /*#__PURE__*/React.createElement("div", {
        key: o,
        style: {
          display: "flex",
          alignItems: "center",
          gap: 12
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: 130,
          fontSize: 14,
          color: "var(--muted)",
          display: "flex",
          alignItems: "center",
          gap: 8
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          color: "var(--accent)",
          fontWeight: 700,
          width: 18,
          textAlign: "center"
        }
      }, OPS[o]), NAMES[o]), /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          height: 9,
          borderRadius: 99,
          background: "var(--s3)",
          overflow: "hidden"
        }
      }, /*#__PURE__*/React.createElement("i", {
        style: {
          display: "block",
          height: "100%",
          width: pc + "%",
          borderRadius: 99,
          background: "linear-gradient(90deg,var(--good),#7be0b6)"
        }
      })), /*#__PURE__*/React.createElement("div", {
        className: "tnum",
        style: {
          width: 70,
          textAlign: "right",
          fontSize: 13,
          color: "var(--muted)"
        }
      }, d.correct, "/", d.attempts));
    })), s.mistakes && s.mistakes.length > 0 && /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 18
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: {
        fontFamily: "var(--font-mono)",
        fontSize: 11,
        fontWeight: 500,
        letterSpacing: ".14em",
        textTransform: "uppercase",
        color: "var(--faint)",
        marginBottom: 10
      }
    }, "\u0420\u0430\u0437\u0431\u043E\u0440 \u043E\u0448\u0438\u0431\u043E\u043A"), s.mistakes.slice(0, 6).map((m, i) => /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "11px 14px",
        borderRadius: 11,
        background: "var(--bad-soft)",
        marginBottom: 7,
        fontSize: 16,
        fontWeight: 600
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "tnum"
    }, m.a, " ", m.sym, " ", m.b), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement("span", {
      className: "tnum",
      style: {
        color: "var(--bad)"
      }
    }, m.you), " \u2192 ", /*#__PURE__*/React.createElement("span", {
      className: "tnum",
      style: {
        color: "var(--good)"
      }
    }, m.ans))))), (!s.mistakes || s.mistakes.length === 0) && /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        color: "var(--faint)",
        padding: "28px 20px",
        fontSize: 15,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "target",
      size: 18
    }), " \u0411\u0435\u0437 \u0435\u0434\u0438\u043D\u043E\u0439 \u043E\u0448\u0438\u0431\u043A\u0438"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 12,
        marginTop: 24
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      style: {
        flex: 1
      },
      onClick: onHome
    }, "\u041D\u0430 \u0433\u043B\u0430\u0432\u043D\u0443\u044E"), /*#__PURE__*/React.createElement(Button, {
      style: {
        flex: 1
      },
      onClick: onAgain
    }, "\u0415\u0449\u0451 \u0440\u0430\u0437 \u23CE")));
  }
  window.MK = window.MK || {};
  window.MK.Results = Results;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mentis/Results.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mentis/Settings.jsx
try { (() => {
/* mentis UI kit — Settings: theme, behaviour toggles, the "On mistake"
   segmented control, and the data row. Each row carries a Lucide icon chip. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const {
    Card,
    Toggle,
    Segmented,
    Button
  } = DS;
  const Icon = p => window.MK.Icon(p);
  function Row({
    icon,
    title,
    desc,
    children,
    last
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "16px 0",
        borderBottom: last ? "none" : "1px solid var(--line)"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 38,
        height: 38,
        flex: "none",
        borderRadius: 10,
        display: "grid",
        placeItems: "center",
        background: "var(--accent-faint)",
        color: "var(--accent)"
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 18
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontWeight: 600,
        fontSize: 15,
        letterSpacing: "-.01em"
      }
    }, title), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--faint)",
        fontSize: 13,
        marginTop: 2,
        maxWidth: 420,
        lineHeight: 1.45
      }
    }, desc)), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: "none"
      }
    }, children));
  }
  const sectionStyle = {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: ".14em",
    textTransform: "uppercase",
    color: "var(--faint)",
    margin: "0 0 14px 2px"
  };
  function Settings({
    cfg,
    setCfg,
    theme,
    setTheme
  }) {
    const set = patch => setCfg(c => ({
      ...c,
      ...patch
    }));
    return /*#__PURE__*/React.createElement("section", {
      style: {
        maxWidth: 680,
        margin: "0 auto"
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: sectionStyle
    }, "\u0418\u043D\u0442\u0435\u0440\u0444\u0435\u0439\u0441"), /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: "6px 22px"
      }
    }, /*#__PURE__*/React.createElement(Row, {
      icon: "palette",
      title: "\u0422\u0435\u043C\u0430",
      desc: "\u0422\u0451\u043C\u043D\u0430\u044F \u0434\u043B\u044F \u0444\u043E\u043A\u0443\u0441\u0430, \u0441\u0432\u0435\u0442\u043B\u0430\u044F \u0434\u043B\u044F \u0434\u043D\u0435\u0432\u043D\u043E\u0433\u043E \u0441\u0432\u0435\u0442\u0430"
    }, /*#__PURE__*/React.createElement(Segmented, {
      size: "sm",
      value: theme,
      onChange: setTheme,
      options: [{
        value: "dark",
        label: "Тёмная"
      }, {
        value: "light",
        label: "Светлая"
      }]
    })), /*#__PURE__*/React.createElement(Row, {
      icon: "volume-2",
      title: "\u0417\u0432\u0443\u043A",
      desc: "\u0422\u0438\u0445\u0438\u0435 \u0441\u0438\u0433\u043D\u0430\u043B\u044B \u0432\u0435\u0440\u043D\u043E / \u043D\u0435\u0432\u0435\u0440\u043D\u043E"
    }, /*#__PURE__*/React.createElement(Toggle, {
      on: cfg.sound,
      onChange: v => set({
        sound: v
      })
    })), /*#__PURE__*/React.createElement(Row, {
      icon: "fast-forward",
      title: "\u0410\u0432\u0442\u043E-\u043F\u0435\u0440\u0435\u0445\u043E\u0434",
      desc: "\u0412\u0435\u0440\u043D\u044B\u0439 \u043E\u0442\u0432\u0435\u0442 \u0441\u0430\u043C \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0443\u044E \u0437\u0430\u0434\u0430\u0447\u0443"
    }, /*#__PURE__*/React.createElement(Toggle, {
      on: cfg.autoAdvance,
      onChange: v => set({
        autoAdvance: v
      })
    })), /*#__PURE__*/React.createElement(Row, {
      icon: "moon-star",
      title: "\u0421\u043F\u043E\u043A\u043E\u0439\u043D\u044B\u0439 \u0441\u0447\u0451\u0442",
      desc: "\u0411\u0435\u0437 \u043E\u0431\u0440\u0430\u0442\u043D\u043E\u0433\u043E \u043E\u0442\u0441\u0447\u0451\u0442\u0430 \u0438 \u0434\u0430\u0432\u043B\u0435\u043D\u0438\u044F \u2014 \u0434\u043B\u044F \u0441\u043F\u043E\u043A\u043E\u0439\u043D\u043E\u0439 \u043F\u0440\u0430\u043A\u0442\u0438\u043A\u0438",
      last: true
    }, /*#__PURE__*/React.createElement(Toggle, {
      on: cfg.calm,
      onChange: v => set({
        calm: v
      })
    }))), /*#__PURE__*/React.createElement("h2", {
      style: {
        ...sectionStyle,
        marginTop: 26
      }
    }, "\u041E\u0431\u0443\u0447\u0435\u043D\u0438\u0435"), /*#__PURE__*/React.createElement(Card, {
      style: {
        padding: "6px 22px"
      }
    }, /*#__PURE__*/React.createElement(Row, {
      icon: "graduation-cap",
      title: "\u041F\u0440\u0438 \u043E\u0448\u0438\u0431\u043A\u0435",
      desc: "\u0423\u0447\u0438\u0442\u044C \u2014 \u0438\u043D\u0442\u0435\u0440\u0430\u043A\u0442\u0438\u0432\u043D\u044B\u0439 \u0440\u0430\u0437\u0431\u043E\u0440 \u043F\u0440\u0438\u0451\u043C\u0430 \xB7 \u041A\u0440\u0430\u0442\u043A\u043E \u2014 \u043F\u043E\u0434\u0441\u043A\u0430\u0437\u0430\u0442\u044C \xB7 \u041E\u0442\u043C\u0435\u0442\u0438\u0442\u044C \u2014 \u0442\u043E\u043B\u044C\u043A\u043E \u0437\u0430\u0444\u0438\u043A\u0441\u0438\u0440\u043E\u0432\u0430\u0442\u044C",
      last: true
    }, /*#__PURE__*/React.createElement(Segmented, {
      size: "sm",
      value: cfg.teach,
      onChange: v => set({
        teach: v
      }),
      options: [{
        value: "interactive",
        label: "Учить"
      }, {
        value: "brief",
        label: "Кратко"
      }, {
        value: "mark",
        label: "Отметить"
      }]
    }))), /*#__PURE__*/React.createElement("h2", {
      style: {
        ...sectionStyle,
        marginTop: 26
      }
    }, "\u0414\u0430\u043D\u043D\u044B\u0435"), /*#__PURE__*/React.createElement(Card, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 10,
        flexWrap: "wrap"
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm"
    }, "\u042D\u043A\u0441\u043F\u043E\u0440\u0442 \u043F\u0440\u043E\u0433\u0440\u0435\u0441\u0441\u0430"), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm"
    }, "\u0418\u043C\u043F\u043E\u0440\u0442"), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      size: "sm",
      style: {
        color: "var(--bad)"
      }
    }, "\u0421\u0431\u0440\u043E\u0441\u0438\u0442\u044C \u0432\u0441\u0451"))), /*#__PURE__*/React.createElement("div", {
      style: {
        color: "var(--faint)",
        fontSize: 12.5,
        lineHeight: 1.6,
        marginTop: 22,
        textAlign: "center",
        maxWidth: 600,
        marginLeft: "auto",
        marginRight: "auto"
      }
    }, "\u0427\u0435\u0441\u0442\u043D\u043E \u043E \xAB\u043F\u0440\u043E\u043A\u0430\u0447\u043A\u0435 \u043C\u043E\u0437\u0433\u0430\xBB: \u0442\u0440\u0435\u043D\u0430\u0436\u0451\u0440 \u0440\u0435\u0430\u043B\u044C\u043D\u043E \u0443\u043B\u0443\u0447\u0448\u0430\u0435\u0442 \u043D\u0430\u0432\u044B\u043A \u0441\u0447\u0451\u0442\u0430. \u0420\u043E\u0441\u0442 \u043E\u0431\u0449\u0435\u0433\u043E IQ \xAB\u0438\u0433\u0440\u0430\u043C\u0438 \u0434\u043B\u044F \u043C\u043E\u0437\u0433\u0430\xBB \u043D\u0430\u0443\u043A\u0430 \u043D\u0435 \u043F\u043E\u0434\u0442\u0432\u0435\u0440\u0436\u0434\u0430\u0435\u0442 \u2014 \u0438 \u043C\u044B \u044D\u0442\u043E\u0433\u043E \u043D\u0435 \u043E\u0431\u0435\u0449\u0430\u0435\u043C."));
  }
  window.MK = window.MK || {};
  window.MK.Settings = Settings;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mentis/Settings.jsx", error: String((e && e.message) || e) }); }

// ui_kits/mentis/Stats.jsx
try { (() => {
/* mentis UI kit — Stats: summary tiles, a ppm trend sparkline, per-operation
   cards, and a 12-week consistency heatmap. (Sample data for the kit.) */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const {
    Card,
    Stat
  } = DS;
  const OPS = {
    add: "+",
    sub: "−",
    mul: "×",
    div: "÷"
  };
  const NAMES = {
    add: "Сложение",
    sub: "Вычитание",
    mul: "Умножение",
    div: "Деление"
  };
  const TREND = [21, 24, 23, 27, 26, 30, 29, 33, 31, 35, 34, 38, 37, 41, 40, 43];
  function Spark({
    values,
    w = 600,
    h = 90
  }) {
    const max = Math.max(...values),
      min = Math.min(...values),
      rng = max - min || 1;
    const pts = values.map((v, i) => [i / (values.length - 1) * (w - 8) + 4, h - 6 - (v - min) / rng * (h - 14)]);
    const line = pts.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
    const area = `4,${h} ` + line + ` ${w - 4},${h}`;
    const last = pts[pts.length - 1];
    return /*#__PURE__*/React.createElement("svg", {
      width: "100%",
      viewBox: `0 0 ${w} ${h}`,
      preserveAspectRatio: "none",
      style: {
        display: "block"
      }
    }, /*#__PURE__*/React.createElement("defs", null, /*#__PURE__*/React.createElement("linearGradient", {
      id: "sg",
      x1: "0",
      y1: "0",
      x2: "0",
      y2: "1"
    }, /*#__PURE__*/React.createElement("stop", {
      offset: "0",
      stopColor: "var(--accent)",
      stopOpacity: ".28"
    }), /*#__PURE__*/React.createElement("stop", {
      offset: "1",
      stopColor: "var(--accent)",
      stopOpacity: "0"
    }))), /*#__PURE__*/React.createElement("polygon", {
      points: area,
      fill: "url(#sg)"
    }), /*#__PURE__*/React.createElement("polyline", {
      points: line,
      fill: "none",
      stroke: "var(--accent)",
      strokeWidth: "2.5",
      strokeLinejoin: "round",
      strokeLinecap: "round"
    }), /*#__PURE__*/React.createElement("circle", {
      cx: last[0].toFixed(1),
      cy: last[1].toFixed(1),
      r: "4",
      fill: "var(--accent)"
    }));
  }
  function Heat() {
    const cols = [];
    let seed = 7;
    const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
    for (let w = 0; w < 13; w++) {
      const cells = [];
      for (let d = 0; d < 7; d++) {
        const v = rnd() < 0.45 ? 0 : Math.ceil(rnd() * 40);
        const t = Math.min(1, v / 40);
        const bg = v > 0 ? `color-mix(in srgb, var(--accent) ${20 + t * 80}%, var(--s3))` : "var(--s3)";
        cells.push(/*#__PURE__*/React.createElement("div", {
          key: d,
          style: {
            width: 13,
            height: 13,
            borderRadius: 3,
            background: bg
          }
        }));
      }
      cols.push(/*#__PURE__*/React.createElement("div", {
        key: w,
        style: {
          display: "flex",
          flexDirection: "column",
          gap: 3
        }
      }, cells));
    }
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 3,
        overflowX: "auto",
        paddingBottom: 4
      }
    }, cols);
  }
  const sectionStyle = {
    fontFamily: "var(--font-mono)",
    fontSize: 11,
    fontWeight: 500,
    letterSpacing: ".14em",
    textTransform: "uppercase",
    color: "var(--faint)",
    marginBottom: 14
  };
  function Stats() {
    const opData = {
      add: {
        acc: 96,
        med: "0.9",
        n: 412
      },
      sub: {
        acc: 91,
        med: "1.3",
        n: 318
      },
      mul: {
        acc: 88,
        med: "1.7",
        n: 526
      },
      div: {
        acc: 84,
        med: "2.1",
        n: 240
      }
    };
    const lvl = {
      add: "6.2",
      sub: "5.4",
      mul: "7.1",
      div: "4.8"
    };
    return /*#__PURE__*/React.createElement("section", null, /*#__PURE__*/React.createElement("h2", {
      style: sectionStyle
    }, "\u0421\u0432\u043E\u0434\u043A\u0430"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(3,1fr)",
        gap: 16
      }
    }, [["38", "сессий"], ["1 496", "всего задач"], ["4 дн.", "серия дней"]].map(([v, k]) => /*#__PURE__*/React.createElement(Card, {
      key: k,
      style: {
        borderRadius: "var(--radius-sm)",
        padding: 20
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      size: "lg",
      value: v,
      label: k
    })))), /*#__PURE__*/React.createElement(Card, {
      style: {
        marginTop: 16
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: sectionStyle
    }, "\u0414\u0438\u043D\u0430\u043C\u0438\u043A\u0430 \xB7 \u0437\u0430\u0434\u0430\u0447 \u0432 \u043C\u0438\u043D\u0443\u0442\u0443"), /*#__PURE__*/React.createElement(Spark, {
      values: TREND
    })), /*#__PURE__*/React.createElement("h2", {
      style: {
        ...sectionStyle,
        marginTop: 26
      }
    }, "\u041F\u043E \u043E\u043F\u0435\u0440\u0430\u0446\u0438\u044F\u043C"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "grid",
        gridTemplateColumns: "repeat(2,1fr)",
        gap: 14
      }
    }, Object.keys(opData).map(o => /*#__PURE__*/React.createElement("div", {
      key: o,
      style: {
        background: "var(--s2)",
        border: "1px solid var(--line)",
        borderRadius: "var(--radius-sm)",
        padding: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 9,
        fontWeight: 700,
        fontSize: 15
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--accent)",
        fontSize: 18,
        width: 18,
        textAlign: "center"
      }
    }, OPS[o]), NAMES[o]), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 12,
        color: "var(--faint)"
      }
    }, "\u0443\u0440. ", lvl[o])), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        gap: 18,
        marginTop: 12
      }
    }, /*#__PURE__*/React.createElement(Stat, {
      size: "sm",
      value: opData[o].acc + "%",
      label: "\u0442\u043E\u0447\u043D\u043E\u0441\u0442\u044C",
      tone: "good"
    }), /*#__PURE__*/React.createElement(Stat, {
      size: "sm",
      value: opData[o].med + "с",
      label: "\u043C\u0435\u0434\u0438\u0430\u043D\u0430"
    }), /*#__PURE__*/React.createElement(Stat, {
      size: "sm",
      value: opData[o].n,
      label: "\u0437\u0430\u0434\u0430\u0447"
    }))))), /*#__PURE__*/React.createElement(Card, {
      style: {
        marginTop: 16
      }
    }, /*#__PURE__*/React.createElement("h2", {
      style: sectionStyle
    }, "\u041F\u043E\u0441\u0442\u043E\u044F\u043D\u0441\u0442\u0432\u043E \xB7 \u043F\u043E\u0441\u043B\u0435\u0434\u043D\u0438\u0435 12 \u043D\u0435\u0434\u0435\u043B\u044C"), /*#__PURE__*/React.createElement(Heat, null), /*#__PURE__*/React.createElement("div", {
      style: {
        display: "flex",
        alignItems: "center",
        gap: 6,
        fontSize: 11,
        color: "var(--faint)",
        marginTop: 10,
        justifyContent: "flex-end"
      }
    }, "\u043C\u0435\u043D\u044C\u0448\u0435", /*#__PURE__*/React.createElement("span", {
      style: {
        width: 11,
        height: 11,
        borderRadius: 3,
        background: "var(--s3)"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 11,
        height: 11,
        borderRadius: 3,
        background: "color-mix(in srgb,var(--accent) 40%,var(--s3))"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 11,
        height: 11,
        borderRadius: 3,
        background: "color-mix(in srgb,var(--accent) 70%,var(--s3))"
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 11,
        height: 11,
        borderRadius: 3,
        background: "var(--accent)"
      }
    }), " \u0431\u043E\u043B\u044C\u0448\u0435")));
  }
  window.MK = window.MK || {};
  window.MK.Stats = Stats;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/mentis/Stats.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Chip = __ds_scope.Chip;

__ds_ns.Numpad = __ds_scope.Numpad;

__ds_ns.Segmented = __ds_scope.Segmented;

__ds_ns.Stat = __ds_scope.Stat;

__ds_ns.Tile = __ds_scope.Tile;

__ds_ns.Toggle = __ds_scope.Toggle;

})();
