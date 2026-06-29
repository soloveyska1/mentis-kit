/* mentis UI kit — Stats: summary tiles, a ppm trend sparkline, per-operation
   cards, and a 12-week consistency heatmap. (Sample data for the kit.) */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const { Card, Stat } = DS;
  const OPS = { add: "+", sub: "−", mul: "×", div: "÷" };
  const NAMES = { add: "Сложение", sub: "Вычитание", mul: "Умножение", div: "Деление" };

  const TREND = [21, 24, 23, 27, 26, 30, 29, 33, 31, 35, 34, 38, 37, 41, 40, 43];

  function Spark({ values, w = 600, h = 90 }) {
    const max = Math.max(...values), min = Math.min(...values), rng = max - min || 1;
    const pts = values.map((v, i) => [i / (values.length - 1) * (w - 8) + 4, h - 6 - (v - min) / rng * (h - 14)]);
    const line = pts.map((p) => p[0].toFixed(1) + "," + p[1].toFixed(1)).join(" ");
    const area = `4,${h} ` + line + ` ${w - 4},${h}`;
    const last = pts[pts.length - 1];
    return (
      <svg width="100%" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" style={{ display: "block" }}>
        <defs><linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--accent)" stopOpacity=".28" />
          <stop offset="1" stopColor="var(--accent)" stopOpacity="0" /></linearGradient></defs>
        <polygon points={area} fill="url(#sg)" />
        <polyline points={line} fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
        <circle cx={last[0].toFixed(1)} cy={last[1].toFixed(1)} r="4" fill="var(--accent)" />
      </svg>
    );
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
        cells.push(<div key={d} style={{ width: 13, height: 13, borderRadius: 3, background: bg }} />);
      }
      cols.push(<div key={w} style={{ display: "flex", flexDirection: "column", gap: 3 }}>{cells}</div>);
    }
    return <div style={{ display: "flex", gap: 3, overflowX: "auto", paddingBottom: 4 }}>{cols}</div>;
  }

  const sectionStyle = { fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 500, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", marginBottom: 14 };

  function Stats() {
    const opData = { add: { acc: 96, med: "0.9", n: 412 }, sub: { acc: 91, med: "1.3", n: 318 }, mul: { acc: 88, med: "1.7", n: 526 }, div: { acc: 84, med: "2.1", n: 240 } };
    const lvl = { add: "6.2", sub: "5.4", mul: "7.1", div: "4.8" };
    return (
      <section>
        <h2 style={sectionStyle}>Сводка</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16 }}>
          {[["38", "сессий"], ["1 496", "всего задач"], ["4 дн.", "серия дней"]].map(([v, k]) => (
            <Card key={k} style={{ borderRadius: "var(--radius-sm)", padding: 20 }}>
              <Stat size="lg" value={v} label={k} />
            </Card>
          ))}
        </div>

        <Card style={{ marginTop: 16 }}>
          <h2 style={sectionStyle}>Динамика · задач в минуту</h2>
          <Spark values={TREND} />
        </Card>

        <h2 style={{ ...sectionStyle, marginTop: 26 }}>По операциям</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 14 }}>
          {Object.keys(opData).map((o) => (
            <div key={o} style={{ background: "var(--s2)", border: "1px solid var(--line)", borderRadius: "var(--radius-sm)", padding: 16 }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 9, fontWeight: 700, fontSize: 15 }}>
                  <span style={{ color: "var(--accent)", fontSize: 18, width: 18, textAlign: "center" }}>{OPS[o]}</span>{NAMES[o]}
                </div>
                <div style={{ fontSize: 12, color: "var(--faint)" }}>ур. {lvl[o]}</div>
              </div>
              <div style={{ display: "flex", gap: 18, marginTop: 12 }}>
                <Stat size="sm" value={opData[o].acc + "%"} label="точность" tone="good" />
                <Stat size="sm" value={opData[o].med + "с"} label="медиана" />
                <Stat size="sm" value={opData[o].n} label="задач" />
              </div>
            </div>
          ))}
        </div>

        <Card style={{ marginTop: 16 }}>
          <h2 style={sectionStyle}>Постоянство · последние 12 недель</h2>
          <Heat />
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, color: "var(--faint)", marginTop: 10, justifyContent: "flex-end" }}>
            меньше
            <span style={{ width: 11, height: 11, borderRadius: 3, background: "var(--s3)" }} />
            <span style={{ width: 11, height: 11, borderRadius: 3, background: "color-mix(in srgb,var(--accent) 40%,var(--s3))" }} />
            <span style={{ width: 11, height: 11, borderRadius: 3, background: "color-mix(in srgb,var(--accent) 70%,var(--s3))" }} />
            <span style={{ width: 11, height: 11, borderRadius: 3, background: "var(--accent)" }} /> больше
          </div>
        </Card>
      </section>
    );
  }

  window.MK = window.MK || {};
  window.MK.Stats = Stats;
})();
