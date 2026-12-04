/* Рис. 11. Одно положение, три скорости, три разных будущих: планета вокруг Солнца.
   Единицы расчёта: астрономическая единица и год; тогда GM Солнца равно 4π². */
W.planet = (stage) => {
  const MU = 4 * Math.PI * Math.PI, KMS = 4.74047;         // 1 а. е./год = 4,74047 км/с
  const P = [
    { name: 'A', key: 's1', v: 29.78, ang: 90 },
    { name: 'B', key: 's2', v: 21, ang: 112 },
    { name: 'C', key: 's3', v: 34, ang: 78 },
  ];
  const XL = 3.3, XR = 2.0, YH = 2.1;
  let t = 0, scale = 100, sx = 0, sy = 0, vs = 3, since = 0;
  const X = (x) => sx + x * scale, Y = (y) => sy - y * scale;

  function orbit(p) {                             // кривая будущего движения по начальному состоянию (1, 0, vx, vy)
    const vx = p.v * Math.cos(p.ang * Math.PI / 180) / KMS, vy = p.v * Math.sin(p.ang * Math.PI / 180) / KMS;
    p.st = { x: 1, y: 0, vx, vy, dead: false };
    const hm = vy, ex = vy * hm / MU - 1, ey = -vx * hm / MU, e = Math.hypot(ex, ey), lat = hm * hm / MU, om = Math.atan2(ey, ex);
    const E = (vx * vx + vy * vy) / 2 - MU;
    p.segs = [];
    let seg = [];
    for (let i = 0; i <= 720; i++) {
      const th = i / 720 * TAU, d = 1 + e * Math.cos(th - om), r = lat / d;
      if (d > 0.015 && r < 14) seg.push([r * Math.cos(th), r * Math.sin(th)]);
      else if (seg.length) { p.segs.push(seg); seg = []; }
    }
    if (seg.length) p.segs.push(seg);
    if (E < 0) {
      const a = -MU / (2 * E), T = Math.pow(a, 1.5), rp = a * (1 - e);
      p.fate = rp < 0.0047 ? 'падает на Солнце' : `оборот за ${fmt(T, 2)} года`;
    } else p.fate = 'улетает навсегда';
  }
  function advance(s, dt) {                       // закон: много мелких шагов «скорость меняет положение, притяжение меняет скорость»
    let rem = dt, guard = 0;
    while (rem > 1e-9 && !s.dead && guard++ < 20000) {
      const r = Math.hypot(s.x, s.y);
      if (r < 0.012) { s.dead = true; return; }
      if (r > 60) return;
      const hh = Math.min(rem, 0.0008 * Math.pow(r, 1.5));      // около семи часов на расстоянии 1 а. е.
      let k = -MU / (r * r * r);
      s.vx += k * s.x * hh / 2; s.vy += k * s.y * hh / 2;
      s.x += s.vx * hh; s.y += s.vy * hh;
      const r2 = Math.hypot(s.x, s.y); k = -MU / (r2 * r2 * r2);
      s.vx += k * s.x * hh / 2; s.vy += k * s.y * hh / 2;
      rem -= hh;
    }
  }
  const V0 = [[29.78, 90], [21, 112], [34, 78]];   // исходные скорости планет: величина в км/с и направление в градусах
  function reset() { t = 0; P.forEach(orbit); table(); cv.redraw(); syncButtons(); }
  function syncButtons() {                        // кнопка возврата доступна, только когда есть что возвращать
    if (!toStart) return;
    toStart.disabled = t === 0;
    toV0.disabled = P.every((p, i) => Math.abs(p.v - V0[i][0]) < 1e-9 && Math.abs(p.ang - V0[i][1]) < 1e-9);
  }
  let toStart = null, toV0 = null;

  const cv = Canvas(stage, { ratio: 0.72, maxW: 720, minH: 290, maxH: 500, draw, resize: place, label: 'Солнце и три возможные орбиты планеты, начинающиеся в одной точке с разными скоростями' });
  const handles = P.map((p, i) => Handle(cv, `Скорость планеты ${p.name}. Тяните или двигайте стрелками`, (hx, hy) => {
    const vx = (hx - X(1)) / vs, vy = -(hy - Y(0)) / vs, v = clamp(Math.hypot(vx, vy), 4, 50);
    p.v = v; p.ang = Math.atan2(vy, vx) * 180 / Math.PI;
    reset(); place();
  }, { start() { tick.stop(); pb.sync(); } }));
  function place() {
    scale = Math.min(cv.w / (XL + XR), cv.h / (2 * YH));
    sx = (cv.w - (XL + XR) * scale) / 2 + XL * scale; sy = cv.h / 2; vs = scale * 0.028;
    P.forEach((p, i) => { const a = p.ang * Math.PI / 180; handles[i].place(X(1) + p.v * Math.cos(a) * vs, Y(0) - p.v * Math.sin(a) * vs); });
  }
  function draw(ctx, w, hh) {
    const c = Theme.c;
    ctx.lineWidth = 1; ctx.strokeStyle = c.soft;
    for (const R of [1, 2, 3]) { ctx.beginPath(); ctx.arc(X(0), Y(0), R * scale, 0, TAU); ctx.stroke(); }
    for (const p of P) {                          // орбиты
      ctx.strokeStyle = c[p.key]; ctx.lineWidth = 2; ctx.lineJoin = 'round';
      for (const sg of p.segs) { ctx.beginPath(); sg.forEach((q, i) => (i ? ctx.lineTo(X(q[0]), Y(q[1])) : ctx.moveTo(X(q[0]), Y(q[1])))); ctx.stroke(); }
    }
    for (const R of [1, 2, 3]) label(ctx, R + ' а. е.', X(-R) + 5, Y(0) - 5, { size: 11, color: c.muted, halo: c.paper });
    dot(ctx, X(0), Y(0), 8, c.amber, c.paper);
    label(ctx, 'Солнце', X(0), Y(0) - 14, { align: 'center', size: 11.5, color: c.ink, halo: c.paper });
    for (const p of P) {                          // стрелки скоростей
      const a = p.ang * Math.PI / 180, tx = X(1) + p.v * Math.cos(a) * vs, ty = Y(0) - p.v * Math.sin(a) * vs;
      ctx.strokeStyle = ctx.fillStyle = c[p.key]; ctx.lineWidth = 2.5;
      arrow(ctx, X(1), Y(0), tx - 7 * Math.cos(a), ty + 7 * Math.sin(a), 10);
      ctx.beginPath(); ctx.arc(tx, ty, 7, 0, TAU); ctx.fillStyle = c.paper; ctx.fill(); ctx.lineWidth = 2; ctx.stroke();   // кружок-ручка: за него тянут
      label(ctx, p.name, tx + 17 * Math.cos(a), ty - 17 * Math.sin(a) + 4, { align: 'center', size: 13, weight: 600, color: c.ink, halo: c.paper });
    }
    dot(ctx, X(1), Y(0), 3.5, c.ink, c.paper);
    if (t > 0) for (const p of P) if (!p.st.dead) dot(ctx, X(p.st.x), Y(p.st.y), 5.5, c[p.key], c.paper);
    label(ctx, `прошло ${fmt(t, 2)} года`, 10, 18, { size: 12.5, color: c.ink });
  }
  // таблица состояний
  const tb = h('tbody');
  stage.append(h('div', { class: 'tscroll', style: 'max-width:none;margin:12px 0 0' }, h('table', { class: 'tbl' },
    h('thead', {}, h('tr', {}, ['', 'x, а. е.', 'y, а. е.', 'скорость вдоль x, км/с', 'скорость вдоль y, км/с', 'что будет'].map((s) => h('th', { text: s })))), tb)));
  function table() {
    tb.textContent = '';
    for (const p of P) {
      const s = p.st;
      tb.append(h('tr', {}, h('td', {}, h('span', { class: 'legend', style: 'margin:0' }, h('span', {}, h('i', { style: `--c:var(--${p.key})` }), p.name))),
        h('td', { text: fmt(s.x, 2) }), h('td', { text: fmt(s.y, 2) }), h('td', { text: fmt(s.vx * KMS, 1) }), h('td', { text: fmt(s.vy * KMS, 1) }), h('td', { text: s.dead ? 'упала на Солнце' : p.fate })));
    }
  }
  const tick = Ticker(stage, (dt) => {
    const dty = dt / 3;                           // год за три секунды
    t += dty; since += dt;
    if (toStart.disabled) toStart.disabled = false;
    for (const p of P) advance(p.st, dty);
    if (since > 0.12) { since = 0; table(); }
    cv.redraw();
  });
  const pb = playBtn(tick);
  toStart = btn('Вернуть на старт', () => { tick.stop(); pb.sync(); reset(); });
  toStart.title = 'Планеты возвращаются в точку старта, отсчёт времени начинается заново. Скорости остаются такими, как их задали вы.';
  toV0 = btn('Вернуть исходные скорости', () => { tick.stop(); pb.sync(); V0.forEach((q, i) => { P[i].v = q[0]; P[i].ang = q[1]; }); reset(); place(); });
  toV0.title = 'Стрелки скоростей становятся такими, какими были вначале, и планеты возвращаются на старт.';
  stage.append(h('div', { class: 'controls' }, pb, toStart, toV0));
  reset();
};
