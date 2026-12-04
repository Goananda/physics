/* Рисунки с бильярдом: отражение от выпуклой стенки, рост ошибки, сохранение скорости. */

/* Рис. 15. Выпуклая стенка разводит соседние траектории */
W.mirror = (stage) => {
  const box = h('div', { style: 'display:flex;justify-content:center' });
  stage.append(box);
  function build() {
    const w = Math.min(box.clientWidth, 520);
    if (w <= 0) return;
    const s = w / 520, H = Math.round(262 * s), C = { x: 260 * s, y: 250 * s }, R = 118 * s, off = 30 * s, L = 150 * s;
    box.textContent = '';
    const svg = sv('svg', { class: 'gs', width: w, height: H, viewBox: `0 0 ${w} ${H}`, style: 'overflow:hidden', role: 'img', 'aria-label': 'Два соседних шарика летят параллельно, ударяются о круглую стенку и после отражения расходятся под углом' });
    svg.append(sv('circle', { cx: C.x, cy: C.y, r: R, fill: 'var(--soft)', stroke: 'var(--ink)', 'stroke-width': 2 }));
    const ang = Math.asin(off / R);                                        // наклон перпендикуляра в точке удара
    const T = (x, y, t, anchor) => sv('text', { class: 'lab', x, y, style: `fill:var(--ink);text-anchor:${anchor || 'middle'}` }, t);
    for (const sg of [-1, 1]) {
      const hx = C.x + sg * off, hy = C.y - Math.sqrt(R * R - off * off), nx = sg * Math.sin(ang), ny = -Math.cos(ang);
      const rx = sg * Math.sin(2 * ang), ry = -Math.cos(2 * ang);
      svg.append(sv('line', { x1: C.x, y1: C.y, x2: hx + nx * 58 * s, y2: hy + ny * 58 * s, stroke: 'var(--muted)', 'stroke-width': 1 }));
      const a = GEO.quad({ x: hx, y: 10 * s }, { x: hx, y: hy }, 0, 0, { x: hx, y: (10 * s + hy) / 2 });
      const b = GEO.quad({ x: hx, y: hy }, { x: hx + rx * L, y: hy + ry * L }, 0, 0, { x: hx + rx * L / 2, y: hy + ry * L / 2 });
      svg.append(sv('g', { class: 'ed' }, sv('path', { d: a.d }), sv('polygon', { points: a.tri })), sv('g', { class: 'ed' }, sv('path', { d: b.d }), sv('polygon', { points: b.tri })));
    }
    const r0 = 34 * s;
    svg.append(sv('path', { d: `M${(C.x - r0 * Math.sin(ang)).toFixed(1)},${(C.y - r0 * Math.cos(ang)).toFixed(1)}A${r0},${r0} 0 0 1 ${(C.x + r0 * Math.sin(ang)).toFixed(1)},${(C.y - r0 * Math.cos(ang)).toFixed(1)}`, fill: 'none', stroke: 'var(--muted)', 'stroke-width': 1 }),
      T(C.x, C.y - r0 - 6, 'α'), T(C.x, 24 * s + 4, 'd'),
      sv('line', { x1: C.x - off + 4, x2: C.x + off - 4, y1: 30 * s + 4, y2: 30 * s + 4, stroke: 'var(--muted)', 'stroke-width': 1 }),
      T(C.x - off - L * Math.sin(2 * ang) - 12, 30 * s + 10, 'до удара', 'end'), T(C.x - off - L * Math.sin(2 * ang) - 12, 30 * s + 25, 'летят рядом,', 'end'), T(C.x - off - L * Math.sin(2 * ang) - 12, 30 * s + 40, 'на расстоянии d', 'end'),
      T(C.x + off + L * Math.sin(2 * ang) + 12, 30 * s + 10, 'после удара', 'start'), T(C.x + off + L * Math.sin(2 * ang) + 12, 30 * s + 25, 'расходятся', 'start'), T(C.x + off + L * Math.sin(2 * ang) + 12, 30 * s + 40, 'под углом 2α', 'start'),
      T(C.x + 26 * s, C.y - 46 * s, 'перпендикуляры', 'start'), T(C.x + 26 * s, C.y - 46 * s + 15, 'к стенке', 'start'));
    box.append(svg);
  }
  new ResizeObserver(build).observe(box);
  build();
};

function drawTable(ctx, w, hh, obst, o) {         // стол 2 × 1 м с бортами и (возможно) преградой
  const c = Theme.c, m = 4, k = Math.min((w - 2 * m) / Bil.W, (hh - 2 * m) / Bil.H), mx = (w - Bil.W * k) / 2, my = (hh - Bil.H * k) / 2;
  const X = (x) => mx + x * k, Y = (y) => my + (Bil.H - y) * k;
  ctx.fillStyle = c.bg; ctx.fillRect(mx, my, Bil.W * k, Bil.H * k);
  if (obst) { ctx.beginPath(); ctx.arc(X(Bil.cx), Y(Bil.cy), Bil.R * k, 0, TAU); ctx.fillStyle = c.line; ctx.fill(); ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.stroke(); }
  if (o.trails) for (const tr of o.trails) {
    ctx.strokeStyle = tr.color; ctx.lineWidth = 1.2; ctx.lineJoin = 'round'; ctx.beginPath();
    tr.pts.forEach((p, i) => (i ? ctx.lineTo(X(p[0]), Y(p[1])) : ctx.moveTo(X(p[0]), Y(p[1]))));
    ctx.stroke();
  }
  ctx.fillStyle = rgba(o.color, 0.8);
  for (const b of o.balls) { ctx.beginPath(); ctx.arc(X(b.x), Y(b.y), o.r || 2, 0, TAU); ctx.fill(); }
  ctx.strokeStyle = c.ink; ctx.lineWidth = 2.5; ctx.strokeRect(mx, my, Bil.W * k, Bil.H * k);
  return { X, Y, k };
}

/* Рис. 16. Бильярд: как растёт крошечное различие в начальном направлении */
W.billiard = (stage) => {
  const X0 = 0.25, Y0 = 0.3, A0 = 0.42, T = 30, STEP = 0.05, NB = 200, SPEED = 1.2;
  let obst = true, dexp = 6, t = 0, dir = 1, balls = [], cur = { on: [], off: [] }, turned = 0, msg = '', trA = [], trB = [], hover = null;
  const cv = Canvas(stage, { ratio: 0.5, maxW: 680, draw, label: 'Бильярдный стол с шариками, вид сверху' });
  function init() {
    const d = Math.pow(10, -dexp);
    balls = Array.from({ length: NB }, (_, i) => Bil.ball(X0, Y0, A0 + d * i / (NB - 1)));
    t = 0; dir = 1; turned = 0; msg = ''; trA = [[X0, Y0]]; trB = [[X0, Y0]];
  }
  function compute() { const d = Math.pow(10, -dexp); cur = { on: Bil.curve(X0, Y0, A0, d, true, T, STEP), off: Bil.curve(X0, Y0, A0, d, false, T, STEP) }; }
  function draw(ctx, w, hh) {
    const c = Theme.c, A = balls[0], B = balls[NB - 1];
    const g = drawTable(ctx, w, hh, obst, { balls, color: obst ? c.s1 : c.s2, trails: [{ pts: trB, color: c.muted }, { pts: trA, color: c.ink }] });
    ctx.beginPath(); ctx.arc(g.X(B.x), g.Y(B.y), 5, 0, TAU); ctx.fillStyle = c.paper; ctx.fill(); ctx.strokeStyle = c.ink; ctx.lineWidth = 2; ctx.stroke();
    dot(ctx, g.X(A.x), g.Y(A.y), 4.5, c.ink, c.paper);
    const far = Math.hypot(A.x - B.x, A.y - B.y) * g.k > 26;
    label(ctx, far ? 'A' : 'A и B', g.X(A.x) + 9, g.Y(A.y) - 8, { size: 12.5, weight: 600, color: c.ink, halo: c.bg });
    if (far) label(ctx, 'B', g.X(B.x) + 9, g.Y(B.y) - 8, { size: 12.5, weight: 600, color: c.ink, halo: c.bg });
  }
  const note = h('p', { class: 'note', 'aria-live': 'off' });
  function show() {
    const A = balls[0], B = balls[NB - 1], d = Math.hypot(A.x - B.x, A.y - B.y);
    note.innerHTML = `<span class="num">t = ${fmt(t, 1)} с</span>${NBSP}${NBSP} между шариками A и B сейчас <b>${t === 0 ? '0' : fmtLen(d)}</b>` + (dir < 0 ? ' <span class="mu">(время идёт назад)</span>' : '') + (msg ? '<br>' + msg : '');
    cv.redraw(); cursor();
  }
  const tick = Ticker(stage, (dtr) => {
    let dts = dtr * SPEED, stop = false;
    if (dir > 0 && t + dts >= T) { dts = T - t; stop = true; }
    if (dir < 0 && t - dts <= 0) { dts = t; stop = true; }
    for (const b of balls) Bil.advance(b, dts, obst);
    t += dir * dts;
    const A = balls[0], B = balls[NB - 1];
    trA.push([A.x, A.y]); trB.push([B.x, B.y]);
    if (trA.length > 70) { trA.shift(); trB.shift(); }
    if (stop) {
      tick.stop(); pb.sync();
      if (dir < 0) {
        t = 0;
        const miss = Math.max(...balls.map((b) => Math.hypot(b.x - X0, b.y - Y0)));
        msg = miss < 2e-3 ? `<b>Все ${NB} шариков вернулись в исходную точку.</b> Закон обратим: ничего не было забыто.`
          : `Шарики не собрались: промах до ${fmtLen(miss)}. За ${fmt(turned, 0)} с успели вырасти ошибки округления самого компьютера, который хранит числа с 16 значащими цифрами.`;
      } else msg = 'Дальше график не продолжается.';
    }
    show();
  });
  const pb = playBtn(tick);
  function restart() { tick.stop(); pb.sync(); init(); compute(); chart(); show(); }
  // ---- график ----
  const SER = [{ key: 'on', name: 'стол с круглой преградой', col: 's1' }, { key: 'off', name: 'пустой стол', col: 's2' }];
  const cbox = h('div', { class: 'chart' }), tip = h('div', { class: 'tip', hidden: true }), tv = h('details', { class: 'tv' });
  const LO = -10, HI = 1.4, ML = 50, MR = 14, MT = 22, MB = 32, CH = 250;
  let cw = 0, gcur = null, gdots = [], gcross = null, svgEl = null;
  const xs = (tt) => ML + tt / T * (cw - ML - MR), ys = (d) => MT + (HI - clamp(Math.log10(Math.max(d, 1e-12)), LO, HI)) / (HI - LO) * (CH - MT - MB);
  function chart() {
    cw = cbox.clientWidth;
    if (cw <= 0) return;
    cbox.textContent = '';
    const svg = sv('svg', { width: cw, height: CH, viewBox: `0 0 ${cw} ${CH}`, role: 'img', tabindex: 0, 'aria-label': 'График: расстояние между шариками A и B в зависимости от времени; на вертикальной шкале равные отрезки означают увеличение в одно и то же число раз. Значения приведены в таблице под графиком.' });
    svgEl = svg;
    for (let e = -9; e <= 0; e++) svg.append(sv('line', { class: 'grid', x1: ML, x2: cw - MR, y1: ys(Math.pow(10, e)) + 0.5, y2: ys(Math.pow(10, e)) + 0.5 }));
    [[-9, '1 нм'], [-6, '1 мкм'], [-3, '1 мм'], [0, '1 м']].forEach(([e, s]) => svg.append(sv('text', { x: ML - 7, y: ys(Math.pow(10, e)) + 4, 'text-anchor': 'end' }, s)));
    for (let tt = 0; tt <= T; tt += 5) svg.append(sv('text', { x: xs(tt), y: CH - MB + 16, 'text-anchor': 'middle' }, String(tt)));
    svg.append(sv('line', { class: 'axis', x1: ML, x2: cw - MR, y1: CH - MB + 0.5, y2: CH - MB + 0.5 }),
      sv('text', { x: cw - MR, y: CH - 3, 'text-anchor': 'end' }, 'время, с'), sv('text', { class: 't', x: ML, y: 12 }, 'Расстояние между шариками A и B'));
    for (const S of SER) {
      const a = cur[S.key];
      let d = '';
      for (let i = 1; i < a.length; i++) d += (i === 1 ? 'M' : 'L') + xs(i * STEP).toFixed(1) + ',' + ys(a[i]).toFixed(1);
      svg.append(sv('path', { class: 'ln', d, stroke: `var(--${S.col})` }));
      const ye = ys(a[a.length - 1]);
      svg.append(sv('text', { class: 't', x: cw - MR - 4, y: S.key === 'on' ? ys(9) : ye - 8, 'text-anchor': 'end' }, S.key === 'on' ? 'с преградой' : 'пустой стол'));
    }
    gcross = sv('line', { class: 'cross', y1: MT, y2: CH - MB, visibility: 'hidden' });
    gcur = sv('line', { class: 'cur', y1: MT, y2: CH - MB });
    gdots = SER.map((S) => sv('circle', { class: 'dot', r: 4.5, fill: `var(--${S.col})` }));
    svg.append(gcross, gcur, ...gdots);
    cbox.append(svg, tip);
    const at = (e) => { const r = svg.getBoundingClientRect(); return clamp((e.clientX - r.left - ML) / (cw - ML - MR) * T, 0, T); };
    svg.addEventListener('pointermove', (e) => setHover(at(e)));
    svg.addEventListener('pointerleave', () => setHover(null));
    svg.addEventListener('blur', () => setHover(null));
    svg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); setHover(clamp((hover == null ? t : hover) + (e.key === 'ArrowRight' ? 0.5 : -0.5), 0, T)); } });
    // таблица значений
    tv.textContent = '';
    const rows = [];
    for (let tt = 0; tt <= T; tt += 3) { const i = Math.round(tt / STEP); rows.push(h('tr', {}, h('td', { text: String(tt) }), h('td', { text: tt ? fmtLen(cur.on[i]) : '0' }), h('td', { text: tt ? fmtLen(cur.off[i]) : '0' }))); }
    tv.append(h('summary', { text: 'Те же значения таблицей' }), h('table', { class: 'tbl' }, h('thead', {}, h('tr', {}, ['время, с', 'с преградой', 'пустой стол'].map((s) => h('th', { text: s })))), h('tbody', {}, rows)));
    cursor();
  }
  function cursor() {
    if (!gcur) return;
    const i = clamp(Math.round(t / STEP), 0, cur.on.length - 1), x = xs(t);
    gcur.setAttribute('x1', x); gcur.setAttribute('x2', x);
    SER.forEach((S, q) => { gdots[q].setAttribute('cx', x); gdots[q].setAttribute('cy', ys(cur[S.key][Math.max(i, 1)])); gdots[q].setAttribute('visibility', i < 1 ? 'hidden' : 'visible'); });
  }
  function setHover(tt) {
    hover = tt;
    if (tt == null || !gcross) { tip.hidden = true; if (gcross) gcross.setAttribute('visibility', 'hidden'); return; }
    const i = clamp(Math.round(tt / STEP), 1, cur.on.length - 1), x = xs(i * STEP);
    gcross.setAttribute('x1', x); gcross.setAttribute('x2', x); gcross.setAttribute('visibility', 'visible');
    tip.textContent = '';
    tip.append(h('div', { text: `t = ${fmt(i * STEP, 1)} с` }), ...SER.map((S) => h('div', {}, h('i', { style: `--c:var(--${S.col})` }), h('b', { text: fmtLen(cur[S.key][i]) }), ' ' + S.name)));
    tip.hidden = false;
    const tw = tip.offsetWidth;
    let L = x + 12;
    if (L + tw > cw) L = x - 12 - tw;
    tip.style.left = Math.max(0, L) + 'px';
    tip.style.top = MT + 26 + 'px';
  }
  new ResizeObserver(() => { if (cbox.clientWidth !== cw) chart(); }).observe(cbox);
  stage.append(note, h('div', { class: 'controls' },
    seg('Стол', [{ value: 1, label: 'С преградой' }, { value: 0, label: 'Пустой стол' }], 1, (v) => { obst = !!v; restart(); }),
    pb, btn('Обратить скорости', () => { if (t <= 0) return; for (const b of balls) { b.vx = -b.vx; b.vy = -b.vy; } if (dir > 0) turned = t; dir = -dir; msg = ''; trA = trA.slice(-1); trB = trB.slice(-1); show(); }),
    btn('В начало', restart),
    range('bil-d', 'Различие направлений', { min: 3, max: 9, value: dexp }, (v) => { dexp = v; restart(); }, (v) => `10${sup(-v)} рад`)),
    h('div', { class: 'legend', style: 'margin-top:16px' }, SER.map((S) => h('span', {}, h('i', { style: `--c:var(--${S.col})` }), S.name))), cbox, tv);
  init(); compute(); chart(); show();
};

/* Рис. 17. Что остаётся известным: скорости всех шариков лежат на одной окружности */
W.billvel = (stage) => {
  const X0 = 0.25, Y0 = 0.3, A0 = 0.42, NB = 300, D0 = 0.02;
  let obst = true, t = 0, balls = [];
  const left = h('div', { class: 'grow', style: 'flex-basis:360px' }), right = h('div', { style: 'flex:0 1 230px' });
  stage.append(h('div', { class: 'row', style: 'align-items:center' }, left, right));
  const init = () => { balls = Array.from({ length: NB }, (_, i) => Bil.ball(X0, Y0, A0 + D0 * (i / (NB - 1) - 0.5))); t = 0; };
  const cv = Canvas(left, { ratio: 0.5, maxW: 560, draw: (ctx, w, hh) => { drawTable(ctx, w, hh, obst, { balls, color: obst ? Theme.c.s1 : Theme.c.s2, r: 2.2 }); }, label: 'Бильярдный стол с тремя сотнями шариков' });
  const vv = Canvas(right, { ratio: 1, maxW: 230, draw: drawV, label: 'Плоскость скоростей: каждая точка — скорость одного шарика; все точки лежат на окружности радиуса 1 метр в секунду' });
  function drawV(ctx, w, hh) {
    const c = Theme.c, R = w / 2 - 30, cx = w / 2, cy = hh / 2;
    ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(8, cy + 0.5); ctx.lineTo(w - 8, cy + 0.5); ctx.moveTo(cx + 0.5, 8); ctx.lineTo(cx + 0.5, hh - 8); ctx.stroke();
    ctx.strokeStyle = c.muted; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.arc(cx, cy, R, 0, TAU); ctx.stroke();
    ctx.fillStyle = rgba(obst ? c.s1 : c.s2, 0.75);
    for (const b of balls) { ctx.beginPath(); ctx.arc(cx + b.vx * R, cy - b.vy * R, 2.3, 0, TAU); ctx.fill(); }
    label(ctx, 'vₓ', w - 9, cy - 6, { align: 'right', size: 12, color: c.ink });
    label(ctx, 'vᵧ', cx + 6, 17, { size: 12, color: c.ink });
    label(ctx, '1 м/с', cx + R * 0.72 + 4, cy + R * 0.72 + 12, { size: 11 });
  }
  const note = h('p', { class: 'note', 'aria-live': 'off' });
  function show() {
    let dev = 0; for (const b of balls) dev = Math.max(dev, Math.abs(Math.hypot(b.vx, b.vy) - 1));
    note.innerHTML = `<span class="num">t = ${fmt(t, 1)} с</span>${NBSP}${NBSP} Скорость каждого из ${NB} шариков: <b>1,000000 м/с</b> <span class="mu">(наибольшее отклонение ${dev < 1e-9 ? 'меньше одной миллиардной' : fmt(dev, 9)})</span>`;
    cv.redraw(); vv.redraw();
  }
  const tick = Ticker(stage, (dt) => { const d = dt * 1.2; for (const b of balls) Bil.advance(b, d, obst); t += d; show(); });
  const pb = playBtn(tick);
  const restart = () => { tick.stop(); pb.sync(); init(); show(); };
  stage.append(note, h('div', { class: 'controls' }, seg('Стол', [{ value: 1, label: 'С преградой' }, { value: 0, label: 'Пустой стол' }], 1, (v) => { obst = !!v; restart(); }), pb, btn('В начало', restart)));
  init(); show();
};
