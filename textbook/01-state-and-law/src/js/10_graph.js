/* Схемы «состояния и стрелки»: кружки — состояния, стрелки — закон f, жетоны показывают, где система. */
const GEO = {
  // стрелка из a в b по квадратичной кривой с управляющей точкой c; концы подрезаны по радиусам кружков
  quad(a, b, ra, rb, c, head = 8) {
    let ux = c.x - a.x, uy = c.y - a.y; const ul = Math.hypot(ux, uy) || 1; ux /= ul; uy /= ul;
    let wx = b.x - c.x, wy = b.y - c.y; const wl = Math.hypot(wx, wy) || 1; wx /= wl; wy /= wl;
    const p0 = { x: a.x + ux * ra, y: a.y + uy * ra }, tip = { x: b.x - wx * rb, y: b.y - wy * rb };
    const hw = head * 0.45, e = { x: tip.x - wx * head * 0.8, y: tip.y - wy * head * 0.8 }, bx = tip.x - wx * head, by = tip.y - wy * head;
    return {
      d: `M${p0.x.toFixed(1)},${p0.y.toFixed(1)}Q${c.x.toFixed(1)},${c.y.toFixed(1)} ${e.x.toFixed(1)},${e.y.toFixed(1)}`,
      tri: `${tip.x.toFixed(1)},${tip.y.toFixed(1)} ${(bx - wy * hw).toFixed(1)},${(by + wx * hw).toFixed(1)} ${(bx + wy * hw).toFixed(1)},${(by - wx * hw).toFixed(1)}`,
      tip,
    };
  },
  // петля «из состояния в него же», вынесенная наружу под углом ang
  loopPts(a, r, ang) {
    const k = r * 3.1, s = 0.5;
    const P = (rad, t) => ({ x: a.x + rad * Math.cos(t), y: a.y + rad * Math.sin(t) });
    return [P(r, ang - s), P(k, ang - s - 0.32), P(k, ang + s + 0.32), P(r, ang + s)];
  },
  loop(a, r, ang, head = 8) {
    const [p0, c1, c2, p3] = GEO.loopPts(a, r, ang);
    let wx = p3.x - c2.x, wy = p3.y - c2.y; const wl = Math.hypot(wx, wy) || 1; wx /= wl; wy /= wl;
    const hw = head * 0.45, e = { x: p3.x - wx * head * 0.8, y: p3.y - wy * head * 0.8 }, bx = p3.x - wx * head, by = p3.y - wy * head;
    return {
      d: `M${p0.x.toFixed(1)},${p0.y.toFixed(1)}C${c1.x.toFixed(1)},${c1.y.toFixed(1)} ${c2.x.toFixed(1)},${c2.y.toFixed(1)} ${e.x.toFixed(1)},${e.y.toFixed(1)}`,
      tri: `${p3.x.toFixed(1)},${p3.y.toFixed(1)} ${(bx - wy * hw).toFixed(1)},${(by + wx * hw).toFixed(1)} ${(bx + wy * hw).toFixed(1)},${(by - wx * hw).toFixed(1)}`,
      tip: p3,
    };
  },
  autoCtrl(a, b, bend) {
    const dx = b.x - a.x, dy = b.y - a.y;
    return { x: (a.x + b.x) / 2 - dy * bend, y: (a.y + b.y) / 2 + dx * bend };
  },
  bez2(a, c, b, t) { const u = 1 - t; return { x: u * u * a.x + 2 * u * t * c.x + t * t * b.x, y: u * u * a.y + 2 * u * t * c.y + t * t * b.y }; },
  bez3(a, c1, c2, b, t) { const u = 1 - t; return { x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x, y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y }; },
};

function ringPts(n, cx, cy, R, a0 = -Math.PI / 2) {
  return Array.from({ length: n }, (_, i) => ({ x: cx + R * Math.cos(a0 + TAU * i / n), y: cy + R * Math.sin(a0 + TAU * i / n) }));
}
function cyclesOf(f) {                           // циклы обратимого закона
  const seen = new Array(f.length).fill(false), out = [];
  for (let i = 0; i < f.length; i++) {
    if (seen[i]) continue;
    const c = [];
    for (let j = i; !seen[j]; j = f[j]) { seen[j] = true; c.push(j); }
    out.push(c);
  }
  return out;
}
function inDegrees(f) { const k = new Array(f.length).fill(0); for (const j of f) k[j]++; return k; }
const isBijection = (f) => inDegrees(f).every((k) => k === 1);
function randomPerm(n, rnd = Math.random) {
  const p = Array.from({ length: n }, (_, i) => i);
  for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  return p;
}

/* раскладка: каждый цикл — отдельное кольцо, кольца идут рядами */
function cycleLayout(cycles, Wd, o = {}) {
  let rn = o.rn || 14, sp = o.sp || 46;
  const pad = o.pad || 18, gap = o.gap || 10, top = o.top || 8;
  const radius = (L) => (L === 1 ? 0 : L === 2 ? sp / 2 : sp / (2 * Math.sin(Math.PI / L)));
  const Lmax = Math.max(...cycles.map((c) => c.length));
  const maxSide = 2 * radius(Lmax) + 2 * rn + pad;
  if (maxSide > Wd) { const k = (Wd - 2 * rn - pad) / (2 * radius(Lmax)); sp *= k; rn = Math.max(7, Math.min(rn, sp * 0.36)); }
  const order = cycles.map((c, i) => i).sort((a, b) => cycles[b].length - cycles[a].length || cycles[a][0] - cycles[b][0]);
  const boxes = order.map((ci) => { const L = cycles[ci].length, R = radius(L); return { ci, L, R, w: 2 * R + 2 * rn + pad, h: L === 1 ? 2 * rn + pad + rn * 2.2 : 2 * R + 2 * rn + pad }; });
  const rows = []; let row = [], x = 0;
  for (const b of boxes) {
    if (row.length && x + b.w > Wd) { rows.push(row); row = []; x = 0; }
    row.push(b); x += b.w + gap;
  }
  if (row.length) rows.push(row);
  const n = cycles.reduce((s, c) => s + c.length, 0);
  const pts = new Array(n), ctrl = new Map(), outA = new Array(n), rings = [];
  let y = top;
  for (const r of rows) {
    const rw = r.reduce((s, b) => s + b.w, 0) + gap * (r.length - 1), rh = Math.max(...r.map((b) => b.h));
    let cx0 = (Wd - rw) / 2;
    for (const b of r) {
      const cx = cx0 + b.w / 2, cy = y + rh / 2 + (b.L === 1 ? rn * 1.1 : 0), ids = cycles[b.ci], L = b.L, R = b.R;
      rings.push({ cx, cy, R, ids, ci: b.ci });
      ids.forEach((id, k) => {
        const a = -Math.PI / 2 + TAU * k / L;
        pts[id] = { x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) };
        outA[id] = a;
        if (L > 1) {
          const am = a + Math.PI / L, d = 2 * R - R * Math.cos(Math.PI / L);
          ctrl.set(id, { x: cx + d * Math.cos(am), y: cy + d * Math.sin(am) });
        }
      });
      cx0 += b.w + gap;
    }
    y += rh + gap;
  }
  return { pts, h: y - gap + top, rn, ctrl: (i) => ctrl.get(i) || null, out: (i) => outA[i], rings };
}

/* Схема с законом f. o: n, f, r, label(i), layout(w)→{pts,h,ctrl?,out?,rn?}, tokens: 'one'|'all'|'none', editable, pick, glyph, edgeClass, nodeClass, onchange */
function Graph(parent, o) {
  const svg = sv('svg', { class: 'gs', role: 'img', 'aria-label': o.aria || 'Схема: кружки — состояния, стрелки — закон' });
  const gE = sv('g'), gN = sv('g'), gT = sv('g');
  svg.append(gE, gN, gT);
  parent.append(svg);
  const G = { svg, n: o.n, f: o.f.slice(), cur: o.cur || 0, tok: [], busy: false, pts: [], r: o.r || 20, lay: null, layoutFn: o.layout };
  const nodes = [], edges = [];
  let width = 0, anim = null, animStop = null;
  let carry = null, hot = -1;                       // carry — стрелка, которую читатель сейчас переносит; hot — стрелка, подсвеченная под указателем
  /* Одновременно идёт одно движение: шаг или смена раскладки. Действие читателя никогда не пропадает из-за него:
     G.finish() сразу доводит движение до конца (шаг засчитывается), G.cancel() отменяет шаг, как будто его не было. */
  function animate(ms, frame, stop) {
    G.busy = true;
    const fin = (commit) => { if (animStop !== fin) return; anim = null; animStop = null; G.busy = false; stop(commit); };
    animStop = fin;
    const a = tween(ms, frame, () => fin(true));
    if (animStop === fin) anim = a;
  }
  const halt = (commit) => { if (!animStop) return; const fin = animStop; if (anim) anim.cancel(); fin(commit); };
  G.finish = () => halt(true);
  G.cancel = () => halt(false);

  function build() {
    gN.textContent = '';
    nodes.length = 0;
    for (let i = 0; i < G.n; i++) {
      const g = sv('g', { class: 'nd' });
      g.append(sv('circle', { class: 'b', r: G.r }));
      if (o.glyph) o.glyph(i, g, G.r); else g.append(sv('text', { 'font-size': Math.max(9, Math.round(G.r * 0.78)) }, o.label ? o.label(i) : String(i)));
      if (o.editable) {
        g.classList.add('drag');
        g.addEventListener('pointerdown', (e) => startCarry(e, i));
        g.addEventListener('pointerenter', () => setHot(i)); g.addEventListener('pointerleave', () => setHot(-1));   // под указателем подсвечивается стрелка, которую этот кружок отдаёт
      }
      else if (o.pick) {
        g.classList.add('act'); g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
        g.setAttribute('aria-label', 'Поставить систему в состояние ' + (o.label ? o.label(i) : i));
        g.addEventListener('click', () => { G.cancel(); G.cur = i; G.render(); o.onchange && o.onchange('pick'); });
        g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); g.dispatchEvent(new Event('click')); } });
      }
      gN.append(g);
      nodes.push(g);
    }
    G.tok = Array.from({ length: G.n }, (_, k) => k);
  }
  function relayout(force) {
    const w = Math.floor(Math.min(parent.clientWidth, o.maxW || 720));
    if (w <= 0 || (w === width && !force)) return;
    G.finish();
    width = w;
    G.lay = G.layoutFn(w, G);
    if (G.lay.rn && G.lay.rn !== G.r) { G.r = G.lay.rn; build(); }
    G.pts = G.lay.pts.map((p) => ({ x: p.x, y: p.y }));
    svg.setAttribute('width', w); svg.setAttribute('height', Math.ceil(G.lay.h)); svg.setAttribute('viewBox', `0 0 ${w} ${Math.ceil(G.lay.h)}`);
    G.render();
  }
  const ctrlOf = (i, lay) => {
    const j = G.f[i], a = G.pts[i], b = G.pts[j];
    const c = lay && lay.ctrl ? lay.ctrl(i, j) : null;
    return c || GEO.autoCtrl(a, b, G.f[j] === i ? 0.24 : (o.bend == null ? 0.12 : o.bend));
  };
  const outOf = (i, lay) => {
    if (lay && lay.out) return lay.out(i);
    let cx = 0, cy = 0; for (const p of G.pts) { cx += p.x; cy += p.y; }
    cx /= G.n; cy /= G.n;
    const a = Math.atan2(G.pts[i].y - cy, G.pts[i].x - cx);
    return Number.isFinite(a) && (G.pts[i].x !== cx || G.pts[i].y !== cy) ? a : -Math.PI / 2;
  };
  function edgePoint(i, t, lay) {                // точка на стрелке из i (от центра к центру), 0 ≤ t ≤ 1
    const j = G.f[i], a = G.pts[i];
    if (i === j) { const q = GEO.loopPts(a, G.r, outOf(i, lay)); return GEO.bez3(a, q[1], q[2], a, t); }
    return GEO.bez2(a, ctrlOf(i, lay), G.pts[j], t);
  }
  function slot(node, k, m) {                    // место k-го из m жетонов возле кружка
    const a0 = outOf(node, G.lay), a = a0 + (k - (m - 1) / 2) * (m > 4 ? 0.5 : 0.62), d = G.r + 11;
    return { x: d * Math.cos(a), y: d * Math.sin(a) };
  }
  function occupancy(tok) { const at = Array.from({ length: G.n }, () => []); tok.forEach((nd, k) => at[nd].push(k)); return at; }

  G.render = (lay = G.lay) => {
    if (!G.pts.length) return;
    gE.textContent = '';
    edges.length = 0;
    if (carry) carry.tmp = null;                    // временная стрелка стёрта вместе с остальными, её нарисует следующее движение указателя
    const kin = inDegrees(G.f);
    for (let i = 0; i < G.n; i++) {
      const j = G.f[i], cls = o.edgeClass ? o.edgeClass(i, j, kin, G) : '';
      const geo = i === j ? GEO.loop(G.pts[i], G.r + 2, outOf(i, lay)) : GEO.quad(G.pts[i], G.pts[j], G.r + 2, G.r + 3, ctrlOf(i, lay));
      const g = sv('g', { class: 'ed ' + cls }, sv('path', { d: geo.d }), sv('polygon', { points: geo.tri }));
      if (o.editable) {                            // за стрелку можно взяться в любом месте: вдоль неё лежит широкая невидимая полоса
        g.classList.add('grab');
        if (carry && carry.i === i) g.classList.add(carry.tmp ? 'ghost' : 'held'); else if (hot === i && !carry) g.classList.add('hot');
        g.append(sv('path', { class: 'hit', d: geo.d }), sv('circle', { class: 'hit', cx: geo.tip.x.toFixed(1), cy: geo.tip.y.toFixed(1), r: 11 }));
        g.addEventListener('pointerdown', (e) => startCarry(e, i));
      }
      gE.append(g);
      edges[i] = g;
    }
    for (let i = 0; i < G.n; i++) {
      nodes[i].setAttribute('transform', `translate(${G.pts[i].x.toFixed(1)},${G.pts[i].y.toFixed(1)})`);
      nodes[i].classList.toggle('cur', o.tokens === 'one' && i === G.cur);
      if (o.nodeClass) { const c = o.nodeClass(i, kin, G); nodes[i].classList.toggle('empty', c === 'empty'); }
    }
    if (o.tokens === 'all') drawTokens(G.tok, null, 0);
    if (o.decorate) o.decorate(G, gE);
  };
  function drawTokens(tok, tokNext, t) {
    gT.textContent = '';
    const at = occupancy(tok), atN = tokNext ? occupancy(tokNext) : null;
    for (let k = 0; k < G.n; k++) {
      const nd = tok[k], s0 = slot(nd, at[nd].indexOf(k), at[nd].length);
      let x = G.pts[nd].x + s0.x, y = G.pts[nd].y + s0.y;
      if (tokNext) {
        const nn = tokNext[k], s1 = slot(nn, atN[nn].indexOf(k), atN[nn].length), p = edgePoint(nd, t, G.lay);
        x = p.x + lerp(s0.x, s1.x, t); y = p.y + lerp(s0.y, s1.y, t);
      }
      gT.append(sv('g', { class: 'tk', transform: `translate(${x.toFixed(1)},${y.toFixed(1)})` }, sv('circle', { r: 8.5 }), sv('text', {}, o.label ? o.label(k) : String(k))));
    }
  }

  /* шаг вперёд (dir = 1) или назад (dir = −1); возвращает false, если шаг невозможен */
  G.step = (dir = 1, done, ms = 430) => {
    G.finish();
    if (o.tokens === 'all') {
      if (dir < 0 && !isBijection(G.f)) return false;
      const inv = []; G.f.forEach((j, i) => { inv[j] = i; });
      const next = G.tok.map((nd) => (dir > 0 ? G.f[nd] : inv[nd]));
      animate(ms, (k) => {
        const t = ease(k);
        if (dir > 0) drawTokens(G.tok, next, t);
        else { // назад: идём по тем же стрелкам в обратную сторону
          gT.textContent = '';
          const at = occupancy(G.tok), atN = occupancy(next);
          for (let q = 0; q < G.n; q++) {
            const nd = G.tok[q], nn = next[q], s0 = slot(nd, at[nd].indexOf(q), at[nd].length), s1 = slot(nn, atN[nn].indexOf(q), atN[nn].length), p = edgePoint(nn, 1 - t, G.lay);
            gT.append(sv('g', { class: 'tk', transform: `translate(${(p.x + lerp(s0.x, s1.x, t)).toFixed(1)},${(p.y + lerp(s0.y, s1.y, t)).toFixed(1)})` }, sv('circle', { r: 8.5 }), sv('text', {}, o.label ? o.label(q) : String(q))));
          }
        }
      }, (commit) => { if (commit) G.tok = next; G.render(); if (commit && done) done(); });
      return true;
    }
    let from = G.cur, to;
    if (dir > 0) to = G.f[from];
    else { const pre = []; G.f.forEach((j, i) => { if (j === from) pre.push(i); }); if (pre.length !== 1) return false; to = pre[0]; }
    const run = sv('circle', { class: 'run', r: 6.5 });
    gT.append(run);
    nodes[from].classList.remove('cur');
    animate(ms, (k) => {
      const t = ease(k), p = dir > 0 ? edgePoint(from, t, G.lay) : edgePoint(to, 1 - t, G.lay);
      run.setAttribute('cx', p.x.toFixed(1)); run.setAttribute('cy', p.y.toFixed(1));
    }, (commit) => { run.remove(); if (commit) G.cur = to; G.render(); if (commit && done) done(); });
    return true;
  };
  G.preds = (i) => { const pre = []; G.f.forEach((j, q) => { if (j === i) pre.push(q); }); return pre; };
  G.setLaw = (f) => { G.cancel(); G.f = f.slice(); G.render(); };
  G.setCur = (i) => { G.cancel(); G.cur = i; G.render(); };
  G.resetTokens = () => { G.cancel(); G.tok = Array.from({ length: G.n }, (_, k) => k); G.render(); };
  G.reset = (n, f) => { if (carry) endCarry(-1); if (anim) anim.cancel(); anim = null; animStop = null; G.busy = false; gT.textContent = ''; G.n = n; G.f = f.slice(); G.cur = Math.min(G.cur, n - 1); build(); relayout(true); };
  /* плавный переход к другой раскладке */
  G.setLayout = (fn, ms = 700) => {
    G.finish();
    G.layoutFn = fn;
    const lay = fn(width, G), from = G.pts.map((p) => ({ x: p.x, y: p.y }));
    if (lay.rn && lay.rn !== G.r) { G.lay = lay; G.r = lay.rn; build(); G.pts = lay.pts.map((p) => ({ x: p.x, y: p.y })); svg.setAttribute('height', Math.ceil(lay.h)); svg.setAttribute('viewBox', `0 0 ${width} ${Math.ceil(lay.h)}`); G.render(); return; }
    const h0 = +svg.getAttribute('height'), h1 = Math.ceil(lay.h), hm = Math.max(h0, h1);
    svg.setAttribute('height', hm); svg.setAttribute('viewBox', `0 0 ${width} ${hm}`);
    animate(ms, (k) => {
      const t = ease(k);
      for (let i = 0; i < G.n; i++) { G.pts[i].x = lerp(from[i].x, lay.pts[i].x, t); G.pts[i].y = lerp(from[i].y, lay.pts[i].y, t); }
      G.render(k < 1 ? null : lay);
    }, () => { G.lay = lay; G.pts = lay.pts.map((p) => ({ x: p.x, y: p.y })); svg.setAttribute('height', h1); svg.setAttribute('viewBox', `0 0 ${width} ${h1}`); G.render(); });
  };

  /* Перенос стрелки на редактируемой схеме. Взяться можно за саму стрелку (в любом её месте) или за кружок, из которого она
     выходит. Дальше два способа, и оба работают мышью, пальцем и пером:
       — тянуть, не отпуская, и отпустить над нужным кружком;
       — нажать и отпустить на месте: стрелка остаётся «в руке» и идёт за указателем, следующее нажатие на кружок её ставит.
     Обработчики висят на window, поэтому перенос не зависит от того, удался ли захват указателя и где отпущена кнопка. */
  const local = (ev) => { const r = svg.getBoundingClientRect(); return { x: ev.clientX - r.left, y: ev.clientY - r.top }; };
  const nearest = (p) => { let best = -1, bd = G.r * 1.9; for (let j = 0; j < G.n; j++) { const d = Math.hypot(G.pts[j].x - p.x, G.pts[j].y - p.y); if (d < bd) { bd = d; best = j; } } return best; };
  function setHot(i) {
    if (hot === i) return;
    if (edges[hot]) edges[hot].classList.remove('hot');
    hot = i;
    if (edges[hot] && !carry) edges[hot].classList.add('hot');
  }
  const LISTEN = [['pointermove', (e) => onMove(e)], ['pointerup', (e) => onUp(e)], ['pointercancel', (e) => onCancel(e)], ['pointerdown', (e) => onDown(e)], ['keydown', (e) => onKey(e)]];
  function startCarry(e, i) {
    if (carry || e.button > 0) return;              // вторая кнопка мыши не считается; если стрелка уже в руке, нажатие обработает onDown
    G.finish();
    e.preventDefault();
    carry = { i, id: e.pointerId, moved: false, sticky: false, away: false, target: -1, p0: local(e), t0: performance.now(), tmp: null };
    try { svg.setPointerCapture(e.pointerId); } catch (err) { /* без захвата перенос тоже работает */ }
    for (const [type, fn] of LISTEN) window.addEventListener(type, fn, true);
    svg.classList.add('carrying');
    if (edges[hot]) edges[hot].classList.remove('hot');
    if (edges[i]) edges[i].classList.add('held');
    if (o.oncarry) o.oncarry(i, false);
  }
  function follow(p) {                             // взятая стрелка идёт за указателем и «прилипает» к кружку рядом с ним
    const c = carry, a = G.pts[c.i];
    let t = nearest(p);
    if (t !== c.i) c.away = true;                  // указатель ушёл от своего кружка
    else if (!c.away) t = -1;                      // а пока не уходил, петлю «в себя» не предлагаем: иначе её создавало бы любое случайное движение
    if (t !== c.target) { if (c.target >= 0) nodes[c.target].classList.remove('target'); c.target = t; if (t >= 0) nodes[t].classList.add('target'); }
    if (c.tmp) { c.tmp.remove(); c.tmp = null; }
    let geo = null;
    if (t === c.i) geo = GEO.loop(a, G.r + 2, outOf(c.i, G.lay));
    else if (t >= 0) geo = GEO.quad(a, G.pts[t], G.r + 2, G.r + 3, GEO.autoCtrl(a, G.pts[t], G.f[t] === c.i ? 0.24 : (o.bend == null ? 0.12 : o.bend)));
    else if (Math.hypot(p.x - a.x, p.y - a.y) > G.r + 6) geo = GEO.quad(a, p, G.r + 2, 0, { x: (a.x + p.x) / 2, y: (a.y + p.y) / 2 });
    if (geo) { c.tmp = sv('g', { class: 'ed tmp' + (t >= 0 ? ' snap' : '') }, sv('path', { d: geo.d }), sv('polygon', { points: geo.tri })); gE.append(c.tmp); }
    if (edges[c.i]) { edges[c.i].classList.remove('held'); edges[c.i].classList.add('ghost'); }
  }
  function onMove(e) {
    const c = carry;
    if (!c || (!c.sticky && e.pointerId !== c.id)) return;
    if (!c.sticky && e.pointerType === 'mouse' && e.buttons === 0) stick();     // кнопку отпустили там, где страница этого не увидела: стрелка остаётся в руке
    const p = local(e);
    if (!c.sticky && !c.moved && Math.hypot(p.x - c.p0.x, p.y - c.p0.y) < 5) return;
    if (!c.sticky) c.moved = true;
    follow(p);
  }
  function stick() {                               // стрелка «в руке»: кнопка отпущена, следующее нажатие её поставит
    carry.sticky = true;
    try { svg.releasePointerCapture(carry.id); } catch (err) { /* захвата могло и не быть */ }
    if (o.oncarry) o.oncarry(carry.i, true);
  }
  function onUp(e) {
    const c = carry;
    if (!c || c.sticky || e.pointerId !== c.id) return;
    if (!c.moved) { stick(); return; }               // нажали и отпустили на месте
    follow(local(e));
    endCarry(c.target);
  }
  function onDown(e) {                             // стрелка в руке, новое нажатие: на кружке ставит её, в любом другом месте отменяет перенос
    const c = carry;
    if (!c || !c.sticky) return;
    const t = nearest(local(e));
    if (t >= 0) { e.preventDefault(); e.stopPropagation(); }    // это указание цели, а не начало нового переноса
    if (t === c.i && !c.away && performance.now() - c.t0 < 400) return;   // вторая половина двойного щелчка по тому же кружку: ничего не делаем
    endCarry(t);
  }
  function onCancel(e) { if (carry && !carry.sticky && e.pointerId === carry.id) endCarry(-1); }
  function onKey(e) { if (carry && e.key === 'Escape') { e.preventDefault(); endCarry(-1); } }
  function endCarry(t) {                           // t — кружок, куда поставить стрелку, или −1, если перенос отменён
    const c = carry;
    if (!c) return;
    carry = null;
    for (const [type, fn] of LISTEN) window.removeEventListener(type, fn, true);
    try { svg.releasePointerCapture(c.id); } catch (err) { /* захвата могло и не быть */ }
    if (c.tmp) c.tmp.remove();
    for (const nd of nodes) nd.classList.remove('target');
    svg.classList.remove('carrying');
    const changed = t >= 0 && G.f[c.i] !== t;
    if (changed) G.f[c.i] = t;
    G.render();
    if (o.oncarry) o.oncarry(-1, false);
    if (changed && o.onchange) o.onchange('law');
  }
  G.drop = () => endCarry(-1);                      // отменить перенос снаружи

  build();
  new ResizeObserver(() => relayout(false)).observe(parent);
  relayout(true);
  return G;
}

/* неподвижная маленькая схема: nodes [{x,y,t}], edges [[i,j,класс]] */
function miniDiagram(parent, d) {
  const r = d.r || 17;
  const svg = sv('svg', { class: 'gs', width: d.w, height: d.h, viewBox: `0 0 ${d.w} ${d.h}`, role: 'img', 'aria-label': d.aria || '' });
  const gE = sv('g'), gN = sv('g');
  const cx = d.nodes.reduce((s, p) => s + p.x, 0) / d.nodes.length, cy = d.nodes.reduce((s, p) => s + p.y, 0) / d.nodes.length;
  const has = (i, j) => d.edges.some((e) => e[0] === i && e[1] === j);
  for (const [i, j, cls, bendO] of d.edges) {
    const a = d.nodes[i], b = d.nodes[j];
    let ang = Math.atan2(a.y - cy, a.x - cx);
    if (Math.hypot(a.x - cx, a.y - cy) < 2) ang = -Math.PI / 2;
    if (a.loop != null) ang = a.loop;
    const bend = bendO != null ? bendO : has(j, i) ? 0.24 : (d.bend == null ? 0 : d.bend);
    const geo = i === j ? GEO.loop(a, r + 2, ang) : GEO.quad(a, b, r + 2, r + 3, GEO.autoCtrl(a, b, bend));
    gE.append(sv('g', { class: 'ed ' + (cls || '') }, sv('path', { d: geo.d }), sv('polygon', { points: geo.tri })));
  }
  d.nodes.forEach((p) => {
    const g = sv('g', { class: 'nd' + (p.cls ? ' ' + p.cls : ''), transform: `translate(${p.x},${p.y})` }, sv('circle', { class: 'b', r }));
    if (p.t != null) g.append(sv('text', { 'font-size': p.fs || Math.round(r * 0.8) }, p.t));
    gN.append(g);
  });
  svg.append(gE, gN);
  for (const L of d.labels || []) svg.append(sv('text', { class: 'lab', x: L.x, y: L.y }, L.t));
  parent.append(svg);
  return svg;
}
