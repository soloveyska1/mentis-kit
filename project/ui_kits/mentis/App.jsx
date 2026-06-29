/* mentis UI kit — root shell: glass topbar, nav, dark/light toggle, and the
   screen router (Home → Game → Results, plus Stats / Settings). */
const DS = window.MentisDesignSystem_065cba;
const { Button } = DS;

const OPS = { add: "+", sub: "−", mul: "×", div: "÷" };
const OP_NAMES = { add: "Сложение", sub: "Вычитание", mul: "Умножение", div: "Деление" };
const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

function genProblem(activeOps, preset) {
  const ranges = {
    easy: { add: [2, 20], mul: [2, 12] },
    zetamac: { add: [2, 100], mul: [2, 12] },
    hard: { add: [2, 999], mul: [12, 99] },
  }[preset] || { add: [2, 100], mul: [2, 12] };
  const op = activeOps[Math.floor(Math.random() * activeOps.length)];
  let a, b, ans;
  if (op === "add") { a = rand(...ranges.add); b = rand(...ranges.add); ans = a + b; }
  else if (op === "sub") { const s = rand(...ranges.add), d = rand(...ranges.add); a = s + d; b = d; ans = s; }
  else if (op === "mul") { a = rand(...ranges.mul); b = rand(2, 100); ans = a * b; }
  else { const div = rand(2, 12), q = rand(2, 12); a = div * q; b = div; ans = q; }
  return { op, a, b, sym: OPS[op], ans };
}

function Icon({ name, size = 18, style }) {
  return <i data-lucide={name} style={{ width: size, height: size, display: "inline-flex", ...style }}></i>;
}

function useLucide() {
  React.useEffect(() => { if (window.lucide) window.lucide.createIcons({ attrs: { "stroke-width": 1.75 } }); });
}

function Brand() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 11, userSelect: "none" }}>
      <div style={{
        width: 34, height: 34, borderRadius: 10, flex: "none",
        background: "var(--grad-accent)", display: "grid", placeItems: "center",
        fontWeight: 800, color: "#fff", fontSize: 18, boxShadow: "var(--glow-accent-sm)",
      }}>m</div>
      <div style={{ fontWeight: 700, letterSpacing: "-.01em", fontSize: 18, whiteSpace: "nowrap" }}>
        mentis <span style={{ color: "var(--faint)", fontWeight: 500 }}>· устный счёт</span>
      </div>
    </div>
  );
}

function Nav({ view, onNav }) {
  const items = [["home", "Тренировка"], ["stats", "Статистика"], ["settings", "Настройки"]];
  return (
    <nav style={{ display: "flex", gap: 3, background: "var(--s2)", padding: 4, borderRadius: 12, border: "1px solid var(--line)" }}>
      {items.map(([id, label]) => {
        const active = view === id || (id === "home" && (view === "game" || view === "results"));
        return (
          <button key={id} type="button" onClick={() => onNav(id)} style={{
            padding: "8px 15px", borderRadius: 9, fontSize: 14, fontWeight: active ? 600 : 500,
            border: "none", cursor: "pointer", fontFamily: "var(--font-sans)", letterSpacing: "-.01em",
            background: active ? "var(--s3)" : "transparent",
            color: active ? "var(--text)" : "var(--muted)",
            transition: "color var(--dur), background var(--dur)",
          }}>{label}</button>
        );
      })}
    </nav>
  );
}

function ThemeToggle({ theme, onToggle }) {
  return (
    <button type="button" onClick={onToggle} aria-label="Сменить тему" style={{
      width: 38, height: 38, borderRadius: 10, flex: "none", display: "grid", placeItems: "center",
      background: "var(--s2)", border: "1px solid var(--line)", color: "var(--muted)", cursor: "pointer",
      transition: "color var(--dur), background var(--dur)",
    }}>
      <Icon name={theme === "light" ? "moon" : "sun"} size={18} />
    </button>
  );
}

function App() {
  const [view, setView] = React.useState("home");
  const [moduleId, setModuleId] = React.useState(null);
  const [theme, setTheme] = React.useState("dark");
  const [cfg, setCfg] = React.useState({
    mode: "adaptive", preset: "zetamac", duration: 120,
    ops: { add: true, sub: true, mul: true, div: true },
    sound: true, autoAdvance: true, calm: false, teach: "interactive",
  });
  const [session, setSession] = React.useState(null);
  useLucide();
  const setView2 = (v) => { setView(v); window.scrollTo({ top: 0 }); };

  React.useEffect(() => {
    const root = document.documentElement;
    if (theme === "light") root.setAttribute("data-theme", "light");
    else root.removeAttribute("data-theme");
  }, [theme]);

  const start = () => { setSession(null); setView2("game"); };
  const finish = (result) => { setSession(result); setView2("results"); };
  const openModule = (id) => { setModuleId(id); setView2("module"); };

  return (
    <div style={{ maxWidth: "var(--app-max)", margin: "0 auto", padding: "0 24px 72px", minHeight: "100%" }}>
      <header style={{
        display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16,
        padding: "16px 16px", margin: "14px 0 22px", position: "sticky", top: 14, zIndex: 40,
        background: "var(--glass-bg)", WebkitBackdropFilter: "var(--glass-blur)", backdropFilter: "var(--glass-blur)",
        border: "1px solid var(--line)", borderRadius: "var(--radius)", boxShadow: "var(--shadow-lift)",
      }}>
        <Brand />
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <Nav view={view} onNav={setView2} />
          <ThemeToggle theme={theme} onToggle={() => setTheme((t) => (t === "light" ? "dark" : "light"))} />
        </div>
      </header>

      {view === "home" && <window.MK.Home cfg={cfg} setCfg={setCfg} onStart={start} onOpenModule={openModule} />}
      {view === "game" && <window.MK.Game cfg={cfg} onFinish={finish} onQuit={() => setView2("home")} />}
      {view === "results" && <window.MK.Results session={session} onHome={() => setView2("home")} onAgain={start} />}
      {view === "module" && <window.MK.Module id={moduleId} onHome={() => setView2("home")} />}
      {view === "stats" && <window.MK.Stats />}
      {view === "settings" && <window.MK.Settings cfg={cfg} setCfg={setCfg} theme={theme} setTheme={setTheme} />}
    </div>
  );
}

window.MK = window.MK || {};
Object.assign(window.MK, { App, Brand, Nav, Icon, useLucide, genProblem, OPS, OP_NAMES, rand });
