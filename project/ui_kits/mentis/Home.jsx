/* mentis UI kit — Home: hero, «Сеанс дня» CTA, the training config card,
   and the module catalog (Lucide icons). */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const { Button, Card, Chip, Segmented, Tile } = DS;
  const Icon = (p) => window.MK.Icon(p);

  const OPS_LOCAL = { add: "+", sub: "−", mul: "×", div: "÷" };
  const NAMES_LOCAL = { add: "Сложение", sub: "Вычитание", mul: "Умножение", div: "Деление" };

  function SessionCTA({ onStart }) {
    return (
      <div style={{
        display: "flex", alignItems: "center", gap: 16, width: "100%", maxWidth: 560,
        margin: "0 auto", padding: "16px 18px",
        background: "var(--accent-faint)", border: "1px solid var(--accent)",
        borderRadius: "var(--radius)",
      }}>
        <span style={{ width: 42, height: 42, borderRadius: 11, flex: "none", display: "grid", placeItems: "center", background: "var(--accent)", color: "#fff" }}>
          <Icon name="calendar-check" size={20} />
        </span>
        <div style={{ flex: 1, minWidth: 0, textAlign: "left" }}>
          <div style={{ fontWeight: 600, fontSize: "1.05rem", letterSpacing: "-.01em" }}>Сеанс дня</div>
          <div style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: 2 }}>
            5 минут адаптивной практики · <b className="tnum" style={{ color: "var(--text)", fontWeight: 600 }}>серия 4 дня</b>
          </div>
        </div>
        <Button size="sm" onClick={onStart}>Начать</Button>
      </div>
    );
  }

  function ConfigRow({ label, children }) {
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 10, alignItems: "center" }}>
        <div style={{ minWidth: 108, fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 500, color: "var(--faint)", letterSpacing: ".12em", textTransform: "uppercase" }}>{label}</div>
        <div style={{ flex: 1, minWidth: 220, display: "flex", gap: 10, flexWrap: "wrap" }}>{children}</div>
      </div>
    );
  }

  function DurRow({ value, onChange }) {
    const opts = [["30", "30с"], ["120", "2мин"], ["60", "60с"], ["300", "5мин"], ["0", "∞"]];
    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {opts.map(([v, l]) => {
          const on = String(value) === v;
          return (
            <button key={v} type="button" onClick={() => onChange(Number(v))} style={{
              padding: "10px 0", width: 64, textAlign: "center", borderRadius: 11,
              background: on ? "var(--accent-faint)" : "var(--s2)", fontFamily: "var(--font-mono)",
              border: `1px solid ${on ? "var(--accent)" : "var(--line)"}`,
              fontWeight: 500, fontSize: 14, color: on ? "var(--accent)" : "var(--muted)",
              cursor: "pointer", transition: "all var(--dur)",
            }}>{l}</button>
          );
        })}
      </div>
    );
  }

  const MODULES = [
    { group: "Техники счёта", items: [
      { id: "technique", icon: "x", title: "Приёмы счёта", sub: "×11, квадрат на 5, округление, крест-накрест", best: "рек. 24" },
      { id: "percents", icon: "percent", title: "Проценты и прикидка", sub: "Быстрая оценка долей и процентов" },
      { id: "ninecheck", icon: "badge-check", title: "Проверка девяткой", sub: "Поймай ошибку до ответа цифровым корнем" },
    ]},
    { group: "Память и внимание", items: [
      { id: "numspan", icon: "brain", title: "Числовой ряд", sub: "Цифры вперёд и наоборот — рабочая память", best: "рек. 8 цифр" },
      { id: "nback", icon: "layers", title: "N-back", sub: "Удержание потока в рабочей памяти" },
      { id: "schulte", icon: "grid-3x3", title: "Таблица Шульте", sub: "Скорость взгляда и периферия", best: "рек. 18.4с" },
      { id: "anzan", icon: "zap", title: "Флеш-анзан", sub: "Мгновенное сложение вспышек" },
    ]},
    { group: "Прогресс", items: [
      { id: "mastery", icon: "map", title: "Карта мастерства", sub: "Путь новичок → эксперт: что освоено и что дальше" },
    ]},
  ];

  function Home({ cfg, setCfg, onStart, onOpenModule }) {
    const set = (patch) => setCfg((c) => ({ ...c, ...patch }));
    const toggleOp = (k) => {
      const on = Object.values(cfg.ops).filter(Boolean).length;
      if (cfg.ops[k] && on <= 1) return;
      set({ ops: { ...cfg.ops, [k]: !cfg.ops[k] } });
    };
    return (
      <section>
        <div style={{ textAlign: "center", paddingTop: 8 }}>
          <h1 style={{ fontFamily: "var(--font-sans)", fontSize: "clamp(32px,6vw,50px)", fontWeight: 800, letterSpacing: "-.025em", lineHeight: 1.04, margin: 0 }}>
            Тренируй устный счёт
          </h1>
          <p style={{ color: "var(--muted)", marginTop: 12, fontSize: 16, lineHeight: 1.5, maxWidth: 560, marginLeft: "auto", marginRight: "auto" }}>
            Адаптивная сложность держит тебя в зоне ~85 % успеха — там, где мозг учится быстрее всего. Прогресс хранится локально.
          </p>
        </div>

        <div style={{ marginTop: 26 }}><SessionCTA onStart={onStart} /></div>

        <Card style={{ marginTop: 24, display: "grid", gap: 18 }}>
          <ConfigRow label="Режим">
            <Segmented value={cfg.mode} onChange={(v) => set({ mode: v })}
              options={[{ value: "adaptive", label: "Адаптив · поток" }, { value: "sprint", label: "Спринт · Zetamac" }]} />
          </ConfigRow>
          <ConfigRow label="Операции">
            {Object.keys(OPS_LOCAL).map((k) => (
              <Chip key={k} op={OPS_LOCAL[k]} on={cfg.ops[k]} onClick={() => toggleOp(k)}>{NAMES_LOCAL[k]}</Chip>
            ))}
          </ConfigRow>
          {cfg.mode === "sprint" && (
            <ConfigRow label="Сложность">
              <Segmented size="sm" value={cfg.preset} onChange={(v) => set({ preset: v })}
                options={[{ value: "easy", label: "Лёгкий" }, { value: "zetamac", label: "Базовый" }, { value: "hard", label: "Сложный" }]} />
            </ConfigRow>
          )}
          <ConfigRow label="Время">
            <DurRow value={cfg.duration} onChange={(v) => set({ duration: v })} />
          </ConfigRow>
          <Button size="lg" full onClick={onStart} style={{ marginTop: 8 }}>Начать тренировку ⏎</Button>
          <div style={{ textAlign: "center", fontSize: 14, color: "var(--muted)" }}>
            Лучший результат: <b className="tnum" style={{ color: "var(--accent)", fontWeight: 600 }}>47</b> верных
          </div>
        </Card>

        {MODULES.map((g) => (
          <div key={g.group}>
            <h2 style={{ fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 500, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", margin: "30px 0 14px" }}>{g.group}</h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(212px, 1fr))", gap: 14 }}>
              {g.items.map((m) => <Tile key={m.title} icon={<Icon name={m.icon} size={21} />} title={m.title} subtitle={m.sub} best={m.best} onClick={() => onOpenModule && onOpenModule(m.id)} />)}
            </div>
          </div>
        ))}
      </section>
    );
  }

  window.MK = window.MK || {};
  window.MK.Home = Home;
})();
