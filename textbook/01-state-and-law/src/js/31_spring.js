/* Грузик на пружине. Единицы: сантиметр и секунда; пружина и масса подобраны так, что k/m = 1 с⁻², период 2π ≈ 6,28 с. */

/* Рис. 12. Закон как правило для малого шага: чем мельче шаг, тем ближе ломаная к настоящей траектории */
W.euler = (stage) => {
  const NS = [16, 32, 64, 128, 256, 512, 1024, 2048, 4096], A = 10, LIM = 25;
  let idx = 1;
  const box = h('div', { style: 'flex:0 1 420px' }), side = h('div', { class: 'grow', style: 'display:grid;gap:12px;align-content:center' });
  stage.append(h('div', { class: 'row', style: 'align-items:center' }, box, side));
  const cv = Canvas(box, { ratio: 1, maxW: 420, draw, label: 'Плоскость состояний грузика: точная траектория — окружность, приближённая — ломаная из шагов' });
  const note = h('p', { class: 'note', 'aria-live': 'polite' });
  function steps(N) {
    const dt = TAU / N, pts = [[A, 0]];
    let x = A, v = 0;
    for (let i = 0; i < N; i++) { const xn = x + v * dt, vn = v - x * dt; x = xn; v = vn; pts.push([x, v]); }
    return { pts, dt };
  }
  function draw(ctx, w, hh) {
    const c = Theme.c, k = w / (2 * LIM), X = (x) => w / 2 + x * k, Y = (v) => hh / 2 - v * k, N = NS[idx], { pts } = steps(N);
    ctx.strokeStyle = c.soft; ctx.lineWidth = 1; ctx.beginPath();
    for (let g = -20; g <= 20; g += 10) { if (!g) continue; ctx.moveTo(X(g) + 0.5, 0); ctx.lineTo(X(g) + 0.5, hh); ctx.moveTo(0, Y(g) + 0.5); ctx.lineTo(w, Y(g) + 0.5); }
    ctx.stroke();
    ctx.strokeStyle = c.line; ctx.beginPath(); ctx.moveTo(0, Y(0) + 0.5); ctx.lineTo(w, Y(0) + 0.5); ctx.moveTo(X(0) + 0.5, 0); ctx.lineTo(X(0) + 0.5, hh); ctx.stroke();
    for (const g of [-20, 20]) { label(ctx, fmt(g, 0), X(g), Y(0) + 15, { align: 'center', size: 11, halo: c.paper }); label(ctx, fmt(g, 0), X(0) - 7, Y(g) + 4, { align: 'right', size: 11, halo: c.paper }); }   // подписи только у ±20: на ±10 их пересекала бы окружность
    label(ctx, 'по горизонтали: положение x, см', w - 6, hh - 8, { align: 'right', size: 11.5 });
    label(ctx, 'по вертикали: скорость v, см/с', 6, 14, { size: 11.5 });
    ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(X(0), Y(0), A * k, 0, TAU); ctx.stroke();      // точная траектория
    ctx.save(); ctx.beginPath(); ctx.rect(0, 0, w, hh); ctx.clip();
    ctx.strokeStyle = c.s1; ctx.lineWidth = 2; ctx.lineJoin = 'round'; ctx.beginPath();
    pts.forEach((p, i) => (i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1]))));
    ctx.stroke();
    if (N <= 64) for (const p of pts) dot(ctx, X(p[0]), Y(p[1]), 2.6, c.s1, c.paper);
    const e = pts[N];
    ctx.strokeStyle = c.ink; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(X(A), Y(0)); ctx.lineTo(X(e[0]), Y(e[1])); ctx.stroke();
    ctx.restore();
    dot(ctx, X(e[0]), Y(e[1]), 4.5, c.s1, c.paper);
    ctx.beginPath(); ctx.arc(X(A), Y(0), 5, 0, TAU); ctx.fillStyle = c.paper; ctx.fill(); ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.stroke();
    label(ctx, 'начало', X(A) + 8, Y(0) + 31, { size: 11.5, color: c.ink, halo: c.paper });
  }
  function show() {
    const N = NS[idx], { pts, dt } = steps(N), e = pts[N], miss = Math.hypot(e[0] - A, e[1]);
    note.innerHTML = `Один оборот разбит на <b>${group(N)}</b> шагов, шаг по времени <span class="num">Δt = ${fmt(dt, dt < 0.01 ? 4 : 3)} с</span>.<br>` +
      `Вернувшись после оборота, точка должна попасть в начало. Промах: <b>${fmt(miss, miss < 1 ? 2 : 1)} см</b>.`;
    cv.redraw();
  }
  side.append(note, h('div', { class: 'controls' }, range('euler-n', 'Шагов на оборот', { min: 0, max: NS.length - 1, value: idx }, (v) => { idx = v; show(); }, (v) => group(NS[v]))),
    h('div', { class: 'legend' }, h('span', {}, h('i', { style: '--c:var(--muted)' }), 'точная траектория'), h('span', {}, h('i', { style: '--c:var(--s1)' }), 'шаг за шагом')));
  show();
};

/* Рис. 13. Грузик на пружине и плоскость его состояний */
W.spring = (stage) => {
  const LIM = 14, TR = 86, BETA = 0.13;
  let beta = 0, t = 0, c0 = { x: 8, v: 0 }, k = 10;
  const rnd = mulberry(7), cloud = [];
  while (cloud.length < 150) { const a = rnd() * 2 - 1, b = rnd() * 2 - 1; if (a * a + b * b <= 1) cloud.push([a * 1.3, b * 1.3]); }
  function ev(x0, v0, tt) {                       // точное решение: без трения — поворот, с трением — затухающая спираль
    if (!beta) { const cs = Math.cos(tt), sn = Math.sin(tt); return [x0 * cs + v0 * sn, -x0 * sn + v0 * cs]; }
    const Om = Math.sqrt(1 - beta * beta), e = Math.exp(-beta * tt), S = (v0 + beta * x0) / Om, cs = Math.cos(Om * tt), sn = Math.sin(Om * tt);
    return [e * (x0 * cs + S * sn), e * ((-beta * x0 + Om * S) * cs + (-beta * S - Om * x0) * sn)];
  }
  const cv = Canvas(stage, { ratio: 1.17, maxW: 500, draw, resize: place, label: 'Сверху грузик на пружине, снизу плоскость состояний: положение по горизонтали, скорость по вертикали' });
  const X = (x) => cv.w / 2 + x * k, Y = (v) => TR + (cv.h - TR) / 2 - v * k;
  const hd = Handle(cv, 'Состояние грузика: положение и скорость. Тяните или двигайте стрелками', (hx, hy) => {
    const lim = LIM - 1.5, vl = (cv.h - TR) / 2 / k - 1.5;
    c0 = { x: clamp((hx - cv.w / 2) / k, -lim, lim), v: clamp(-(hy - TR - (cv.h - TR) / 2) / k, -vl, vl) };
    t = 0; place(); show();
  }, { start() { tick.stop(); pb.sync(); } });
  function place() { k = cv.w / (2 * LIM); const p = ev(c0.x, c0.v, t); hd.place(X(p[0]), Y(p[1])); }
  function curve(ctx, x0, v0) {                    // траектория через точку (x0, v0): вперёд и назад во времени
    ctx.beginPath();
    if (!beta) { ctx.arc(X(0), Y(0), Math.hypot(x0, v0) * k, 0, TAU); ctx.stroke(); return; }
    let first = true;
    for (let tt = -14; tt <= 46; tt += 0.05) {
      const p = ev(x0, v0, tt);
      if (Math.abs(p[0]) > LIM * 1.6 || Math.abs(p[1]) > LIM * 1.6) { first = true; continue; }
      if (first) { ctx.moveTo(X(p[0]), Y(p[1])); first = false; } else ctx.lineTo(X(p[0]), Y(p[1]));
    }
    ctx.stroke();
  }
  function draw(ctx, w, hh) {
    const c = Theme.c, cur = ev(c0.x, c0.v, t), y0 = 44;
    // грузик на пружине
    ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(0, y0 + 16.5); ctx.lineTo(w, y0 + 16.5); ctx.stroke();
    ctx.fillStyle = c.line; ctx.fillRect(0, y0 - 24, 6, 41);
    for (const g of [-10, -5, 0, 5, 10]) { ctx.beginPath(); ctx.moveTo(X(g) + 0.5, y0 + 17); ctx.lineTo(X(g) + 0.5, y0 + 22); ctx.stroke(); label(ctx, fmt(g, 0), X(g), y0 + 34, { align: 'center', size: 11 }); }
    const bx = X(cur[0]), bw = 40;
    ctx.strokeStyle = c.muted; ctx.lineWidth = 1.5; ctx.lineJoin = 'round'; ctx.beginPath();           // пружина
    const x1 = 6, x2 = bx - bw / 2, nz = 12; ctx.moveTo(x1, y0);
    for (let i = 0; i <= nz; i++) ctx.lineTo(x1 + (x2 - x1) * (i + 0.5) / (nz + 1), y0 + (i % 2 ? 7 : -7));
    ctx.lineTo(x2, y0); ctx.stroke();
    ctx.fillStyle = c.ink; ctx.fillRect(bx - bw / 2, y0 - 15, bw, 31);
    if (Math.abs(cur[1]) > 0.15) { ctx.strokeStyle = ctx.fillStyle = c.s1; ctx.lineWidth = 2.5; arrow(ctx, bx, y0 - 26, bx + cur[1] * k * 0.55, y0 - 26, 8); }
    // плоскость состояний
    ctx.save(); ctx.beginPath(); ctx.rect(0, TR, w, hh - TR); ctx.clip();
    ctx.fillStyle = c.bg; ctx.fillRect(0, TR, w, hh - TR);
    ctx.strokeStyle = c.soft; ctx.lineWidth = 1; ctx.beginPath();
    for (let g = -10; g <= 10; g += 5) { if (!g) continue; ctx.moveTo(X(g) + 0.5, TR); ctx.lineTo(X(g) + 0.5, hh); ctx.moveTo(0, Y(g) + 0.5); ctx.lineTo(w, Y(g) + 0.5); }
    ctx.stroke();
    ctx.strokeStyle = c.line; ctx.beginPath(); ctx.moveTo(0, Y(0) + 0.5); ctx.lineTo(w, Y(0) + 0.5); ctx.moveTo(X(0) + 0.5, TR); ctx.lineTo(X(0) + 0.5, hh); ctx.stroke();
    label(ctx, 'по горизонтали: положение x, см', w - 8, hh - 9, { align: 'right', size: 11.5 });
    label(ctx, 'по вертикали: скорость v, см/с', 8, TR + 16, { size: 11.5 });
    for (const g of [-10, -5, 5, 10]) label(ctx, fmt(g, 0), X(0) - 6, Y(g) + 4, { align: 'right', size: 11 });
    ctx.strokeStyle = c.line; ctx.lineWidth = 1.2;
    for (const r of beta ? [5.5, 12] : [2.5, 5, 7.5, 10, 12.5]) curve(ctx, r, 0);       // несколько траекторий для сравнения
    ctx.strokeStyle = c.s1; ctx.lineWidth = 1.6; curve(ctx, c0.x, c0.v);
    ctx.fillStyle = rgba(c.s1, 0.75);
    for (const q of cloud) { const p = ev(c0.x + q[0], c0.v + q[1], t); ctx.beginPath(); ctx.arc(X(p[0]), Y(p[1]), 1.7, 0, TAU); ctx.fill(); }
    ctx.restore();
    ctx.strokeStyle = c.soft; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(bx + 0.5, y0 + 17); ctx.lineTo(bx + 0.5, Y(cur[1])); ctx.stroke();
    ctx.beginPath(); ctx.arc(X(cur[0]), Y(cur[1]), 6, 0, TAU); ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.stroke();
    ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.strokeRect(0.75, TR + 0.75, w - 1.5, hh - TR - 1.5);
  }
  const note = h('p', { class: 'note', 'aria-live': 'off' });
  function show() {
    const p = ev(c0.x, c0.v, t), area = beta ? Math.exp(-2 * beta * t) * 100 : 100;
    note.innerHTML = `<span class="num">t = ${fmt(t, 1)} с</span>${NBSP}${NBSP} состояние: <span class="num">x = ${fmt(p[0], 1)} см, v = ${fmt(p[1], 1)} см/с</span><br>` +
      `Площадь облачка: <b>${fmt(area, area < 9.95 ? 1 : 0)} %</b> от начальной` + (beta && area < 1 ? '. Все состояния стали неразличимы.' : '');
    place(); cv.redraw();
  }
  const tick = Ticker(stage, (dt) => { t += dt; show(); });
  const pb = playBtn(tick);
  stage.append(note, h('div', { class: 'controls' }, pb, btn('В начало', () => { tick.stop(); pb.sync(); t = 0; show(); }),
    check('spring-fr', 'Трение', false, (on) => { beta = on ? BETA : 0; t = 0; show(); })));
  show();
};
