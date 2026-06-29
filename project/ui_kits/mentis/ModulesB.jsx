/* mentis UI kit — module screens B: «Числовой ряд», «Таблица Шульте»,
   «Флеш-анзан», «N-back». Register into window.MK.MODS. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const { Button, Segmented, Stat, Numpad } = DS;
  const S = window.MK._modShared;
  const { ExWrap, Lead, Pills, AnswerPad, rand } = S;

  function useTimers() {
    const ref = React.useRef([]);
    React.useEffect(() => () => ref.current.forEach(clearTimeout), []);
    const after = (fn, ms) => { const t = setTimeout(fn, ms); ref.current.push(t); return t; };
    const clearAll = () => { ref.current.forEach(clearTimeout); ref.current = []; };
    return { after, clearAll };
  }

  /* ====================== ЧИСЛОВОЙ РЯД ====================== */
  function NumberSpanModule() {
    const { after, clearAll } = useTimers();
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

    const runShow = (n) => {
      clearAll();
      const s = Array.from({ length: n }, () => rand(0, 9));
      setSeq(s); setVal(""); setMsg(null); setShown(""); setPhase("show");
      let i = 0;
      const step = () => {
        if (i >= s.length) { after(() => setPhase("input"), 200); return; }
        setShown(String(s[i])); i++;
        after(() => { setShown(""); after(step, 170); }, 760);
      };
      after(step, 350);
    };
    const begin = () => { setLen(3); span.current = 0; fails.current = 0; trials.current = 0; runShow(3); };
    const submit = () => {
      if (val === "") return;
      const want = dir === "fwd" ? seq.join("") : [...seq].reverse().join("");
      trials.current++;
      if (val === want) {
        span.current = Math.max(span.current, len); fails.current = 0; setMsg({ ok: true });
        after(() => { const nl = len + 1; setLen(nl); if (trials.current >= 14) setPhase("done"); else runShow(nl); }, 700);
      } else {
        fails.current++; setMsg({ ok: false, text: "✕ было " + want });
        after(() => {
          if (fails.current >= 2) { setPhase("done"); return; }
          const nl = Math.max(3, len - 1); setLen(nl); runShow(nl);
        }, 1300);
      }
    };

    if (phase === "intro") {
      return (
        <ExWrap>
          <Lead>Запомни ряд цифр, который вспыхнёт по одной, и введи его. <b style={{ color: "var(--text)" }}>Вперёд</b> — в том же порядке, <b style={{ color: "var(--text)" }}>наоборот</b> — задом наперёд. Ряд растёт, пока не ошибёшься дважды. Тренирует рабочую память.</Lead>
          <Segmented value={dir} onChange={setDir} options={[{ value: "fwd", label: "Вперёд →" }, { value: "back", label: "← Наоборот" }]} />
          <Button onClick={begin}>Старт</Button>
        </ExWrap>
      );
    }
    if (phase === "done") {
      return (
        <ExWrap>
          <div style={{ display: "flex", gap: 26 }}>
            <Stat size="lg" value={span.current} label="размах" tone="accent" />
            <Stat size="lg" value={dir === "fwd" ? "вперёд" : "наоборот"} label="режим" />
          </div>
          <Lead>Средний взрослый удерживает около 7 цифр вперёд и 5 наоборот. Тренируйся короткими подходами.</Lead>
          <Button onClick={begin}>Ещё раз</Button>
        </ExWrap>
      );
    }
    if (phase === "show") {
      return (
        <ExWrap>
          <Pills items={["размах " + len, dir === "fwd" ? "вперёд" : "наоборот"]} />
          <div className="tnum" style={{ fontSize: "clamp(64px,18vw,140px)", fontWeight: 600, lineHeight: 1, minHeight: "1.1em", letterSpacing: "0", fontFamily: "var(--font-mono)" }}>{shown}</div>
          <div style={{ color: "var(--faint)", fontSize: 14 }}>смотри…</div>
        </ExWrap>
      );
    }
    return (
      <ExWrap>
        <Pills items={["размах " + len, dir === "fwd" ? "вперёд" : "наоборот"]} />
        <div style={{ color: "var(--muted)", fontSize: 15 }}>Введи {dir === "fwd" ? "в том же порядке" : "задом наперёд"}:</div>
        <AnswerPad value={val} onChange={setVal} onSubmit={submit} msg={msg} />
      </ExWrap>
    );
  }

  /* ====================== ТАБЛИЦА ШУЛЬТЕ ====================== */
  function shuffle(n) { const a = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function SchulteModule() {
    const SIZE = 5, N = SIZE * SIZE;
    const [phase, setPhase] = React.useState("intro"); // intro | play | done
    const [cells, setCells] = React.useState([]);
    const [next, setNext] = React.useState(1);
    const [bad, setBad] = React.useState(null);
    const [elapsed, setElapsed] = React.useState(0);
    const startTs = React.useRef(0);
    const raf = React.useRef(null);

    const tick = () => { setElapsed((performance.now() - startTs.current) / 1000); raf.current = requestAnimationFrame(tick); };
    const begin = () => { setCells(shuffle(N)); setNext(1); setBad(null); setElapsed(0); setPhase("play"); startTs.current = performance.now(); cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(tick); };
    React.useEffect(() => () => cancelAnimationFrame(raf.current), []);
    const tap = (v) => {
      if (phase !== "play") return;
      if (v === next) {
        if (next >= N) { cancelAnimationFrame(raf.current); setElapsed((performance.now() - startTs.current) / 1000); setPhase("done"); }
        else setNext(next + 1);
      } else { setBad(v); setTimeout(() => setBad(null), 220); }
    };

    if (phase === "intro") {
      return (
        <ExWrap>
          <Lead>Находи числа по порядку — от 1 до {N} — как можно быстрее, удерживая взгляд в центре таблицы. Тренирует скорость взгляда и периферийное внимание.</Lead>
          <Button onClick={begin}>Старт</Button>
        </ExWrap>
      );
    }
    if (phase === "done") {
      return (
        <ExWrap>
          <Stat size="lg" value={elapsed.toFixed(1) + "с"} label="время" tone="accent" />
          <Lead>Хороший ориентир для 5×5 — около 25–30 секунд. Держи взгляд в центре: ищь периферией, а не бегай глазами.</Lead>
          <Button onClick={begin}>Ещё раз</Button>
        </ExWrap>
      );
    }
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, paddingTop: 8 }}>
        <div style={{ display: "flex", gap: 24, alignItems: "baseline" }}>
          <Stat value={elapsed.toFixed(1) + "с"} label="время" />
          <Stat value={(next - 1) + "/" + N} label="найдено" tone="accent" />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: `repeat(${SIZE}, 1fr)`, gap: 8, width: "min(440px, 92vw)" }}>
          {cells.map((v) => {
            const done = v < next;
            const isBad = bad === v;
            return (
              <button key={v} type="button" onClick={() => tap(v)} className="tnum" style={{
                aspectRatio: "1 / 1", display: "grid", placeItems: "center", borderRadius: 12,
                background: isBad ? "var(--bad)" : done ? "var(--accent-faint)" : "var(--s2)",
                border: `1px solid ${isBad ? "var(--bad)" : done ? "var(--accent)" : "var(--line)"}`,
                color: isBad ? "#fff" : done ? "var(--accent)" : "var(--text)",
                fontFamily: "var(--font-mono)", fontWeight: 500, fontSize: "clamp(16px,4.4vw,26px)",
                cursor: done ? "default" : "pointer", opacity: done ? 0.5 : 1,
                transition: "background var(--dur-fast), border-color var(--dur-fast), opacity var(--dur)",
              }}>{v}</button>
            );
          })}
        </div>
      </div>
    );
  }

  /* ====================== ФЛЕШ-АНЗАН ====================== */
  function AnzanModule() {
    const { after, clearAll } = useTimers();
    const [phase, setPhase] = React.useState("intro"); // intro | show | input | done
    const [terms, setTerms] = React.useState(5);
    const [flash, setFlash] = React.useState("");
    const [val, setVal] = React.useState("");
    const [msg, setMsg] = React.useState(null);
    const sum = React.useRef(0);

    const begin = () => {
      clearAll(); setVal(""); setMsg(null); setPhase("show");
      const nums = Array.from({ length: terms }, () => rand(2, 19));
      sum.current = nums.reduce((a, b) => a + b, 0);
      let i = 0;
      const step = () => {
        if (i >= nums.length) { after(() => setPhase("input"), 150); return; }
        setFlash(String(nums[i])); i++;
        after(() => { setFlash(""); after(step, 140); }, 640);
      };
      after(step, 300);
    };
    const submit = () => {
      if (val === "") return;
      setMsg(Number(val) === sum.current ? { ok: true } : { ok: false, text: "✕ сумма " + sum.current });
      after(() => setPhase("done"), 900);
    };

    if (phase === "intro") {
      return (
        <ExWrap>
          <Lead>Числа вспыхнут по одному — удерживай и складывай их в уме. В конце введи сумму. Тренирует скорость восприятия и устный счёт.</Lead>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span className="mentis-eyebrow">слагаемых</span>
            <Segmented size="sm" value={String(terms)} onChange={(v) => setTerms(Number(v))} options={[{ value: "4", label: "4" }, { value: "5", label: "5" }, { value: "6", label: "6" }]} />
          </div>
          <Button onClick={begin}>Старт</Button>
        </ExWrap>
      );
    }
    if (phase === "show") {
      return (
        <ExWrap>
          <Pills items={[terms + " слагаемых"]} />
          <div className="tnum" style={{ fontSize: "clamp(64px,18vw,140px)", fontWeight: 600, lineHeight: 1, minHeight: "1.1em", color: "var(--accent)", fontFamily: "var(--font-mono)" }}>{flash}</div>
          <div style={{ color: "var(--faint)", fontSize: 14 }}>складывай…</div>
        </ExWrap>
      );
    }
    if (phase === "done") {
      return (
        <ExWrap>
          <div style={{ fontSize: 17, fontWeight: 600, color: msg && msg.ok ? "var(--good)" : "var(--bad)" }}>
            {msg && msg.ok ? "✓ Верно" : (msg ? msg.text : "")}
          </div>
          <Stat size="lg" value={sum.current} label="сумма" tone="accent" />
          <Button onClick={begin}>Ещё раз</Button>
        </ExWrap>
      );
    }
    return (
      <ExWrap>
        <div style={{ color: "var(--muted)", fontSize: 15 }}>Сумма ряда?</div>
        <AnswerPad value={val} onChange={setVal} onSubmit={submit} msg={msg} />
      </ExWrap>
    );
  }

  /* ====================== N-BACK ====================== */
  /* Faithful to the app: the digit rides INSIDE the lit 3×3 cell so position
     and number read as ONE stimulus (dual). Warm-up gates the first N. */
  function NBackModule() {
    const { after, clearAll } = useTimers();
    const N = 2, LEN = 18;
    const [phase, setPhase] = React.useState("intro"); // intro | run | done
    const [mode, setMode] = React.useState("dual");    // dual | pos | num
    const [lit, setLit] = React.useState(-1);          // lit cell index (-1 none)
    const [digit, setDigit] = React.useState("");
    const [count, setCount] = React.useState(0);
    const [warming, setWarming] = React.useState(false);
    const [flash, setFlash] = React.useState({ pos: null, num: null });
    const posSeq = React.useRef([]), numSeq = React.useRef([]);
    const pos = React.useRef(0);
    const responded = React.useRef({ pos: false, num: false });
    const rec = React.useRef({ pos: { hit: 0, fa: 0, targets: 0 }, num: { hit: 0, fa: 0, targets: 0 } });

    const usesPos = mode === "dual" || mode === "pos";
    const usesNum = mode === "dual" || mode === "num";

    const begin = () => {
      clearAll();
      const ps = [], ns = [];
      for (let i = 0; i < LEN; i++) {
        let p, n;
        if (i >= N && usesPos && Math.random() < 0.3) p = ps[i - N];
        else { p = rand(0, 8); if (i >= N && usesPos && p === ps[i - N]) p = (p + 1 + rand(0, 7)) % 9; }
        if (i >= N && usesNum && Math.random() < 0.3) n = ns[i - N];
        else { n = rand(1, 9); if (i >= N && usesNum && n === ns[i - N]) n = (n % 9) + 1; }
        ps.push(p); ns.push(n);
      }
      posSeq.current = ps; numSeq.current = ns; pos.current = 0;
      rec.current = { pos: { hit: 0, fa: 0, targets: 0 }, num: { hit: 0, fa: 0, targets: 0 } };
      setCount(0); setLit(-1); setDigit(""); setFlash({ pos: null, num: null });
      setPhase("run"); after(step, 650);
    };

    const step = () => {
      const i = pos.current;
      if (i >= LEN) { setPhase("done"); return; }
      responded.current = { pos: false, num: false };
      setFlash({ pos: null, num: null });
      setCount(i + 1);
      const warm = i < N; setWarming(warm);
      if (!warm) {
        if (usesPos && posSeq.current[i] === posSeq.current[i - N]) rec.current.pos.targets++;
        if (usesNum && numSeq.current[i] === numSeq.current[i - N]) rec.current.num.targets++;
      }
      if (usesPos) setLit(posSeq.current[i]);
      setDigit(usesNum ? String(numSeq.current[i]) : "");
      after(() => { setLit(-1); setDigit(""); }, 720);           // clear visual
      after(() => { pos.current = i + 1; step(); }, 1600);       // advance at SOA
    };

    const respondPos = () => {
      if (phase !== "run" || warming || responded.current.pos) return;
      responded.current.pos = true;
      const i = pos.current;
      const isT = posSeq.current[i] === posSeq.current[i - N];
      if (isT) rec.current.pos.hit++; else rec.current.pos.fa++;
      setFlash((f) => ({ ...f, pos: isT }));
    };
    const respondNum = () => {
      if (phase !== "run" || warming || responded.current.num) return;
      responded.current.num = true;
      const i = pos.current;
      const isT = numSeq.current[i] === numSeq.current[i - N];
      if (isT) rec.current.num.hit++; else rec.current.num.fa++;
      setFlash((f) => ({ ...f, num: isT }));
    };

    React.useEffect(() => {
      if (phase !== "run") return;
      const onKey = (e) => {
        const k = (e.key || "").toLowerCase();
        if (usesPos && (k === "a" || k === "ф")) { e.preventDefault(); respondPos(); }
        else if (usesNum && (k === "l" || k === "д")) { e.preventDefault(); respondNum(); }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [phase, mode, warming]);

    if (phase === "intro") {
      return (
        <ExWrap>
          <Lead>Цифры вспыхивают в клетках одна за другой. Жми кнопку, когда текущий стимул <b style={{ color: "var(--text)" }}>повторяет тот, что был {N} шага назад</b>. Тренирует рабочую память.</Lead>
          <Segmented value={mode} onChange={setMode} options={[{ value: "dual", label: "Дуальный" }, { value: "pos", label: "Только позиция" }, { value: "num", label: "Только цифра" }]} />
          <div style={{ color: "var(--faint)", fontSize: 13 }}><b>Позиция</b> (A) — совпала клетка; <b>Цифра</b> (L) — совпала цифра.</div>
          <Button onClick={begin}>Старт · {N}-back</Button>
        </ExWrap>
      );
    }
    if (phase === "done") {
      const accOf = (r) => (r.targets ? Math.round((r.hit / r.targets) * 100) : 100);
      const parts = [];
      if (usesPos) parts.push(accOf(rec.current.pos));
      if (usesNum) parts.push(accOf(rec.current.num));
      const acc = Math.round(parts.reduce((a, b) => a + b, 0) / parts.length);
      const fa = rec.current.pos.fa + rec.current.num.fa;
      return (
        <ExWrap>
          <div style={{ display: "flex", gap: 22 }}>
            <Stat size="lg" value={acc + "%"} label="попадания" tone={acc >= 70 ? "good" : "default"} />
            <Stat size="lg" value={fa} label="ложные" tone={fa > 2 ? "bad" : "default"} />
          </div>
          <Lead>Цель — высокий процент попаданий при минимуме ложных нажатий. Начни с 2-back и наращивай.</Lead>
          <Button onClick={begin}>Ещё раз</Button>
        </ExWrap>
      );
    }
    // run
    const respBtn = (label, key, on, isPos) => (
      <Button variant="ghost" onClick={isPos ? respondPos : respondNum}
        style={{
          minWidth: 150,
          opacity: warming ? 0.45 : 1, pointerEvents: warming ? "none" : "auto",
          borderColor: on === true ? "var(--good)" : on === false ? "var(--bad)" : undefined,
          color: on === true ? "var(--good)" : on === false ? "var(--bad)" : undefined,
        }}>
        {label}<span style={{ color: "var(--faint)", fontSize: 12, marginLeft: 6, fontFamily: "var(--font-mono)" }}>{key}</span>
      </Button>
    );
    return (
      <ExWrap>
        <Pills items={[N + "-back", "стимул " + count + "/" + LEN]} />
        {usesPos ? (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10, width: "min(330px, 80vw)" }}>
            {Array.from({ length: 9 }).map((_, i) => {
              const on = lit === i;
              return (
                <div key={i} style={{
                  aspectRatio: "1 / 1", display: "grid", placeItems: "center", borderRadius: 14,
                  background: on ? "var(--accent-soft)" : "var(--s2)",
                  border: `1px solid ${on ? "var(--accent)" : "var(--line)"}`,
                  boxShadow: on ? "0 0 0 2px var(--accent) inset, 0 0 22px var(--accent-soft)" : "none",
                  transition: "background var(--dur-fast), box-shadow var(--dur-fast)",
                }}>
                  <span className="tnum" style={{ fontFamily: "var(--font-mono)", fontWeight: 700, fontSize: "clamp(30px,7vw,46px)", color: "var(--text)" }}>
                    {on && usesNum ? digit : ""}
                  </span>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="tnum" style={{ fontSize: "clamp(72px,20vw,150px)", fontWeight: 600, lineHeight: 1, minHeight: "1.1em", fontFamily: "var(--font-mono)" }}>{digit}</div>
        )}
        <div style={{ display: "flex", gap: 10, justifyContent: "center", flexWrap: "wrap" }}>
          {usesPos && respBtn("Позиция", "A", flash.pos, true)}
          {usesNum && respBtn("Цифра", "L", flash.num, false)}
        </div>
        <div style={{ minHeight: 18, color: "var(--faint)", fontSize: 12.5 }}>
          {warming ? "Запоминай — отвечать с " + (N + 1) + "-го стимула" : ""}
        </div>
      </ExWrap>
    );
  }

  /* ---------- register ---------- */
  window.MK = window.MK || {};
  window.MK.MODS = window.MK.MODS || {};
  Object.assign(window.MK.MODS, {
    numspan: { title: "Числовой ряд", Component: NumberSpanModule },
    schulte: { title: "Таблица Шульте", Component: SchulteModule },
    anzan: { title: "Флеш-анзан", Component: AnzanModule },
    nback: { title: "N-back", Component: NBackModule },
  });
})();
