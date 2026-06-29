/* mentis UI kit — Game: the live training arena. Timer + progress bar, the big
   problem, an underline answer field, on-screen Numpad, and live score chips. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const { Button, Numpad } = DS;

  function fmt(sec) {
    const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
    return m + ":" + String(s).padStart(2, "0");
  }

  function Game({ cfg, onFinish, onQuit }) {
    const activeOps = Object.keys(cfg.ops).filter((o) => cfg.ops[o]);
    const total = cfg.duration || 0;
    const [cur, setCur] = React.useState(() => window.MK.genProblem(activeOps, cfg.preset));
    const [val, setVal] = React.useState("");
    const [remain, setRemain] = React.useState(total || 120);
    const [feedback, setFeedback] = React.useState(null); // {ok, ans}
    const [swap, setSwap] = React.useState(0);
    const stats = React.useRef({ correct: 0, attempts: 0, perOp: {}, rts: [], mistakes: [], shownAt: performance.now() });
    const lockRef = React.useRef(false);

    const end = React.useCallback(() => {
      const s = stats.current;
      const elapsed = total || ((s.attempts ? 90 : 1));
      onFinish({
        correct: s.correct, attempts: s.attempts, mode: cfg.mode,
        ppm: s.correct / ((total || 90) / 60),
        acc: s.attempts ? s.correct / s.attempts : 0,
        medRt: 1400, p90Rt: 2800, perOp: s.perOp, mistakes: s.mistakes, record: s.correct >= 47,
      });
    }, [cfg.mode, total, onFinish]);

    React.useEffect(() => {
      if (total === 0) return; // untimed
      const id = setInterval(() => setRemain((r) => {
        if (r <= 0.25) { clearInterval(id); end(); return 0; }
        return r - 0.25;
      }), 250);
      return () => clearInterval(id);
    }, [total, end]);

    const next = () => { setCur(window.MK.genProblem(activeOps, cfg.preset)); setVal(""); setFeedback(null); setSwap((n) => n + 1); stats.current.shownAt = performance.now(); lockRef.current = false; };

    const register = (correct) => {
      const s = stats.current, op = cur.op;
      s.attempts++; s.perOp[op] = s.perOp[op] || { correct: 0, attempts: 0 }; s.perOp[op].attempts++;
      if (correct) { s.correct++; s.perOp[op].correct++; }
      else s.mistakes.push({ a: cur.a, b: cur.b, sym: cur.sym, ans: cur.ans, you: val || "—" });
    };
    const commit = () => {
      if (lockRef.current || val === "") return;
      lockRef.current = true;
      if (Number(val) === cur.ans) { register(true); setFeedback({ ok: true }); setTimeout(next, 150); }
      else { register(false); setFeedback({ ok: false, ans: cur.ans }); setTimeout(next, 900); }
    };
    const onKey = (k) => {
      if (k === "back") setVal((v) => v.slice(0, -1));
      else if (k === "enter") commit();
      else setVal((v) => (v + k).replace(/[^\d]/g, ""));
    };

    // auto-advance on correct typed value
    React.useEffect(() => {
      if (cfg.autoAdvance && val !== "" && Number(val) === cur.ans && !lockRef.current) {
        lockRef.current = true; register(true); setFeedback({ ok: true }); setTimeout(next, 150);
      }
    }, [val]);

    const acc = stats.current.attempts ? Math.round(stats.current.correct / stats.current.attempts * 100) + "%" : "—";
    const pct = total ? (remain / total) * 100 : 100;
    const low = total && remain <= 10;

    return (
      <section style={{ position: "relative" }}>
        <div style={{ minHeight: "72vh", display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 14, paddingTop: 4 }}>
            <div style={{ flex: 1 }}>
              <div className="tnum" style={{ fontSize: 24, fontWeight: 600, color: low ? "var(--bad)" : "var(--text)" }}>
                {cfg.calm ? "" : (total ? fmt(Math.ceil(remain)) : "∞")}
              </div>
              <div style={{ height: 6, borderRadius: 99, background: "var(--s2)", marginTop: 8, overflow: "hidden" }}>
                <i style={{ display: "block", height: "100%", width: pct + "%", borderRadius: 99, background: low ? "var(--bad)" : "var(--accent)", transition: "width .25s linear" }} />
              </div>
            </div>
            <div style={{ display: "flex", gap: 22, alignItems: "baseline" }}>
              <div style={{ textAlign: "center" }}>
                <div className="tnum" style={{ fontSize: 24, fontWeight: 600, color: "var(--good)" }}>{stats.current.correct}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--faint)", letterSpacing: ".1em", textTransform: "uppercase" }}>верно</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div className="tnum" style={{ fontSize: 24, fontWeight: 600 }}>{acc}</div>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: 10.5, color: "var(--faint)", letterSpacing: ".1em", textTransform: "uppercase" }}>точность</div>
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 26, padding: "30px 0" }}>
            <div key={swap} className="tnum" style={{ fontSize: "clamp(46px,13vw,104px)", fontWeight: 700, letterSpacing: "-.025em", lineHeight: 1, display: "flex", alignItems: "center", gap: ".28em", animation: "mentis-swap var(--dur-slow) var(--ease)" }}>
              <span>{cur.a}</span><span style={{ color: "var(--accent)", fontWeight: 600 }}>{cur.sym}</span><span>{cur.b}</span>
            </div>
            <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, width: "min(440px, 90vw)" }}>
              <input value={val} onChange={(e) => setVal(e.target.value.replace(/[^\d]/g, ""))}
                onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); commit(); } }}
                autoFocus inputMode="numeric" placeholder="?" aria-label="Ваш ответ"
                style={{
                  width: "100%", textAlign: "center", background: "transparent", color: "var(--text)",
                  border: "none", borderBottom: `2px solid ${feedback ? (feedback.ok ? "var(--good)" : "var(--bad)") : "var(--line-strong)"}`,
                  padding: "10px 0 14px", fontSize: "clamp(34px,9vw,58px)", fontWeight: 700, outline: "none",
                  caretColor: "var(--accent)", fontVariantNumeric: "tabular-nums", fontFamily: "var(--font-mono)", letterSpacing: "-.02em",
                }} />
              <div style={{ height: 30, fontSize: 16, fontWeight: 600, display: "flex", alignItems: "center", gap: 8, opacity: feedback && !feedback.ok ? 1 : 0, color: "var(--bad)", transition: "opacity var(--dur)" }}>
                {feedback && !feedback.ok && <span>✕ Верно: {feedback.ans}</span>}
              </div>
            </div>
            <Numpad onKey={onKey} />
          </div>

          <div style={{ display: "flex", justifyContent: "center", gap: 12, paddingBottom: 6 }}>
            <Button variant="ghost" size="sm" onClick={total ? end : onQuit}>Завершить</Button>
          </div>
        </div>
      </section>
    );
  }

  window.MK = window.MK || {};
  window.MK.Game = Game;
})();
