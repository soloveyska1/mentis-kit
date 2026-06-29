/* mentis UI kit — Results: big score, record badge, four metric tiles,
   per-operation accuracy bars, and a mistake review list. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const { Button, Card, Badge, Stat } = DS;
  const Icon = (p) => window.MK.Icon(p);
  const OPS = { add: "+", sub: "−", mul: "×", div: "÷" };
  const NAMES = { add: "Сложение", sub: "Вычитание", mul: "Умножение", div: "Деление" };

  function Results({ session, onHome, onAgain }) {
    const s = session || { correct: 0, attempts: 0, mode: "adaptive", ppm: 0, acc: 0, medRt: 0, p90Rt: 0, perOp: {}, mistakes: [], record: false };
    return (
      <Card>
        <div style={{ textAlign: "center", padding: "8px 0 4px" }}>
          <div className="tnum" style={{ fontSize: "clamp(56px,16vw,108px)", fontWeight: 600, letterSpacing: "-.03em", lineHeight: 1, color: s.record ? "var(--accent)" : "var(--text)" }}>{s.correct}</div>
          <div style={{ color: "var(--muted)", fontSize: 16, marginTop: 2 }}>
            {s.attempts ? `из ${s.attempts} задач · ${s.mode === "adaptive" ? "адаптив" : "спринт"}` : "нет ответов"}
          </div>
          {s.record && <div style={{ marginTop: 10 }}><Badge variant="solid">★ Новый рекорд!</Badge></div>}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginTop: 24 }}>
          <Stat boxed value={s.ppm.toFixed(1)} label="задач / мин" />
          <Stat boxed value={Math.round(s.acc * 100) + "%"} label="точность" tone="good" />
          <Stat boxed value={(s.medRt / 1000).toFixed(1) + "с"} label="медиана" />
          <Stat boxed value={(s.p90Rt / 1000).toFixed(1) + "с"} label="p90 время" />
        </div>

        <div style={{ marginTop: 18, display: "grid", gap: 8 }}>
          {Object.entries(s.perOp).filter(([, d]) => d.attempts).map(([o, d]) => {
            const pc = Math.round(d.correct / d.attempts * 100);
            return (
              <div key={o} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 130, fontSize: 14, color: "var(--muted)", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: "var(--accent)", fontWeight: 700, width: 18, textAlign: "center" }}>{OPS[o]}</span>{NAMES[o]}
                </div>
                <div style={{ flex: 1, height: 9, borderRadius: 99, background: "var(--s3)", overflow: "hidden" }}>
                  <i style={{ display: "block", height: "100%", width: pc + "%", borderRadius: 99, background: "linear-gradient(90deg,var(--good),#7be0b6)" }} />
                </div>
                <div className="tnum" style={{ width: 70, textAlign: "right", fontSize: 13, color: "var(--muted)" }}>{d.correct}/{d.attempts}</div>
              </div>
            );
          })}
        </div>

        {s.mistakes && s.mistakes.length > 0 && (
          <div style={{ marginTop: 18 }}>
            <h2 style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 500, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", marginBottom: 10 }}>Разбор ошибок</h2>
            {s.mistakes.slice(0, 6).map((m, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "11px 14px", borderRadius: 11, background: "var(--bad-soft)", marginBottom: 7, fontSize: 16, fontWeight: 600 }}>
                <span className="tnum">{m.a} {m.sym} {m.b}</span>
                <span><span className="tnum" style={{ color: "var(--bad)" }}>{m.you}</span> → <span className="tnum" style={{ color: "var(--good)" }}>{m.ans}</span></span>
              </div>
            ))}
          </div>
        )}
        {(!s.mistakes || s.mistakes.length === 0) && (
          <div style={{ textAlign: "center", color: "var(--faint)", padding: "28px 20px", fontSize: 15, display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}><Icon name="target" size={18} /> Без единой ошибки</div>
        )}

        <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
          <Button variant="ghost" style={{ flex: 1 }} onClick={onHome}>На главную</Button>
          <Button style={{ flex: 1 }} onClick={onAgain}>Ещё раз ⏎</Button>
        </div>
      </Card>
    );
  }

  window.MK = window.MK || {};
  window.MK.Results = Results;
})();
