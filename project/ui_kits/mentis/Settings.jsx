/* mentis UI kit — Settings: theme, behaviour toggles, the "On mistake"
   segmented control, and the data row. Each row carries a Lucide icon chip. */
(function () {
  const DS = window.MentisDesignSystem_065cba;
  const { Card, Toggle, Segmented, Button } = DS;
  const Icon = (p) => window.MK.Icon(p);

  function Row({ icon, title, desc, children, last }) {
    return (
      <div style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 0", borderBottom: last ? "none" : "1px solid var(--line)" }}>
        <span style={{ width: 38, height: 38, flex: "none", borderRadius: 10, display: "grid", placeItems: "center", background: "var(--accent-faint)", color: "var(--accent)" }}>
          <Icon name={icon} size={18} />
        </span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: 600, fontSize: 15, letterSpacing: "-.01em" }}>{title}</div>
          <div style={{ color: "var(--faint)", fontSize: 13, marginTop: 2, maxWidth: 420, lineHeight: 1.45 }}>{desc}</div>
        </div>
        <div style={{ flex: "none" }}>{children}</div>
      </div>
    );
  }

  const sectionStyle = { fontFamily: "var(--font-mono)", fontSize: 11, fontWeight: 500, letterSpacing: ".14em", textTransform: "uppercase", color: "var(--faint)", margin: "0 0 14px 2px" };

  function Settings({ cfg, setCfg, theme, setTheme }) {
    const set = (patch) => setCfg((c) => ({ ...c, ...patch }));
    return (
      <section style={{ maxWidth: 680, margin: "0 auto" }}>
        <h2 style={sectionStyle}>Интерфейс</h2>
        <Card style={{ padding: "6px 22px" }}>
          <Row icon="palette" title="Тема" desc="Тёмная для фокуса, светлая для дневного света">
            <Segmented size="sm" value={theme} onChange={setTheme}
              options={[{ value: "dark", label: "Тёмная" }, { value: "light", label: "Светлая" }]} />
          </Row>
          <Row icon="volume-2" title="Звук" desc="Тихие сигналы верно / неверно">
            <Toggle on={cfg.sound} onChange={(v) => set({ sound: v })} />
          </Row>
          <Row icon="fast-forward" title="Авто-переход" desc="Верный ответ сам открывает следующую задачу">
            <Toggle on={cfg.autoAdvance} onChange={(v) => set({ autoAdvance: v })} />
          </Row>
          <Row icon="moon-star" title="Спокойный счёт" desc="Без обратного отсчёта и давления — для спокойной практики" last>
            <Toggle on={cfg.calm} onChange={(v) => set({ calm: v })} />
          </Row>
        </Card>

        <h2 style={{ ...sectionStyle, marginTop: 26 }}>Обучение</h2>
        <Card style={{ padding: "6px 22px" }}>
          <Row icon="graduation-cap" title="При ошибке"
            desc="Учить — интерактивный разбор приёма · Кратко — подсказать · Отметить — только зафиксировать" last>
            <Segmented size="sm" value={cfg.teach} onChange={(v) => set({ teach: v })}
              options={[{ value: "interactive", label: "Учить" }, { value: "brief", label: "Кратко" }, { value: "mark", label: "Отметить" }]} />
          </Row>
        </Card>

        <h2 style={{ ...sectionStyle, marginTop: 26 }}>Данные</h2>
        <Card>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <Button variant="ghost" size="sm">Экспорт прогресса</Button>
            <Button variant="ghost" size="sm">Импорт</Button>
            <Button variant="ghost" size="sm" style={{ color: "var(--bad)" }}>Сбросить всё</Button>
          </div>
        </Card>

        <div style={{ color: "var(--faint)", fontSize: 12.5, lineHeight: 1.6, marginTop: 22, textAlign: "center", maxWidth: 600, marginLeft: "auto", marginRight: "auto" }}>
          Честно о «прокачке мозга»: тренажёр реально улучшает навык счёта. Рост общего IQ «играми для мозга» наука не подтверждает — и мы этого не обещаем.
        </div>
      </section>
    );
  }

  window.MK = window.MK || {};
  window.MK.Settings = Settings;
})();
