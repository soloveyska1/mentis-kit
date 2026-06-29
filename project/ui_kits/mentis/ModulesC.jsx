/* mentis UI kit — module screens C: «Проверка девяткой» (casting-out-nines)
   and «Карта мастерства» (honest skill map). Register into window.MK.MODS. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const { Button, Card, Stat } = DS;
  const S = window.MK._modShared;
  const { ExWrap, Lead, rand } = S;

  /* ====================== ПРОВЕРКА ДЕВЯТКОЙ ====================== */
  const dr = (n) => { n = Math.abs(n | 0); return n ? (1 + (n - 1) % 9) : 0; };
  function rootSteps(n) {
    const parts = []; let cur = Math.abs(n);
    if (cur < 10) return String(cur);
    while (cur >= 10) {
      const s = String(cur).split("").reduce((t, c) => t + (+c), 0);
      parts.push(String(cur).split("").join("+") + "=" + s); cur = s;
    }
    return parts.join(" → ");
  }
  function makeItem() {
    const op = Math.random() < 0.55 ? "mul" : "add";
    let a, b;
    if (op === "mul") { a = rand(11, 89); b = Math.random() < 0.55 ? rand(2, 9) : rand(11, 29); }
    else { a = rand(18, 89); b = rand(13, 89); }
    const real = op === "mul" ? a * b : a + b;
    if (Math.random() < 0.5) return { op, a, b, shown: real, real, correct: true };
    const realRoot = dr(real);
    const deltas = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 20, -1, -2, -3, -10];
    let shown, guard = 0;
    do { shown = real + deltas[rand(0, deltas.length - 1)]; guard++; }
    while ((shown <= 0 || shown === real || dr(shown) === realRoot) && guard < 60);
    if (shown <= 0 || dr(shown) === realRoot) { shown = real + 1; if (dr(shown) === realRoot) shown = real + 2; }
    return { op, a, b, shown, real, correct: false };
  }

  function NineCheckModule() {
    const TOTAL = 10;
    const [idx, setIdx] = React.useState(0);
    const [score, setScore] = React.useState(0);
    const [item, setItem] = React.useState(makeItem);
    const [verdict, setVerdict] = React.useState(null);
    const [done, setDone] = React.useState(false);

    const judge = (saysCorrect) => {
      if (verdict) return;
      const right = saysCorrect === item.correct;
      if (right) setScore((s) => s + 1);
      setVerdict({ right });
    };
    const next = () => {
      if (idx + 1 >= TOTAL) { setDone(true); return; }
      setIdx(idx + 1); setItem(makeItem()); setVerdict(null);
    };
    const restart = () => { setIdx(0); setScore(0); setItem(makeItem()); setVerdict(null); setDone(false); };

    if (done) {
      const pct = Math.round((score / TOTAL) * 100);
      return (
        <ExWrap>
          <Stat size="lg" value={score + "/" + TOTAL} label={"верных суждений · " + pct + "%"} tone={score >= 8 ? "good" : "default"} />
          <Lead>Несовпадение корней — гарантия ошибки. А вот совпадение не гарантирует правоту: перестановку цифр (95 ↔ 59) проверка не замечает.</Lead>
          <Button onClick={restart}>Ещё раунд</Button>
        </ExWrap>
      );
    }

    const sym = item.op === "mul" ? "×" : "+";
    const ra = dr(item.a), rb = dr(item.b);
    const comb = item.op === "mul" ? ra * rb : ra + rb;
    const lr = dr(comb), sr = dr(item.shown);
    const foldStr = ra + (item.op === "mul" ? "×" : "+") + rb + " = " + comb + (comb >= 10 ? " → " + rootSteps(comb) : "");
    const foldM = foldStr.match(/^([\s\S]*?)(\d+)$/) || ["", foldStr, ""];

    return (
      <div style={{ maxWidth: 540, margin: "0 auto", paddingTop: 8 }}>
        <div style={{ display: "flex", justifyContent: "space-between", color: "var(--muted)", fontSize: 13, marginBottom: 8, fontFamily: "var(--font-mono)" }}>
          <span>Пример {idx + 1} из {TOTAL}</span>
          <span>Верно: <b style={{ color: "var(--text)" }}>{score}</b></span>
        </div>
        <Card>
          <div className="tnum" style={{ textAlign: "center", fontSize: "clamp(30px,7vw,50px)", fontWeight: 600, letterSpacing: "-.02em", fontFamily: "var(--font-mono)" }}>
            {item.a} {sym} {item.b} = {item.shown}
          </div>
          <div style={{ textAlign: "center", color: "var(--muted)", fontSize: 14.5, margin: "10px 0 16px" }}>Проверь девяткой: ответ верный?</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
            {[["ВЕРНО", "проверка совпала", true], ["ОШИБКА", "корни разошлись", false]].map(([t, sub, v]) => {
              const truthful = v === item.correct;
              const showState = verdict && truthful;
              return (
                <button key={t} type="button" disabled={!!verdict} onClick={() => judge(v)} style={{
                  padding: "16px 12px", borderRadius: 14, cursor: verdict ? "default" : "pointer",
                  background: "var(--s2)", textAlign: "center", color: "var(--text)",
                  border: "1px solid " + (showState ? (item.correct ? "var(--good)" : "var(--bad)") : "var(--line)"),
                  transition: "border-color var(--dur)",
                }}>
                  <div style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: 15, letterSpacing: ".04em" }}>{t}</div>
                  <div style={{ color: "var(--faint)", fontSize: 11, marginTop: 4, fontFamily: "var(--font-mono)", textTransform: "uppercase", letterSpacing: ".06em" }}>{sub}</div>
                </button>
              );
            })}
          </div>
          {verdict && (
            <div style={{
              marginTop: 14, padding: "12px 14px", borderRadius: 12,
              background: verdict.right ? "var(--accent-faint)" : "var(--s2)",
              border: "1px solid " + (verdict.right ? "var(--good)" : "var(--bad)"),
            }}>
              <div style={{ fontWeight: 600, color: verdict.right ? "var(--good)" : "var(--bad)", marginBottom: 6 }}>
                {verdict.right ? "✓ Засчитано" : "✕ Мимо"}
              </div>
              <div className="tnum" style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--muted)", lineHeight: 1.7 }}>
                корень слева: корень({item.a})={ra} {sym} корень({item.b})={rb}<br />
                сворачиваем: {foldM[1]}<b style={{ color: "var(--text)" }}>{foldM[2]}</b><br />
                корень показанного {item.shown}: {rootSteps(item.shown)} → <b style={{ color: "var(--text)" }}>{sr}</b><br />
                {lr === sr
                  ? "Корни совпали (" + lr + " = " + sr + ") — проверка пропускает. "
                  : "Корни разошлись (" + lr + " ≠ " + sr + ") — проверка ловит ошибку. "}
                {item.correct ? "Ответ верный." : "Ответ ошибочный (правильно " + item.real + ")."}
              </div>
              <div style={{ textAlign: "right", marginTop: 10 }}>
                <Button size="sm" onClick={next}>{idx + 1 >= TOTAL ? "Итог" : "Дальше"}</Button>
              </div>
            </div>
          )}
        </Card>
      </div>
    );
  }

  /* ====================== КАРТА МАСТЕРСТВА ====================== */
  const TIER = {
    untouched: { label: "Не начато", icon: "○", color: "var(--line-strong)", ic: "var(--faint)" },
    novice: { label: "Новичок", icon: "◔", color: "var(--bad)", ic: "var(--bad)" },
    learning: { label: "Осваиваю", icon: "◑", color: "var(--warn)", ic: "var(--warn)" },
    proficient: { label: "Уверенно", icon: "◕", color: "var(--accent)", ic: "var(--accent)" },
    mastered: { label: "Освоено", icon: "●", color: "var(--good)", ic: "var(--good)" },
    locked: { label: "Закрыто", icon: "🔒", color: "var(--line)", ic: "var(--faint)" },
  };
  const CATS = [
    { cat: "Арифметика", skills: [
      { id: "add", title: "Сложение" }, { id: "sub", title: "Вычитание" },
      { id: "mul", title: "Умножение" }, { id: "div", title: "Деление" },
    ] },
    { cat: "Техники счёта", skills: [
      { id: "t.add", title: "Сложение: округление и слева-направо", needs: "add" },
      { id: "t.mul", title: "Умножение: ×11, крест-накрест", needs: "mul" },
      { id: "t.sq", title: "Квадраты: на 5 и табличные", needs: "mul" },
    ] },
    { cat: "Память и внимание", skills: [
      { id: "m.numspan", title: "Числовой ряд" }, { id: "m.nback", title: "N-back" },
      { id: "m.schulte", title: "Таблица Шульте" },
    ] },
  ];
  const DEMO = {
    fresh: {},
    sample: { add: 82, sub: 54, mul: 68, "m.numspan": 61, "m.nback": 34 },
  };

  function tierOf(pct, attempted, locked) {
    if (locked) return "locked";
    if (!attempted) return "untouched";
    if (pct >= 90) return "mastered";
    if (pct >= 70) return "proficient";
    if (pct >= 45) return "learning";
    return "novice";
  }
  function resolve(state) {
    const prog = DEMO[state];
    const out = [];
    let sum = 0, n = 0;
    CATS.forEach((c) => {
      const skills = c.skills.map((sk) => {
        const pct = prog[sk.id];
        const attempted = pct != null;
        // a technique unlocks once its parent op reaches "learning" (≥45%)
        const locked = sk.needs ? !((prog[sk.needs] || 0) >= 45) : false;
        const tier = tierOf(pct, attempted, locked);
        if (!locked && attempted) { sum += pct; n += 1; }
        return { ...sk, pct, attempted, locked, tier };
      });
      out.push({ cat: c.cat, skills });
    });
    return { cats: out, overall: n ? Math.round(sum / n) : 0 };
  }

  function MasteryModule() {
    const [state, setState] = React.useState("fresh");
    const { cats, overall } = resolve(state);

    return (
      <div style={{ maxWidth: 680, margin: "0 auto", paddingTop: 6 }}>
        {/* hero */}
        <Card style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 84, height: 84, borderRadius: "50%", flex: "none", display: "grid", placeItems: "center", background: "conic-gradient(var(--accent) " + (overall * 3.6) + "deg, var(--s3) 0)" }}>
            <div style={{ width: 64, height: 64, borderRadius: "50%", background: "var(--s1)", display: "grid", placeItems: "center" }}>
              <span className="tnum" style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: 21 }}>{overall}<span style={{ fontSize: 11, color: "var(--muted)" }}>%</span></span>
            </div>
          </div>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ fontWeight: 600, fontSize: 16, letterSpacing: "-.01em" }}>Общее мастерство</div>
            <div style={{ color: "var(--muted)", fontSize: 13.5, marginTop: 3 }}>Путь новичок → эксперт. Цвет и метка показывают уровень каждого навыка.</div>
          </div>
        </Card>

        {/* demo toggle */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "16px 0 6px" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 500, color: "var(--faint)", letterSpacing: ".12em", textTransform: "uppercase" }}>Прогресс</span>
          <DS.Segmented size="sm" value={state} onChange={setState}
            options={[{ value: "fresh", label: "С нуля" }, { value: "sample", label: "С практикой" }]} />
        </div>

        {/* legend */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, margin: "10px 0 18px" }}>
          {["untouched", "novice", "learning", "proficient", "mastered", "locked"].map((t) => (
            <span key={t} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "var(--s2)", border: "1px solid var(--line)", borderRadius: 999, padding: "5px 11px", fontSize: 12, color: "var(--muted)" }}>
              <i style={{ color: TIER[t].ic, fontStyle: "normal", fontSize: 13 }}>{TIER[t].icon}</i>{TIER[t].label}
            </span>
          ))}
        </div>

        {/* categories */}
        {cats.map((c) => (
          <div key={c.cat}>
            <h2 style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 500, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", margin: "22px 0 12px" }}>{c.cat}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: 12 }}>
              {c.skills.map((s) => {
                const tk = TIER[s.tier];
                return (
                  <div key={s.id} style={{
                    background: "var(--s1)", border: "1px solid var(--line)", borderLeft: "3px solid " + tk.color,
                    borderRadius: "var(--radius-sm)", padding: "13px 15px", opacity: s.locked ? 0.62 : 1,
                    display: "flex", flexDirection: "column", gap: 8, minHeight: 96,
                  }}>
                    <div style={{ color: tk.ic, fontSize: 15, lineHeight: 1 }}>{tk.icon}</div>
                    <div style={{ fontWeight: 600, fontSize: 14, letterSpacing: "-.01em", flex: 1 }}>{s.title}</div>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 12, fontWeight: 600, color: "var(--muted)" }}>{tk.label}</span>
                      {!s.locked && s.attempted && (
                        <span className="tnum" style={{ fontFamily: "var(--font-mono)", fontSize: 13, fontWeight: 700 }}>{s.pct}%</span>
                      )}
                    </div>
                    {!s.locked && s.attempted && (
                      <div style={{ height: 5, borderRadius: 999, background: "var(--s3)", overflow: "hidden" }}>
                        <i style={{ display: "block", height: "100%", width: s.pct + "%", background: tk.color, borderRadius: 999 }} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        ))}

        <p style={{ color: "var(--faint)", fontSize: 12.5, textAlign: "center", marginTop: 22, lineHeight: 1.6 }}>
          Нетронутые навыки честно помечены «Не начато» — без выдуманных процентов. Приём открывается, когда базовая операция дойдёт до «Осваиваю» (≥45 %).
        </p>
      </div>
    );
  }

  /* ---------- register ---------- */
  window.MK = window.MK || {};
  window.MK.MODS = window.MK.MODS || {};
  Object.assign(window.MK.MODS, {
    ninecheck: { title: "Проверка девяткой", Component: NineCheckModule },
    mastery: { title: "Карта мастерства", Component: MasteryModule },
  });
})();
