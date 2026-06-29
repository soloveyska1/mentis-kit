/* mentis UI kit — module screens (shell + dispatcher + shared answer pad),
   plus the «Приёмы счёта» technique drill and «Проценты» drill.
   Other modules register into window.MK.MODS from ModulesB.jsx. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const { Button, Card, Segmented, Stat, Numpad } = DS;
  const rand = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

  /* ---------- shared shell ---------- */
  function ModuleShell({ title, onHome, children }) {
    return (
      <section>
        <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 8 }}>
          <button type="button" onClick={onHome} style={{
            display: "inline-flex", alignItems: "center", gap: 7, padding: "9px 15px", borderRadius: 11,
            background: "var(--s2)", border: "1px solid var(--line)", color: "var(--text)",
            fontFamily: "var(--font-sans)", fontWeight: 500, fontSize: 14, cursor: "pointer",
          }}>← Меню</button>
          <div style={{ fontWeight: 600, fontSize: 17, letterSpacing: "-.01em" }}>{title}</div>
        </div>
        <div style={{ paddingTop: 4 }}>{children}</div>
      </section>
    );
  }

  /* ---------- shared exercise scaffold ---------- */
  function ExWrap({ children }) {
    return (
      <div style={{ minHeight: "58vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 22, textAlign: "center", padding: "18px 0" }}>
        {children}
      </div>
    );
  }
  function Lead({ children }) {
    return <p style={{ maxWidth: 600, margin: "0 auto", color: "var(--muted)", lineHeight: 1.6, fontSize: 15.5 }}>{children}</p>;
  }
  function Pills({ items }) {
    return (
      <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
        {items.map((it, i) => (
          <div key={i} className="tnum" style={{ background: "var(--s2)", border: "1px solid var(--line)", borderRadius: 999, padding: "8px 16px", fontSize: 13, fontWeight: 500, color: "var(--muted)", fontFamily: "var(--font-mono)" }}>{it}</div>
        ))}
      </div>
    );
  }
  function Dots({ total, idx, results }) {
    return (
      <div style={{ display: "flex", gap: 6, justifyContent: "center" }}>
        {Array.from({ length: total }).map((_, i) => {
          let bg = "var(--line)";
          if (results[i] === true) bg = "var(--good)";
          else if (results[i] === false) bg = "var(--bad)";
          else if (i === idx) bg = "var(--accent)";
          return <span key={i} style={{ width: 26, height: 5, borderRadius: 3, background: bg, transition: "background var(--dur)" }} />;
        })}
      </div>
    );
  }

  /* Answer field + on-screen numpad, shared by drills. */
  function AnswerPad({ value, onChange, onSubmit, msg, accent }) {
    const inpRef = React.useRef(null);
    React.useEffect(() => { if (inpRef.current) inpRef.current.focus(); }, []);
    const onKey = (k) => {
      if (k === "back") onChange(value.slice(0, -1));
      else if (k === "enter") onSubmit();
      else onChange((value + k).replace(/[^\d]/g, ""));
    };
    return (
      <React.Fragment>
        <input
          ref={inpRef}
          value={value}
          onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, ""))}
          onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); onSubmit(); } }}
          inputMode="numeric" placeholder="?" aria-label="Ответ"
          style={{
            width: "min(360px, 86vw)", textAlign: "center", background: "transparent", color: "var(--text)",
            border: "none", borderBottom: `2px solid ${msg ? (msg.ok ? "var(--good)" : "var(--bad)") : "var(--line-strong)"}`,
            padding: "8px 0 12px", fontSize: "clamp(30px,8vw,52px)", fontWeight: 600, outline: "none",
            caretColor: "var(--accent)", fontFamily: "var(--font-mono)", letterSpacing: "-.02em", fontVariantNumeric: "tabular-nums",
          }}
        />
        <div style={{ minHeight: 26, fontSize: 15, fontWeight: 500, color: msg ? (msg.ok ? "var(--good)" : "var(--bad)") : "transparent" }}>
          {msg ? (msg.ok ? "✓ Верно" : msg.text) : "·"}
        </div>
        <Numpad onKey={onKey} />
      </React.Fragment>
    );
  }

  /* ====================== ПРИЁМЫ СЧЁТА ====================== */
  const TECHS = [
    {
      key: "x11", name: "×11 (двузначные)", tag: "Крайние по краям, сумма — в середину",
      rule: [
        "Чтобы умножить двузначное число на 11: крайние цифры остаются по краям, а между ними — их сумма (с переносом, если сумма ≥ 10).",
        "36 × 11 — 3 и 6 по краям, 3+6=9 в середину → 396",
        "57 × 11 — 5+7=12, пишем 2, переносим 1 → 627",
      ],
      gen: () => { const ab = rand(13, 98); const a = Math.floor(ab / 10), b = ab % 10; return { q: ab + " × 11", a: ab * 11, hint: "по краям " + a + " и " + b + ", в середину " + a + "+" + b + "=" + (a + b) + (a + b >= 10 ? " (перенос 1)" : "") }; },
    },
    {
      key: "sq5", name: "Квадрат на 5", tag: "Десятки × следующее, приписать 25",
      rule: [
        "Квадрат числа, оканчивающегося на 5: возьми число десятков, умножь его на следующее число и припиши справа 25.",
        "35² — десятки 3, 3·4=12, приписать 25 → 1225",
        "85² — десятки 8, 8·9=72 → 7225",
      ],
      gen: () => { const a = rand(2, 12); const n = 10 * a + 5; return { q: n + "²", a: n * n, hint: "десятки " + a + ", " + a + "·" + (a + 1) + "=" + (a * (a + 1)) + ", приписать 25" }; },
    },
    {
      key: "sqsmall", name: "Табличный квадрат", tag: "Маленькие квадраты — наизусть",
      rule: [
        "Квадраты до 12² — это таблица, которую держат в памяти готовой. Никакой приём тут не быстрее, чем просто вспомнить.",
        "7² — это 7 раз по 7 → 49",
        "12² — это 12 раз по 12 → 144",
      ],
      gen: () => { const a = rand(2, 12); return { q: a + "²", a: a * a, hint: a + " · " + a + " = " + (a * a) }; },
    },
    {
      key: "round", name: "Округление", tag: "+99 = +100 −1 и т.п.",
      rule: [
        "Прибавляя или вычитая число, близкое к круглому, округли его, а потом поправь на разницу.",
        "476 + 99 — +100 −1 → 575",
        "512 − 98 — −100 +2 → 414",
      ],
      gen: () => { const deltas = [99, 98, 199]; const d = deltas[rand(0, 2)]; const round = d === 199 ? 200 : 100; const corr = round - d; const x = rand(220, 880); const sub = rand(0, 1) === 1; if (sub) return { q: x + " − " + d, a: x - d, hint: "−" + round + " +" + corr + " = " + (x - d) }; return { q: x + " + " + d, a: x + d, hint: "+" + round + " −" + corr + " = " + (x + d) }; },
    },
    {
      key: "l2r", name: "Слева направо", tag: "Сначала старшие разряды",
      rule: [
        "Складывай со старших разрядов: сначала десятки, потом единицы — и уточняй сумму по ходу.",
        "58 + 67 — 50+60=110, 8+7=15 → 125",
        "47 + 36 — 40+30=70, 7+6=13 → 83",
      ],
      gen: () => { const x = rand(24, 89), y = rand(24, 89); const a1 = Math.floor(x / 10) * 10, b1 = Math.floor(y / 10) * 10; return { q: x + " + " + y, a: x + y, hint: "десятки " + a1 + "+" + b1 + "=" + (a1 + b1) + ", единицы +" + (x % 10 + y % 10) }; },
    },
  ];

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

    const startDrill = (i) => { setTi(i); setIdx(0); setResults([]); setProb(TECHS[i].gen()); setVal(""); setMsg(null); setPhase("drill"); };
    const advance = (ok) => {
      const r = results.slice(); r[idx] = ok; setResults(r);
      if (idx + 1 >= TOTAL) { setPhase("done"); return; }
      setIdx(idx + 1); setProb(tech.gen()); setVal(""); setMsg(null);
    };
    const submit = () => {
      if (val === "" || (msg && !msg.ok)) return;
      if (Number(val) === prob.a) { setMsg({ ok: true }); setTimeout(() => advance(true), 600); }
      else setMsg({ ok: false, text: "✕ " + prob.a + " · " + prob.hint });
    };
    const score = results.filter(Boolean).length;

    if (phase === "menu") {
      return (
        <div style={{ maxWidth: 520, margin: "0 auto", display: "flex", flexDirection: "column", gap: 10, paddingTop: 6 }}>
          <Lead>Выбери приём: сначала короткое правило с примерами, затем дрилл из {TOTAL} задач именно на него.</Lead>
          {TECHS.map((t, i) => (
            <button key={t.key} type="button" onClick={() => { setTi(i); setPhase("rule"); }} style={{
              textAlign: "left", background: "var(--s1)", border: "1px solid var(--line)", borderRadius: "var(--radius-sm)",
              padding: "15px 17px", cursor: "pointer", color: "var(--text)", boxShadow: "var(--shadow-elevated)",
              display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12,
            }}>
              <span>
                <span style={{ fontWeight: 600, fontSize: 15.5 }}>{t.name}</span>
                <span style={{ display: "block", color: "var(--muted)", fontSize: 13.5, marginTop: 2 }}>{t.tag}</span>
              </span>
              <span style={{ color: "var(--accent)", fontWeight: 600 }}>→</span>
            </button>
          ))}
        </div>
      );
    }
    if (phase === "rule") {
      return (
        <div style={{ maxWidth: 480, margin: "0 auto", display: "flex", flexDirection: "column", gap: 16, paddingTop: 10 }}>
          <Card>
            <div className="mentis-eyebrow" style={{ marginBottom: 8 }}>{tech.tag}</div>
            <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 12 }}>{tech.name}</div>
            {tech.rule.map((r, i) => (
              <p key={i} style={{ color: i === 0 ? "var(--text)" : "var(--accent)", fontSize: 14.5, lineHeight: 1.55, margin: "0 0 8px", fontFamily: i === 0 ? "var(--font-sans)" : "var(--font-mono)", fontWeight: i === 0 ? 400 : 500 }}>{r}</p>
            ))}
          </Card>
          <div style={{ display: "flex", gap: 10 }}>
            <Button variant="ghost" onClick={() => setPhase("menu")} style={{ flex: "none" }}>← Техники</Button>
            <Button full onClick={() => startDrill(ti)}>Начать дрилл</Button>
          </div>
        </div>
      );
    }
    if (phase === "done") {
      return (
        <ExWrap>
          <div style={{ display: "flex", gap: 26 }}>
            <Stat size="lg" value={score + "/" + TOTAL} label="верно" tone={score >= TOTAL - 1 ? "good" : "default"} />
            <Stat size="lg" value={tech.name} label="приём" />
          </div>
          <Lead>Закрепляй приём короткими подходами — через 2–3 дрилла он переходит в автоматизм.</Lead>
          <div style={{ display: "flex", gap: 10 }}>
            <Button variant="ghost" onClick={() => setPhase("menu")}>К приёмам</Button>
            <Button onClick={() => startDrill(ti)}>Ещё раз</Button>
          </div>
        </ExWrap>
      );
    }
    // drill
    return (
      <ExWrap>
        <Dots total={TOTAL} idx={idx} results={results} />
        <Pills items={[tech.name]} />
        <div className="tnum" style={{ fontSize: "clamp(44px,11vw,88px)", fontWeight: 600, letterSpacing: "-.03em", lineHeight: 1, fontFamily: "var(--font-mono)" }}>{prob.q}</div>
        <AnswerPad value={val} onChange={setVal} onSubmit={() => (msg && !msg.ok ? advance(false) : submit())} msg={msg} />
        {msg && !msg.ok && <Button variant="ghost" size="sm" onClick={() => advance(false)}>Дальше →</Button>}
      </ExWrap>
    );
  }

  /* ====================== ПРОЦЕНТЫ ====================== */
  function PercentsModule() {
    const TOTAL = 10;
    const PS = [5, 10, 15, 20, 25, 30, 40, 50, 75];
    const gen = () => { const p = PS[rand(0, PS.length - 1)]; const N = rand(1, 20) * 20; return { p, N, a: (N * p) / 100 }; };
    const [idx, setIdx] = React.useState(0);
    const [results, setResults] = React.useState([]);
    const [prob, setProb] = React.useState(gen);
    const [val, setVal] = React.useState("");
    const [msg, setMsg] = React.useState(null);
    const [done, setDone] = React.useState(false);
    const score = results.filter(Boolean).length;

    const advance = (ok) => {
      const r = results.slice(); r[idx] = ok; setResults(r);
      if (idx + 1 >= TOTAL) { setDone(true); return; }
      setIdx(idx + 1); setProb(gen()); setVal(""); setMsg(null);
    };
    const submit = () => {
      if (val === "" || (msg && !msg.ok)) return;
      if (Number(val) === prob.a) { setMsg({ ok: true }); setTimeout(() => advance(true), 600); }
      else setMsg({ ok: false, text: "✕ " + prob.a });
    };
    const restart = () => { setIdx(0); setResults([]); setProb(gen()); setVal(""); setMsg(null); setDone(false); };

    if (done) {
      return (
        <ExWrap>
          <Stat size="lg" value={score + "/" + TOTAL} label="верно" tone={score >= 8 ? "good" : "default"} />
          <Lead>Приём прикидки: бери 10 % (сдвиг запятой), затем масштабируй — 30 % это три раза по 10 %, 15 % это 10 % плюс половина от них.</Lead>
          <Button onClick={restart}>Ещё раз</Button>
        </ExWrap>
      );
    }
    return (
      <ExWrap>
        <Dots total={TOTAL} idx={idx} results={results} />
        <div style={{ fontSize: "clamp(28px,7vw,52px)", fontWeight: 600, letterSpacing: "-.02em", lineHeight: 1.1, fontFamily: "var(--font-sans)" }}>
          <span className="tnum" style={{ color: "var(--accent)" }}>{prob.p}%</span> от <span className="tnum">{prob.N}</span>
        </div>
        <AnswerPad value={val} onChange={setVal} onSubmit={() => (msg && !msg.ok ? advance(false) : submit())} msg={msg} />
        {msg && !msg.ok && <Button variant="ghost" size="sm" onClick={() => advance(false)}>Дальше →</Button>}
      </ExWrap>
    );
  }

  /* ---------- register + dispatcher ---------- */
  window.MK = window.MK || {};
  window.MK.MODS = window.MK.MODS || {};
  Object.assign(window.MK.MODS, {
    technique: { title: "Приёмы счёта", Component: TechniqueModule },
    percents: { title: "Проценты и прикидка", Component: PercentsModule },
  });
  window.MK._modShared = { ModuleShell, ExWrap, Lead, Pills, Dots, AnswerPad, rand };

  function Module({ id, onHome }) {
    const def = (window.MK.MODS || {})[id];
    const title = def ? def.title : "Модуль";
    return (
      <window.MK._modShared.ModuleShell title={title} onHome={onHome}>
        {def ? <def.Component /> : <Lead>Модуль не найден.</Lead>}
      </window.MK._modShared.ModuleShell>
    );
  }
  window.MK.Module = Module;
})();
