(function(){
'use strict';
const SVGNS = 'http://www.w3.org/2000/svg';
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
const $ = id => document.getElementById(id);

/* ---------- the ideas of the notes and their plan: parts, sections, ideas in the order of the text ---------- */
const NB = GRAPH;
const NB_AT = new Map();                 // id -> {s: paragraph index, k: place inside the paragraph}
NB.secs.forEach((s, si) => s.ids.forEach((id, k) => NB_AT.set(id, {s: si, k})));
const nbHead = si => `${NB.secs[si].c} ${NB.secs[si].t}`;
const NODES = GRAPH.nodes.map((n, i) => Object.assign({}, n, {i, succ: []}));
const TRACKS = GRAPH.tracks, KINDS = GRAPH.kinds, ST = GRAPH.stats;
const TRACK = Object.fromEntries(TRACKS.map(t => [t.id, t]));
const KIND = Object.fromEntries(KINDS.map(k => [k.id, k]));
const byId = new Map(NODES.map(n => [n.id, n]));
NODES.forEach(n => n.p.forEach(p => byId.get(p).succ.push(n.id)));
const EDGES = [];
NODES.forEach(n => n.p.forEach(p => EDGES.push({s: p, t: n.id})));
const edgesOf = new Map(NODES.map(n => [n.id, []]));
EDGES.forEach(e => { edgesOf.get(e.s).push(e); edgesOf.get(e.t).push(e); });
const secOf = id => NB_AT.has(id) ? NB_AT.get(id).s : -1;
function nbCheck(){                      // every link must go down to a later section or to a later idea of the same one
  let down = 0, fwd = 0, back = 0;
  NODES.forEach(n => n.p.forEach(p => {
    const a = NB_AT.get(p), b = NB_AT.get(n.id);
    if (!a || !b) back++;
    else if (a.s < b.s) down++;
    else if (a.s === b.s && a.k < b.k) fwd++;
    else back++;
  }));
  return {down, fwd, back, placed: NB_AT.size, total: NODES.length};
}
const NB_CHECK = nbCheck();

/* ---------- closures ---------- */
const memoA = new Map(), memoD = new Map();
function anc(id){ if (memoA.has(id)) return memoA.get(id); const s = new Set(); byId.get(id).p.forEach(p => { s.add(p); anc(p).forEach(x => s.add(x)); }); memoA.set(id, s); return s; }
function des(id){ if (memoD.has(id)) return memoD.get(id); const s = new Set(); byId.get(id).succ.forEach(c => { s.add(c); des(c).forEach(x => s.add(x)); }); memoD.set(id, s); return s; }

/* ---------- tiny math markup: x^{..}, x^N, x_{..}, x_ab ---------- */
const IDX_GREEK = 'μνρσλκαβγδ';
function idxRun(s, i){                    // the index after _ or ^: x_a, g_μν, H_int; in ∂_μφ and A_μA^μ only μ is the index
  const rest = s.slice(i + 1), c0 = rest[0], lat = c => /[A-Za-z0-9]/.test(c), gr = c => /[Ͱ-Ͽ]/.test(c);
  if (!c0 || !(lat(c0) || gr(c0) || c0 === '±' || c0 === '∓')) return null;
  let k = 1;
  if (!'∂∇'.includes(s[i - 1] || ' ')){
    if (lat(c0)) while (k < rest.length && (lat(rest[k]) || rest[k] === '′')) k++;
    else if (IDX_GREEK.includes(c0)) while (k < rest.length && IDX_GREEK.includes(rest[k])) k++;
  }
  return [rest.slice(0, k)];
}
function parseMath(s, lvl = 0, out = [], path = []){
  let i = 0, buf = '';
  const flush = () => { if (buf) { out.push({t: buf, l: lvl, p: path}); buf = ''; } };
  while (i < s.length){
    const ch = s[i];
    if ((ch === '^' || ch === '_') && i + 1 < s.length){
      const d = ch === '^' ? 1 : -1;
      if (s[i + 1] === '{'){
        let depth = 0, j = i + 1;
        for (; j < s.length; j++){ if (s[j] === '{') depth++; else if (s[j] === '}' && --depth === 0) break; }
        flush(); parseMath(s.slice(i + 2, j), lvl + d, out, path.concat(d)); i = j + 1; continue;
      }
      if (ch === '^' && s[i + 1] === '('){
        let depth = 0, j = i + 1;
        for (; j < s.length; j++){ if (s[j] === '(') depth++; else if (s[j] === ')' && --depth === 0) break; }
        if (j < s.length){ flush(); parseMath(s.slice(i + 2, j), lvl + d, out, path.concat(d)); i = j + 1; continue; }
      }
      const m = idxRun(s, i);
      if (m){ flush(); out.push({t: m[0], l: lvl + d, p: path.concat(d)}); i += 1 + m[0].length; continue; }
    }
    buf += ch; i++;
  }
  flush(); return out;
}
const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function fmtHTML(s){
  return parseMath(s).map(seg => {
    let h = esc(seg.t);
    for (let k = seg.p.length - 1; k >= 0; k--) h = (seg.p[k] > 0 ? '<sup>' : '<sub>') + h + (seg.p[k] > 0 ? '</sup>' : '</sub>');
    return h;
  }).join('');
}
const plain = s => parseMath(s).map(x => x.t).join('');
const secTag = id => NB.secs[secOf(id)].c;
const L = (k, one, many) => `${k} ${k === 1 ? one : many}`;

/* ---------- measuring & wrapping ---------- */
const mctx = document.createElement('canvas').getContext('2d');
const LABEL_FONT = "500 12.5px 'IBM Plex Sans', system-ui, sans-serif";
const W = 184, PADX = 11, LINE = 15.5;
function tw(t){ mctx.font = LABEL_FONT; return mctx.measureText(t).width; }
function wrap(label){
  const words = label.split(' '), lines = [];
  let cur = '';
  for (const w of words){
    const test = cur ? cur + ' ' + w : w;
    if (!cur || tw(plain(test)) <= W - 2 * PADX - 4) cur = test;
    else { lines.push(cur); cur = w; }
  }
  if (cur) lines.push(cur);
  return lines;
}
function geom(n){ n.lines = wrap(n.l); n.w = W; n.h = 40 + LINE * (n.lines.length - 1); }

/* ---------- node shapes: one per status of the statement ---------- */
function pill(x, y, w, h){ const r = Math.min(h / 2, 22);
  return `M${x+r},${y} H${x+w-r} A${r},${r} 0 0 1 ${x+w},${y+r} V${y+h-r} A${r},${r} 0 0 1 ${x+w-r},${y+h} H${x+r} A${r},${r} 0 0 1 ${x},${y+h-r} V${y+r} A${r},${r} 0 0 1 ${x+r},${y} Z`; }
function shapePath(k, w, h){
  const x = -w / 2, y = -h / 2;
  if (k === 'hyp' || k === 'spec' || k === 'ex' || k === 'syn') return pill(x, y, w, h);
  if (k === 'thm'){ const c = 8;
    return `M${x+c},${y} H${x+w-c} L${x+w},${y+c} V${y+h-c} L${x+w-c},${y+h} H${x+c} L${x},${y+h-c} V${y+c} Z`; }
  if (k === 'exp'){ const c = Math.min(10, h / 2);
    return `M${x+c},${y} H${x+w-c} L${x+w},${y+h/2} L${x+w-c},${y+h} H${x+c} L${x},${y+h/2} Z`; }
  const r = 4;
  return `M${x+r},${y} H${x+w-r} Q${x+w},${y} ${x+w},${y+r} V${y+h-r} Q${x+w},${y+h} ${x+w-r},${y+h} H${x+r} Q${x},${y+h} ${x},${y+h-r} V${y+r} Q${x},${y} ${x+r},${y} Z`;
}
function innerPath(w, h){ const d = 3.5; return pill(-w / 2 + d, -h / 2 + d, w - 2 * d, h - 2 * d); }
function el(tag, attrs, parent){ const e = document.createElementNS(SVGNS, tag); for (const k in attrs) e.setAttribute(k, attrs[k]); if (parent) parent.appendChild(e); return e; }
function addMathTspans(textEl, str, x, lineDy){
  const br = el('tspan', {x: x, dy: lineDy}, textEl); br.textContent = '​';
  let cur = 0;
  for (const sg of parseMath(str)){
    const t = el('tspan', {}, textEl);
    if (sg.l !== cur) t.setAttribute('dy', ((cur - sg.l) * 4.2).toFixed(1));
    if (sg.l !== 0) t.setAttribute('font-size', '72%');
    t.textContent = sg.t; cur = sg.l;
  }
  if (cur !== 0){ const t = el('tspan', {dy: (cur * 4.2).toFixed(1)}, textEl); t.textContent = '​'; }
}
const LEVELS = [                          // how firm the ground under an idea is; the outline of its node shows it
  {name: 'Established', what: 'rests only on postulates, experiments and their consequences', on: ''},
  {name: 'Hypothesis', what: 'a hypothesis, or an idea built on one', on: 'rests on a hypothesis'},
  {name: 'Speculation', what: 'a speculation, or an idea built on one', on: 'rests on a speculation'}];
function levelGlyph(l){
  const w = 30, h = 16, dash = l === 1 ? ' stroke-dasharray="4 2.5"' : l === 2 ? ' stroke-dasharray="0.1 3.6" stroke-linecap="round"' : '';
  return `<svg class="tglyph" viewBox="-17 -10 34 20" aria-hidden="true"><path d="${shapePath('thm', w, h)}" fill="var(--paper)" stroke="var(--ink)" stroke-width="${l === 2 ? 2.3 : 1.2}"${dash}/></svg>`;
}
function kindGlyph(k){
  const w = 30, h = 16;
  const fill = k === 'post' ? 'var(--ink)' : 'var(--paper)';
  const dash = k === 'hyp' ? ' stroke-dasharray="4 2.5"' : k === 'spec' ? ' stroke-dasharray="0.1 3.6" stroke-linecap="round"' : '';
  const sw = k === 'req' ? 2.6 : k === 'spec' ? 2.3 : 1.2;
  const inner = k === 'syn' ? `<path d="${pill(-w / 2 + 3, -h / 2 + 3, w - 6, h - 6)}" fill="none" stroke="var(--ink)" stroke-width="1"/>` : '';
  return `<svg class="tglyph" viewBox="-17 -10 34 20" aria-hidden="true"><path d="${shapePath(k, w, h)}" fill="${fill}" stroke="var(--ink)" stroke-width="${sw}"${dash}/>${inner}</svg>`;
}

/* ---------- build SVG ---------- */
let svg, world, gEdges, gNodes, gHeads, gGhosts, canvas, laneTags, panel, hintEl;
function buildNodes(){
  gNodes.textContent = '';
  NODES.forEach(n => {
    geom(n);
    const g = el('g', {class: `node tr-${n.tr} k-${n.k}${n.lv ? ' lv' + n.lv : ''}`, tabindex: '0', role: 'button', 'data-id': n.id,
      'aria-label': `${plain(n.l)} — ${KIND[n.k].name}${n.on ? ', ' + LEVELS[n.lv].on : ''}, ${TRACK[n.tr].name}, ${nbHead(secOf(n.id))}`}, gNodes);
    el('path', {class: 'shape', d: shapePath(n.k, n.w, n.h)}, g);
    if (n.k === 'syn') el('path', {class: 'inner', d: innerPath(n.w, n.h)}, g);
    const x0 = -n.w / 2 + PADX, y0 = -n.h / 2;
    const meta = el('text', {class: 'meta', x: x0, y: y0 + 14}, g);
    meta.textContent = `${secTag(n.id)} · ${KIND[n.k].name}`;
    const lbl = el('text', {class: 'lbl', x: x0, y: y0 + 16}, g);
    n.lines.forEach((ln, k) => addMathTspans(lbl, ln, x0, k === 0 ? '14.5' : String(LINE)));
    const tt = el('title', {}, g); tt.textContent = plain(n.l) + ' — ' + plain(n.d);
    n.el = g;
  });
}
function buildEdges(){
  gEdges.textContent = '';
  EDGES.forEach(e => { e.el = el('path', {class: 'edge', 'marker-end': 'url(#gvAh)'}, gEdges); });
}

/* ---------- layers: longest path, then pull a node right when it has more successors than predecessors ---------- */
function layersOf(){
  const Lv = new Map();
  NODES.forEach(n => Lv.set(n.id, n.p.length ? 1 + Math.max(...n.p.map(p => Lv.get(p))) : 0));
  for (let k = NODES.length - 1; k >= 0; k--){
    const n = NODES[k];
    if (n.succ.length > n.p.length){
      const m = Math.min(...n.succ.map(s => Lv.get(s))) - 1;
      if (m > Lv.get(n.id)) Lv.set(n.id, m);
    }
  }
  return Lv;
}

/* ---------- layouts ---------- */
const pos = new Map();           // id -> {x, y} (centre)
let layout = 'nbook';
let HEADS = {};
const mean = arr => arr.reduce((a, b) => a + b, 0) / arr.length;
function pava(desired, gap){      // isotonic fit: x[i+1]-x[i] >= gap, least squares to desired
  const n = desired.length, blocks = [];
  for (let i = 0; i < n; i++){
    blocks.push({sum: desired[i] - i * gap, cnt: 1, start: i});
    while (blocks.length > 1){
      const b = blocks[blocks.length - 1], a = blocks[blocks.length - 2];
      if (a.sum / a.cnt <= b.sum / b.cnt) break;
      a.sum += b.sum; a.cnt += b.cnt; blocks.pop();
    }
  }
  const x = new Array(n);
  blocks.forEach(b => { const v = b.sum / b.cnt; for (let k = 0; k < b.cnt; k++) x[b.start + k] = v + (b.start + k) * gap; });
  return x;
}

/* layers: top to bottom, each node below all its prerequisites */
const PITCH_X = W + 26, PITCH_Y = 118;
function layeredLayout(){
  const Lv = layersOf();
  const maxL = Math.max(...Lv.values()), layers = Array.from({length: maxL + 1}, () => []);
  NODES.forEach(n => layers[Lv.get(n.id)].push(n.id));
  const X = new Map();
  layers.forEach(ly => ly.forEach((id, k) => X.set(id, (k - (ly.length - 1) / 2) * PITCH_X)));
  const place = (ly, want) => {
    ly.sort((a, b) => (want.get(a) - want.get(b)) || (X.get(a) - X.get(b)));
    const xs = pava(ly.map(id => want.get(id)), PITCH_X);
    ly.forEach((id, k) => X.set(id, xs[k]));
  };
  for (let it = 0; it < 36; it++){
    const w = it % 3;
    const seq = w === 1 ? layers.map((_, k) => maxL - k) : layers.map((_, k) => k);
    for (const k of seq){
      const ly = layers[k], want = new Map();
      ly.forEach(id => {
        const n = byId.get(id);
        const nb = w === 0 ? n.p : w === 1 ? n.succ : n.p.concat(n.succ);
        want.set(id, nb.length ? 0.85 * mean(nb.map(v => X.get(v))) + 0.15 * X.get(id) : X.get(id));
      });
      place(ly, want);
    }
  }
  const cx = mean([...X.values()]);
  NODES.forEach(n => pos.set(n.id, {x: X.get(n.id) - cx, y: Lv.get(n.id) * PITCH_Y}));
  HEADS = {};
}
const NB_TITLE_FONT = "600 13.5px 'IBM Plex Sans', system-ui, sans-serif";
function wrapText(text, maxW, font){
  mctx.font = font;
  const words = text.split(' '), lines = []; let line = '';
  for (const w of words){ const test = line ? line + ' ' + w : w;
    if (!line || mctx.measureText(plain(test)).width <= maxW) line = test; else { lines.push(line); line = w; } }
  if (line) lines.push(line);
  return lines;
}
function fitText(text, maxW, font){
  mctx.font = font;
  if (mctx.measureText(text).width <= maxW) return text;
  let s = text;
  while (s.length > 1 && mctx.measureText(s + '…').width > maxW) s = s.slice(0, -1);
  return s.replace(/[\s,.;:—–-]+$/, '') + '…';
}
const NB_GAP_COST = 0.45;                // an empty column inside a paragraph costs a little: rows stay close to lines of text
function nbPlaceRow(ids, want, wt, col){  // columns c0 < c1 < … in 0…NB_COLS−1, least squares to the wanted ones
  const n = ids.length, C = NB_COLS, INF = 1e18, f = [], from = [];
  for (let i = 0; i < n; i++){ f.push(new Array(C).fill(INF)); from.push(new Array(C).fill(-1)); }
  const cost = (i, c) => wt[i] * (c - want[i]) ** 2 + 0.003 * c;
  for (let c = 0; c < C; c++) f[0][c] = cost(0, c);
  for (let i = 1; i < n; i++){
    for (let c = 1; c < C; c++){
      let best = INF, arg = -1;
      for (let q = 0; q < c; q++){ const v = f[i - 1][q] + NB_GAP_COST * (c - q - 1); if (v < best){ best = v; arg = q; } }
      if (best < INF){ f[i][c] = best + cost(i, c); from[i][c] = arg; }
    }
  }
  let c = 0, end = INF;
  for (let k = 0; k < C; k++) if (f[n - 1][k] < end){ end = f[n - 1][k]; c = k; }
  for (let i = n - 1; i >= 0; i--){ col.set(ids[i], c); c = from[i][c]; }
}
/* by the notes: parts and sections top to bottom. Inside a section the ideas stand in rows:
   an idea is one row below the lowest of its prerequisites from the same section, so every arrow points down.
   Columns are chosen so that an idea stands as close as possible under what it rests on and above what rests on it. */
const NB_P = W + 26, NB_LW = 220, NB_LX = -W / 2 - 30 - NB_LW;
const NB_PART_H = 66, NB_PAD_T = 22, NB_PAD_B = 16, NB_SUB_GAP = 38, NB_ROW_GAP = 16, NB_PART_GAP = 34, NB_MAX_ROW = 6;
let NB_COLS = 6, NB_ROWSY = [];           // NB_ROWSY: [{y0, y1, ids}] rows of nodes, for leading the links around them
function nbRows(){                        // rows of ideas in reading order: [{si: section, ids}]
  const lvl = new Map(), rows = [];
  NODES.forEach(n => { const s = secOf(n.id), inn = n.p.filter(p => secOf(p) === s);
    lvl.set(n.id, inn.length ? 1 + Math.max(...inn.map(p => lvl.get(p))) : 0); });
  NB.secs.forEach((s, si) => {
    const ids = s.ids.filter(id => byId.has(id));
    const m = ids.length ? Math.max(...ids.map(id => lvl.get(id))) : -1;
    for (let k = 0; k <= m; k++){
      const row = ids.filter(id => lvl.get(id) === k);
      for (let a = 0; a < row.length; a += NB_MAX_ROW) rows.push({si, ids: row.slice(a, a + NB_MAX_ROW)});
    }
  });
  return rows;
}
function nbookLayout(){
  const rows = nbRows(), rowOf = new Map(), col = new Map();
  rows.forEach((r, ri) => r.ids.forEach((id, k) => { rowOf.set(id, ri); col.set(id, k); }));
  NB_COLS = Math.max(6, 1 + Math.max(...rows.map(r => r.ids.length)));
  const sweep = mode => {
    const order = rows.map((_, i) => mode === 'up' ? rows.length - 1 - i : i);
    order.forEach(ri => {
      const ids = rows[ri].ids; if (!ids.length) return;
      const want = new Map(), wt = new Map();
      ids.forEach(id => {
        const n = byId.get(id), nb = mode === 'down' ? n.p : mode === 'up' ? n.succ : n.p.concat(n.succ);
        if (nb.length){
          let sw = 0, sx = 0;                 // nearer rows pull harder
          nb.forEach(v => { const w = 1 / (1 + 0.3 * Math.abs(rowOf.get(v) - ri)); sw += w; sx += w * col.get(v); });
          want.set(id, sx / sw); wt.set(id, 1);
        } else { want.set(id, col.get(id)); wt.set(id, 0.1); }
      });
      const sorted = ids.slice().sort((a, b) => (want.get(a) - want.get(b)) || (col.get(a) - col.get(b)));
      nbPlaceRow(sorted, sorted.map(id => want.get(id)), sorted.map(id => wt.get(id)), col);
    });
  };
  ['down', 'up', 'down', 'up', 'down', 'both', 'up', 'both', 'down', 'both'].forEach(sweep);
  const bands = [], parts = [];
  NB_ROWSY = [];
  let y = 0, ri = 0;
  NB.parts.forEach((P, pi) => {
    const y0 = y; y += NB_PART_H;
    NB.secs.forEach((s, si) => {
      if (s.p !== pi) return;
      const lines = wrapText(s.t, NB_LW - 58, NB_TITLE_FONT);
      const labelH = 8 + lines.length * 16.5 + 13;
      const top = y; let yy = top + NB_PAD_T, first = true;
      while (ri < rows.length && rows[ri].si === si){
        const ids = rows[ri].ids, h = Math.max(...ids.map(id => byId.get(id).h));
        if (!first) yy += NB_SUB_GAP;
        ids.forEach(id => pos.set(id, {x: col.get(id) * NB_P, y: yy + h / 2}));
        NB_ROWSY.push({y0: yy, y1: yy + h, ids});
        yy += h; first = false; ri++;
      }
      const inner = Math.max(yy - (top + NB_PAD_T), labelH);
      const y1 = top + NB_PAD_T + inner + NB_PAD_B;
      bands.push({si, y0: top, y1, lines});
      y = y1 + NB_ROW_GAP;
    });
    parts.push({pi, y0, y1: y - NB_ROW_GAP});
    y += NB_PART_GAP;
  });
  HEADS = {nb: {bands, parts, x0: NB_LX - 14, x1: (NB_COLS - 1) * NB_P + W / 2 + 16, y0: 0, y1: y - NB_PART_GAP - NB_ROW_GAP}};
  // spread the ends of the links along the bottom and top edges of a node
  const outs = new Map(), ins = new Map();
  EDGES.forEach((e, i) => {
    e.i = i; e.po = 0; e.pi = 0;
    if (!outs.has(e.s)) outs.set(e.s, []); outs.get(e.s).push(e);
    if (!ins.has(e.t)) ins.set(e.t, []); ins.get(e.t).push(e);
  });
  const spread = (list, key, set) => {
    list.sort((p, q) => key(p) - key(q));
    const m = list.length, st = m > 1 ? Math.min(11, W * 0.5 / (m - 1)) : 0;
    list.forEach((e, k) => set(e, (k - (m - 1) / 2) * st));
  };
  outs.forEach(list => spread(list, e => pos.get(e.t).x * 1e4 + pos.get(e.t).y, (e, v) => { e.po = v; }));
  ins.forEach(list => spread(list, e => pos.get(e.s).x * 1e4 - pos.get(e.s).y, (e, v) => { e.pi = v; }));
}
function nbBlocked(e, sx, sy, tx, ty, c){  // does the direct curve run through a node other than its two ends?
  for (let k = 1; k < 16; k++){
    const u = k / 16, v = 1 - u;
    const x = (v * v * v + 3 * v * v * u) * sx + (3 * v * u * u + u * u * u) * tx;
    const y = v * v * v * sy + 3 * v * v * u * (sy + c) + 3 * v * u * u * (ty - c) + u * u * u * ty;
    for (const r of NB_ROWSY){
      if (y < r.y0 - 3 || y > r.y1 + 3) continue;
      for (const id of r.ids){
        if (id === e.s || id === e.t) continue;
        const p = pos.get(id), n = byId.get(id);
        if (Math.abs(x - p.x) < n.w / 2 + 5 && Math.abs(y - p.y) < n.h / 2 + 3) return true;
      }
    }
  }
  return false;
}
function nbPath(e, a, b, pa, pb, route){  // from the bottom edge of the prerequisite down to the top edge of the idea
  const f = v => v.toFixed(1);
  const down = pb.y >= pa.y, sx = pa.x + (e.po || 0), tx = pb.x + (e.pi || 0);
  const sy = pa.y + (down ? a.h / 2 : -a.h / 2), ty = pb.y + (down ? -b.h / 2 - 1 : b.h / 2 + 1);
  const c = Math.max(16, Math.min(160, Math.abs(ty - sy) * 0.42)) * (down ? 1 : -1);
  if (route && down && ty - sy > 70 && nbBlocked(e, sx, sy, tx, ty, c)){
    // a long link leaves its column and runs down the free lane between two columns of nodes
    const cs = Math.round(pa.x / NB_P), ct = Math.round(pb.x / NB_P);
    const side = ct > cs ? 1 : ct < cs ? -1 : ((e.po || e.pi || (e.i % 2 ? 1 : -1)) > 0 ? 1 : -1);
    const gx = (cs + side * 0.5) * NB_P + ((e.i % 5) - 2) * 3.2, r = 26;
    return `M${f(sx)},${f(sy)} C${f(sx)},${f(sy + r * 0.7)} ${f(gx)},${f(sy + r * 0.3)} ${f(gx)},${f(sy + r)} L${f(gx)},${f(ty - r)} C${f(gx)},${f(ty - r * 0.3)} ${f(tx)},${f(ty - r * 0.7)} ${f(tx)},${f(ty)}`;
  }
  return `M${f(sx)},${f(sy)} C${f(sx)},${f(sy + c)} ${f(tx)},${f(ty - c)} ${f(tx)},${f(ty)}`;
}
function nbTopView(yWorld){               // readable width, from the top (or from a given height)
  const a = visibleArea(), pad = 16, H = HEADS.nb;
  const kW = (a.w - 2 * pad) / (H.x1 - H.x0);
  const k = clampK(Math.min(1, Math.max(kW, a.w < 700 ? 0.42 : 0)));
  const x = kW >= k ? (a.w - (H.x1 - H.x0) * k) / 2 - H.x0 * k : pad - H.x0 * k;
  return {k, x, y: pad - (yWorld === undefined ? H.y0 : yWorld) * k};
}
function nbGoTo(yWorld){
  if (layout !== 'nbook' || !HEADS.nb) return;
  finishMorph(); autoView = false;
  const t = nbTopView(), k = Math.max(view.k, t.k);
  const x = k === view.k ? view.x : t.x;
  animateView({k, x, y: 40 - yWorld * k});
}
function bandOf(si){ return HEADS.nb ? HEADS.nb.bands.find(b => b.si === si) : null; }
let flashT = 0;
function flashBand(si){
  const b = bandOf(si); if (!b || !b.el) return;
  HEADS.nb.bands.forEach(x => x.el && x.el.classList.remove('flash'));
  b.el.classList.add('flash'); clearTimeout(flashT);
  flashT = setTimeout(() => b.el.classList.remove('flash'), 1800);
}
function markBands(){
  if (layout !== 'nbook' || !HEADS.nb) return;
  const hot = new Set(), cur = selected ? secOf(selected) : -1;
  if (selected){ const A = directOnly ? new Set(byId.get(selected).p) : anc(selected); A.forEach(id => { if (NB_AT.has(id)) hot.add(NB_AT.get(id).s); }); }
  HEADS.nb.bands.forEach(b => { if (!b.el) return; b.el.classList.toggle('cur', b.si === cur); b.el.classList.toggle('hot', b.si !== cur && hot.has(b.si)); });
}
function buildHeads(){
  gHeads.textContent = '';
  if (layout !== 'nbook') return;
  const H = HEADS.nb, x0 = H.x0, x1 = H.x1;
  H.parts.forEach(ph => {
    const P = NB.parts[ph.pi], g = el('g', {class: 'nbpart'}, gHeads);
    el('line', {class: 'nbrule', x1: x0, y1: ph.y0 + 1, x2: x1, y2: ph.y0 + 1}, g);
    const k = el('text', {class: 'nbpk', x: x0, y: ph.y0 + 22}, g); k.textContent = 'PART ' + P.n;
    const t = el('text', {class: 'nbpn', x: x0, y: ph.y0 + 49}, g); t.textContent = P.name;
    mctx.font = "600 21px 'Literata', Georgia, serif";
    const dx = x0 + mctx.measureText(P.name).width + 24, room = x1 - dx;
    if (room > 220){ const d = el('text', {class: 'nbpd', x: dx, y: ph.y0 + 48}, g); d.textContent = fitText(P.d, room, "400 12.5px 'IBM Plex Sans', system-ui, sans-serif"); }
    const tt = el('title', {}, g); tt.textContent = `Part ${P.n}. ${P.name}: ${P.d}`;
  });
  H.bands.forEach(b => {
    const s = NB.secs[b.si], g = el('g', {class: 'nbsec'}, gHeads);
    b.el = el('rect', {class: 'nbband', x: x0, y: b.y0, width: x1 - x0, height: b.y1 - b.y0, rx: 9}, g);
    const tt = el('title', {}, g); tt.textContent = `${plain(nbHead(b.si))}: ${plain(s.d)}`;
    const lx = NB_LX + 2, ty = b.y0 + NB_PAD_T + 8;
    const sn = el('text', {class: 'nbsn', x: lx, y: ty}, g); sn.textContent = s.c;
    const t = el('text', {class: 'nbst', x: lx + 56, y: ty - 16.5}, g);
    b.lines.forEach(ln => addMathTspans(t, ln, lx + 56, '16.5'));
    const me = el('text', {class: 'nbmeta', x: lx + 56, y: ty + 16.5 * (b.lines.length - 1) + 16}, g);
    const t1 = el('tspan', {}, me); t1.textContent = L(s.ids.length, 'idea', 'ideas') + ' · ';
    const t2 = el('tspan', {class: 'nbread', 'data-read': '#s' + (b.si + 1)}, me); t2.textContent = 'read →';
    const t3 = el('title', {}, t2); t3.textContent = `Open ${s.c} in the notes`;
  });
}

/* ---------- saved manual positions (per viewer, optional) ---------- */
const KEY = () => 'physics-graph-moves-' + layout;
function loadMoves(){ try { return JSON.parse(localStorage.getItem(KEY()) || '{}'); } catch (e) { return {}; } }
function saveMoves(m){ try { localStorage.setItem(KEY(), JSON.stringify(m)); } catch (e) {} }
let moves = {};

function applyLayout(){
  if (layout === 'layers') layeredLayout(); else nbookLayout();
  moves = loadMoves();
  const base = new Map(pos);
  for (const id in moves){ if (pos.has(id) && Array.isArray(moves[id]) && moves[id].every(Number.isFinite)) pos.set(id, {x: moves[id][0], y: moves[id][1]}); else delete moves[id]; }
  for (let again = true; again;){         // a saved position that would turn an arrow upwards is dropped
    again = false;
    EDGES.forEach(e => {
      if (!(e.s in moves) && !(e.t in moves)) return;
      if (pos.get(e.s).y + byId.get(e.s).h / 2 + V_GAP <= pos.get(e.t).y - byId.get(e.t).h / 2 + 0.5) return;
      [e.s, e.t].forEach(id => { if (id in moves){ delete moves[id]; pos.set(id, base.get(id)); } });
      again = true;
    });
  }
  buildHeads(); buildLaneTags(); markBands();
  NODES.forEach(n => placeNode(n));
  EDGES.forEach(e => drawEdge(e));
}
const V_GAP = 12;                         // the least height an arrow keeps
function yRange(id){                      // how far an idea may be moved up and down
  const n = byId.get(id); let lo = -Infinity, hi = Infinity;
  edgesOf.get(id).forEach(e => {
    if (e.t === id) lo = Math.max(lo, pos.get(e.s).y + byId.get(e.s).h / 2 + V_GAP + n.h / 2);
    else hi = Math.min(hi, pos.get(e.t).y - byId.get(e.t).h / 2 - V_GAP - n.h / 2);
  });
  return [lo, hi];
}
function placeNode(n){ const p = pos.get(n.id); n.el.setAttribute('transform', `translate(${p.x.toFixed(1)},${p.y.toFixed(1)})`); }
function drawEdge(e, P){                  // always from the bottom of the prerequisite to the top of the idea
  P = P || pos;
  const a = byId.get(e.s), b = byId.get(e.t), pa = P.get(e.s), pb = P.get(e.t);
  if (layout === 'nbook'){ e.el.setAttribute('d', nbPath(e, a, b, pa, pb, P === pos)); return; }
  const down = pb.y >= pa.y, sy = pa.y + (down ? a.h / 2 : -a.h / 2), ty = pb.y + (down ? -b.h / 2 - 1 : b.h / 2 + 1);
  const c = Math.max(22, Math.abs(ty - sy) * 0.45) * (down ? 1 : -1);
  e.el.setAttribute('d', `M${pa.x.toFixed(1)},${sy.toFixed(1)} C${pa.x.toFixed(1)},${(sy + c).toFixed(1)} ${pb.x.toFixed(1)},${(ty - c).toFixed(1)} ${pb.x.toFixed(1)},${ty.toFixed(1)}`);
}

/* ---------- view: pan & zoom ---------- */
const view = {k: 1, x: 0, y: 0};
let autoView = false;                    // the view was set by the page, not moved by the reader
function setView(){ world.setAttribute('transform', `translate(${view.x.toFixed(1)},${view.y.toFixed(1)}) scale(${view.k.toFixed(4)})`); placeLaneTags(); }
function buildLaneTags(){
  laneTags.textContent = '';
  if (layout !== 'nbook' || !HEADS.nb) return;   // the name of the current part sticks to the top once its header scrolls away
  HEADS.nb.parts.forEach(ph => { const P = NB.parts[ph.pi], d = document.createElement('div');
    d.className = 'lanetag nb'; d.textContent = `Part ${P.n} · ${P.name}`; d.hidden = true; ph.tag = d; laneTags.appendChild(d); });
}
function placeLaneTags(){
  if (layout !== 'nbook' || !HEADS.nb) return;
  HEADS.nb.parts.forEach(ph => {
    if (!ph.tag) return;
    const head = view.y + (ph.y0 + 56) * view.k, bot = view.y + ph.y1 * view.k;
    const show = head < 4 && bot > 40 && view.k >= 0.14;
    ph.tag.hidden = !show;
    if (show) ph.tag.style.top = Math.min(8, bot - 30).toFixed(0) + 'px';
  });
}
function clampK(k){ return Math.min(2.6, Math.max(0.06, k)); }
function zoomAt(f, cx, cy){ autoView = false; const k = clampK(view.k * f); const r = k / view.k; view.x = cx - (cx - view.x) * r; view.y = cy - (cy - view.y) * r; view.k = k; setView(); }
function visibleArea(){
  const r = canvas.getBoundingClientRect(); let h = r.height;
  if (matchMedia('(max-width:760px)').matches && !panel.classList.contains('collapsed')) h -= panel.getBoundingClientRect().height;
  return {w: Math.max(120, r.width), h: Math.max(120, h)};
}
function fitView(){
  const vis = NODES.filter(isVisible); if (!vis.length) return {k: view.k, x: view.x, y: view.y};
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  vis.forEach(n => { const p = pos.get(n.id); x0 = Math.min(x0, p.x - n.w / 2); x1 = Math.max(x1, p.x + n.w / 2); y0 = Math.min(y0, p.y - n.h / 2); y1 = Math.max(y1, p.y + n.h / 2); });
  if (layout === 'nbook' && HEADS.nb){ x0 = Math.min(x0, HEADS.nb.x0); x1 = Math.max(x1, HEADS.nb.x1); y0 = Math.min(y0, HEADS.nb.y0); y1 = Math.max(y1, HEADS.nb.y1); }
  const a = visibleArea(), pad = 24;
  const k = clampK(Math.min((a.w - 2 * pad) / (x1 - x0), (a.h - 2 * pad) / (y1 - y0)));
  return {k, x: (a.w - (x1 - x0) * k) / 2 - x0 * k, y: pad + ((a.h - 2 * pad) - (y1 - y0) * k) / 2 - y0 * k};
}
function fit(){ finishMorph(); cancelAnimationFrame(anim); autoView = false; Object.assign(view, fitView()); setView(); }
function homeView(){ return layout === 'nbook' ? nbTopView() : fitView(); }
function centerOn(id){
  const p = pos.get(id), a = visibleArea();
  const k = Math.max(view.k, 0.85);
  autoView = false;
  animateView({k, x: a.w / 2 - p.x * k, y: a.h / 2 - p.y * k});
}
let anim = null;
function animateView(t){
  if (matchMedia('(prefers-reduced-motion: reduce)').matches){ Object.assign(view, t); setView(); return; }
  const s = {...view}, t0 = performance.now(), dur = 380;
  cancelAnimationFrame(anim);
  const step = now => {
    const u = Math.min(1, (now - t0) / dur), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    view.k = s.k + (t.k - s.k) * e; view.x = s.x + (t.x - s.x) * e; view.y = s.y + (t.y - s.y) * e; setView();
    if (u < 1) anim = requestAnimationFrame(step);
  };
  anim = requestAnimationFrame(step);
}

/* ---------- morph: nodes glide to their new places when the layout changes ---------- */
let morph = null;
function finishMorph(){ if (!morph) return; const m = morph; morph = null; cancelAnimationFrame(m.raf); m.end(); }
function runMorph(starts, V0, V1){
  const end = () => {
    NODES.forEach(n => placeNode(n));
    gHeads.style.opacity = laneTags.style.opacity = '';
    EDGES.forEach(e => drawEdge(e));
    Object.assign(view, V1); setView();
  };
  if (matchMedia('(prefers-reduced-motion: reduce)').matches){ end(); return; }
  const t0 = performance.now(), dur = 650;
  const cur = new Map();
  const ease = u => u < .5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  const ramp = (u, a, b) => Math.min(1, Math.max(0, (u - a) / (b - a)));
  const lerp = (p, q, e) => ({x: p.x + (q.x - p.x) * e, y: p.y + (q.y - p.y) * e});
  const step = now => {
    const u = Math.min(1, (now - t0) / dur), e = ease(u);
    view.k = V0.k * Math.pow(V1.k / V0.k, e); view.x = V0.x + (V1.x - V0.x) * e; view.y = V0.y + (V1.y - V0.y) * e;
    setView();
    NODES.forEach(n => {
      const p1 = pos.get(n.id), p0 = starts.get(n.id), p = p0 ? lerp(p0, p1, e) : p1;
      cur.set(n.id, p);
      n.el.setAttribute('transform', `translate(${p.x.toFixed(1)},${p.y.toFixed(1)})`);
    });
    gHeads.style.opacity = laneTags.style.opacity = String(ramp(u, .25, 1));
    EDGES.forEach(ed => drawEdge(ed, cur));
    if (u < 1){ if (morph) morph.raf = requestAnimationFrame(step); }
    else finishMorph();
  };
  morph = {raf: 0, end};
  step(t0);
}

/* ---------- selection & highlighting ---------- */
let selected = null, directOnly = false;
function refreshMarkers(){
  EDGES.forEach(e => {
    const c = e.el.classList;
    e.el.setAttribute('marker-end', c.contains('pre') ? 'url(#gvAhPre)' : c.contains('post') ? 'url(#gvAhPost)' : c.contains('hl') ? 'url(#gvAhHl)' : 'url(#gvAh)');
  });
}
function select(id){
  selected = id;
  NODES.forEach(n => n.el.classList.remove('sel', 'anc', 'desc', 'dim'));
  EDGES.forEach(e => e.el.classList.remove('pre', 'post', 'dim'));
  if (id){
    const n = byId.get(id);
    const A = directOnly ? new Set(n.p) : anc(id);
    NODES.forEach(m => m.el.classList.add(m.id === id ? 'sel' : A.has(m.id) ? 'anc' : 'dim'));
    EDGES.forEach(e => e.el.classList.add(e.t === id || (!directOnly && A.has(e.t)) ? 'pre' : 'dim'));
    n.el.parentNode.appendChild(n.el);
  }
  refreshMarkers();
  markBands();
  renderPanel();
  setHash();
}

/* ---------- filters ---------- */
const hiddenTracks = new Set(), hiddenKinds = new Set();
const isVisible = n => !hiddenTracks.has(n.tr) && !hiddenKinds.has(n.k);
function applyFilters(){
  NODES.forEach(n => n.el.style.display = isVisible(n) ? '' : 'none');
  EDGES.forEach(e => e.el.style.display = isVisible(byId.get(e.s)) && isVisible(byId.get(e.t)) ? '' : 'none');
  if (selected && !isVisible(byId.get(selected))) select(null);
}
function chip(parent, id, html, title, set, key){
  const b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.id = id; b.setAttribute('aria-pressed', 'true');
  if (title) b.title = title;
  b.innerHTML = html;
  b.addEventListener('click', () => { const on = b.getAttribute('aria-pressed') === 'true'; b.setAttribute('aria-pressed', on ? 'false' : 'true');
    if (on) set.add(key); else set.delete(key); applyFilters(); });
  parent.appendChild(b);
}
function buildFilters(){
  const ft = $('gvFTracks'), fk = $('gvFKinds');
  TRACKS.forEach(t => chip(ft, 'gvFt-' + t.id, `<span class="dot dot${t.id}"></span>${esc(t.short)}`, t.name, hiddenTracks, t.id));
  KINDS.forEach(k => chip(fk, 'gvFk-' + k.id, kindGlyph(k.id) + k.pl, k.what, hiddenKinds, k.id));
}
function showAll(){ hiddenTracks.clear(); hiddenKinds.clear(); document.querySelectorAll('#gv .filters .chip').forEach(c => c.setAttribute('aria-pressed', 'true')); applyFilters(); }

/* ---------- panel ---------- */
function linkBtn(id, cls){ const n = byId.get(id);
  return `<button type="button" class="link ${cls}" data-go="${id}"><span class="dot dot${n.tr}"></span><span class="sec">${secTag(id)}</span>${fmtHTML(n.l)}</button>`; }
function sheetHead(title){ return `<button type="button" class="sheet-toggle" id="gvSheetToggle" aria-expanded="${!panel.classList.contains('collapsed')}"><span>${esc(title)}</span><span aria-hidden="true">${panel.classList.contains('collapsed') ? '▴' : '▾'}</span></button>`; }
const legendKinds = () => `<div class="legend">${KINDS.map(k => `<div>${kindGlyph(k.id)} <span><b>${k.pl}</b> <small>· ${k.what} · ${NODES.filter(n => n.k === k.id).length}</small></span></div>`).join('')}</div>`;
const legendLevels = () => `<div class="legend">${LEVELS.map((v, l) => `<div>${levelGlyph(l)} <span><b>${v.name}</b> <small>· ${v.what} · ${NODES.filter(n => (n.lv || 0) === l).length}</small></span></div>`).join('')}</div>`;
const legendTracks = () => `<div class="legend">${TRACKS.map(t => `<div><span class="dot dot${t.id}"></span>${esc(t.name)} <small>· ${NODES.filter(n => n.tr === t.id).length}</small></div>`).join('')}</div>`;
function rich(s){                         // inline text of the notes: tiny maths, **bold**, [links](https://…)
  let out = '', i = 0, m;
  const re = /\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)|\*\*(.+?)\*\*/g;
  while ((m = re.exec(s))){
    out += fmtHTML(s.slice(i, m.index));
    out += m[1] ? `<a href="${esc(m[2]).replace(/"/g, '&quot;')}" target="_blank" rel="noopener">${fmtHTML(m[1])}</a>` : `<b>${fmtHTML(m[3])}</b>`;
    i = re.lastIndex;
  }
  return (out + fmtHTML(s.slice(i))).replace(/⟦([012])⟧/g, (m, l) => `<span class="mk${+l ? ' lv' + l : ''}" role="img" aria-label="${['a filled mark', 'a hollow mark', 'a dotted mark'][+l]}"></span>`);
}
const capText = t => /^[a-z]{2,}(?=[ ,:;])/.test(t) ? t[0].toUpperCase() + t.slice(1) : t;
function blocksHTML(blocks, first){       // the blocks of an idea or of a lead, in the order of the text
  return blocks.map((b, k) => {
    if (b[0] === 'p') return `<p>${rich(k === 0 && first ? first(b[1]) : b[1])}</p>`;
    if (b[0] === 'f') return `<div class="tex"><code>${esc(b[1])}</code></div>`;
    if (b[0] === 'ul' || b[0] === 'ol') return `<${b[0]}>` + b[1].map(t => `<li>${rich(t)}</li>`).join('') + `</${b[0]}>`;
    if (b[0] === 'tb') return '<div class="tbwrap"><table class="mini">' + b[1].map((r, j) => '<tr>' + r.map(c => (j ? '<td>' : '<th>') + rich(c) + (j ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table></div>';
    return '';
  }).join('');
}
function bodyHTML(n){                     // the idea as the notes state it: how it is obtained, then its text, formulas and tables
  const how = 'hw' in n ? n.hw : n.g;
  return (how ? `<p class="how">${rich(how)}</p>` : '') + blocksHTML(n.b, capText);
}
function readBook(anchor){ if (window.CourseNav) window.CourseNav(anchor.slice(1)); else { try { location.hash = anchor; } catch (e) {} } }
function splitTex(tex){                   // a row of formulas "A, \qquad B" becomes separate lines: the panel is narrow
  const out = []; let depth = 0, env = 0, cur = '', i = 0;
  while (i < tex.length){
    const ch = tex[i];
    if (ch === '\\' && i + 1 < tex.length && '{}\\'.includes(tex[i + 1])){ cur += tex.slice(i, i + 2); i += 2; continue; }
    if (tex.startsWith('\\begin{', i)) env++;
    else if (tex.startsWith('\\end{', i)) env--;
    else if (tex.startsWith('\\left', i) && !/[a-zA-Z]/.test(tex[i + 5] || '')) depth++;
    else if (tex.startsWith('\\right', i) && !/[a-zA-Z]/.test(tex[i + 6] || '')) depth--;
    if (ch === '{') depth++; else if (ch === '}') depth--;
    if (depth === 0 && env === 0 && tex.startsWith('\\qquad', i)){ out.push(cur); cur = ''; i += 6; continue; }
    cur += ch; i++;
  }
  out.push(cur);
  return out.map(s => s.trim().replace(/^[,;]\s*/, '').replace(/\s*(?:\\[;,!]\s*)*[,;]$/, '').trim()).filter(Boolean);
}
function breakable(tex){                  // a wide space of the outer level may end a line, unless an implication arrow follows it
  let out = '', depth = 0, env = 0, i = 0;
  while (i < tex.length){
    const ch = tex[i];
    if (ch === '\\' && i + 1 < tex.length && '{}\\'.includes(tex[i + 1])){ out += tex.slice(i, i + 2); i += 2; continue; }
    if (tex.startsWith('\\begin{', i)) env++;
    else if (tex.startsWith('\\end{', i)) env--;
    else if (tex.startsWith('\\left', i) && !/[a-zA-Z]/.test(tex[i + 5] || '')) depth++;
    else if (tex.startsWith('\\right', i) && !/[a-zA-Z]/.test(tex[i + 6] || '')) depth--;
    if (ch === '{') depth++; else if (ch === '}') depth--;
    if (depth === 0 && env === 0 && tex.startsWith('\\quad', i) && !/[a-zA-Z]/.test(tex[i + 5] || '')){
      out += '\\quad'; i += 5;
      if (!/^\s*\\(?:Longrightarrow|Longleftrightarrow|Rightarrow|Leftrightarrow|iff|implies)(?![a-zA-Z])/.test(tex.slice(i))) out += '\\allowbreak ';
      continue;
    }
    out += ch; i++;
  }
  return out;
}
function segments(line){                  // the statements of a chain "A ⟹ B" stay whole: a line first breaks between them
  const html = line.querySelector('.katex-html');
  if (!html) return;
  const isBase = b => b.classList.contains('katex-base') || b.classList.contains('base');
  const bases = [...html.children];
  if (!bases.length || !bases.every(isBase)) return;
  const ends = b => {
    const kids = [...b.children];
    if (kids.some(c => c.classList.contains('allowbreak'))) return true;
    const last = kids.filter(c => !c.classList.contains('mspace') && !/strut/.test(c.className)).pop();
    return !!last && last.classList.contains('mrel') && /[⟹⟺⇒⇔]/.test(last.textContent);
  };
  let seg = null;
  bases.forEach(b => {
    if (!seg){ seg = document.createElement('span'); seg.className = 'texseg'; html.insertBefore(seg, b); }
    seg.appendChild(b);
    if (ends(b)) seg = null;
  });
}
function typeset(scope){                  // formulas are typeset when KaTeX is there; without it their source is shown
  if (!scope || typeof window.katex === 'undefined') return;
  scope.querySelectorAll('.tex:not(.done)').forEach(d => {
    const tex = d.textContent;
    const draw = (parts, prep) => { const box = document.createDocumentFragment();
      parts.forEach(t => { const l = document.createElement('div'); l.className = 'texl';
        const cap = prep && /^\\text\{([^{}\\]{25,})\}\s*\\quad\s*(?=\S)/.exec(t);   // a long label in front of a formula is set as a caption
        if (cap){ const c = document.createElement('div'); c.className = 'texcap'; c.textContent = cap[1].trim(); box.appendChild(c); t = t.slice(cap[0].length); }
        window.katex.render(prep ? breakable(t) : t, l, {displayMode: true, throwOnError: true}); segments(l); box.appendChild(l); });
      d.textContent = ''; d.appendChild(box); d.classList.add('done'); };
    try { draw(splitTex(tex), true); } catch (e) { try { draw([tex], false); } catch (e2) {} }
  });
}
function typesetPanel(){ typeset(panel); }
function nbPanelHTML(){
  const C = NB_CHECK, sizes = NB.secs.map(s => s.ids.length);
  const curS = selected ? secOf(selected) : -1;
  let toc = '';
  NB.parts.forEach((P, pi) => {
    toc += `<button type="button" class="tp" data-nbpart="${pi}"><span class="k">Part ${P.n}</span>${esc(P.name)}</button>`;
    NB.secs.forEach((s, si) => {
      if (s.p !== pi) return;
      toc += `<div class="ts${curS === si ? ' cur' : ''}"><button type="button" class="tgo" data-nbsec="${si}" title="Show on the graph"><span class="sn">${s.c}</span><span class="tt">${fmtHTML(s.t)}</span><span class="tn">${s.ids.length}</span><span class="td">${fmtHTML(s.d)}</span></button><button type="button" class="trd" data-read="#s${si + 1}" title="Open this section in the notes">read →</button></div>`;
    });
  });
  return sheetHead('Contents') + `
      <h2>The notes as a graph</h2>
      <p>The graph and the notes are one structure. Every idea of the notes is a node; an arrow runs from an idea to each idea that needs it, and every arrow points down: nothing rests on what stands below it.</p>
      <div class="nbstats"><div><b>${NB.parts.length}</b><span>parts</span></div><div><b>${NB.secs.length}</b><span>sections</span></div><div><b>${C.placed}</b><span>ideas</span></div></div>
      <p class="${C.back || C.placed !== C.total ? '' : 'ok'}"><b>Order check.</b> ${L(C.down, 'link goes', 'links go')} down from an earlier section to a later one, ${L(C.fwd, 'link stays', 'links stay')} inside a section and ${C.fwd === 1 ? 'goes' : 'go'} down to a lower row; ${C.back} go back. A section holds from ${Math.min(...sizes)} to ${Math.max(...sizes)} ideas.</p>
      <h3>How to read</h3>
      <p>A band is a section of the notes, with its number and title on the left. Inside a band an idea stands one row below the lowest of its prerequisites, so a chain of reasoning runs straight down.</p>
      <p>As a rule an idea keeps only its direct prerequisites: what already follows through a chain has no arrow of its own.</p>
      <p>Click a node: everything it rests on lights up, directly or through a chain, and this panel shows the idea with its formulas and the button “Read in the notes”. The wheel scrolls; Ctrl + wheel or two fingers zoom.</p>
      <h3>Shape is the kind of statement</h3>
      ${legendKinds()}
      <h3>Outline is how firm the ground is</h3>
      ${legendLevels()}
      <p class="note">A consequence is only as firm as what it rests on: a dashed or dotted rectangle follows from a hypothesis or a speculation, and its panel says from which.</p>
      <h3>Colour is the area</h3>
      ${legendTracks()}
      <h3>Contents</h3>
      <div class="toc">${toc}</div>`;
}
function aboutHTML(){
  const key = (c, t) => `<div class="keyline"><svg width="34" height="10" aria-hidden="true"><line x1="1" y1="5" x2="27" y2="5" stroke="var(${c})" stroke-width="2"/><path d="M26,1 L33,5 L26,9 z" fill="var(${c})"/></svg>${t}</div>`;
  return sheetHead('How to read the graph') + `
      <h2>Graph of ideas</h2>
      <p>All ${ST.nodes} ideas of the notes and the ${ST.edges} links between them. An arrow <b>B → A</b> means: A is stated or derived with the help of B. As a rule an idea keeps only its direct prerequisites: what already follows through a chain has no arrow of its own.</p>
      <h3>Two layouts</h3>
      <ul>
        <li><b>By the notes</b>: parts and sections from top to bottom, in the order of the text.</li>
        <li><b>Layers</b>: every idea stands below all its prerequisites and as high as they allow; the longest chain has ${ST.depth} layers.</li>
      </ul>
      <p>In both, every arrow points down. A node can be dragged aside, but only between what it rests on and what rests on it, so no arrow ever turns upwards.</p>
      <p><button type="button" class="btn" id="gvNbOpen">Open the layout “By the notes”</button></p>
      <h3>Click a node</h3>
      ${key('--pre', 'everything it rests on lights up, directly or through a chain')}
      <p>The panel shows the idea with its formulas, its direct prerequisites, the reading path that leads to it, what follows from it, and the button “Read in the notes”.</p>
      <h3>Shape is the kind of statement</h3>
      ${legendKinds()}
      <h3>Outline is how firm the ground is</h3>
      ${legendLevels()}
      <p class="note">A consequence is only as firm as what it rests on: a dashed or dotted rectangle follows from a hypothesis or a speculation, and its panel says from which.</p>
      <h3>Colour is the area</h3>
      ${legendTracks()}
      <p class="note">Drag a node to move it: the new place is remembered in this browser, and “Reset layout” restores the original. Drag the background to pan; the wheel or two fingers zoom.</p>`;
}
function ideaHTML(){
  const n = byId.get(selected), A = anc(selected), D = des(selected);
  const at = NB_AT.get(n.id), s = NB.secs[at.s], P = NB.parts[s.p];
  const path = NODES.filter(m => A.has(m.id));           // NODES are in the order of the notes
  const need = new Set(path.map(m => secOf(m.id))); need.delete(at.s);
  const pathItem = m => `<li><button type="button" data-go="${m.id}"><span class="dot dot${m.tr}"></span><span class="sec">${secTag(m.id)}</span>${fmtHTML(m.l)}</button></li>`;
  return sheetHead(plain(n.l)) + `
      <button type="button" class="btn close" id="gvClearSel" aria-label="Clear the selection">✕</button>
      <div class="meta-line"><span class="tag">${kindGlyph(n.k)}${KIND[n.k].name}</span><span class="tag" title="${esc(TRACK[n.tr].name)}"><span class="dot dot${n.tr}"></span>${esc(TRACK[n.tr].name)}</span></div>
      <h2>${fmtHTML(n.l)}</h2>
      <div class="bookline"><span class="sec">${s.c}</span> <button type="button" class="linkish" data-nbgo="${n.id}" title="${layout === 'nbook' ? 'Show on the graph' : 'Show in the layout “By the notes”'}">${fmtHTML(s.t)}</button> <span class="muted">· Part ${P.n}, idea ${at.k + 1} of ${s.ids.length}</span></div>
      ${n.on ? `<p class="status lv${n.lv}">${levelGlyph(n.lv)}<span>Not established: it ${LEVELS[n.lv].on}, ${n.on.map(id => `<button type="button" class="linkish" data-go="${id}">${fmtHTML(byId.get(id).l)}</button>`).join(' and ')}.</span></p>` : ''}
      ${bodyHTML(n)}
      <p class="readline"><button type="button" class="btn primary" data-read="#i-${hid(n.id)}">Read in the notes →</button></p>
      <label class="switch"><input type="checkbox" id="gvDirectOnly" ${directOnly ? 'checked' : ''}> highlight only the direct prerequisites</label>
      <h3>Rests on · ${n.p.length}</h3>
      <div class="links">${n.p.length ? n.p.map(id => linkBtn(id, 'pre')).join('') : '<span class="muted">nothing: this is where the notes start</span>'}</div>
      <h3>Reading path · ${L(path.length, 'step', 'steps')}</h3>
      ${path.length ? `<p class="note">Everything the idea depends on, directly or through a chain, in the order of the notes. It draws on ${L(need.size, 'earlier section', 'earlier sections')}.</p><ol class="path">${path.map(pathItem).join('')}</ol>` : '<p class="muted">Nothing: one can start from this idea.</p>'}
      <h3>What follows from it · ${n.succ.length}</h3>
      ${n.succ.length ? `<div class="links">${n.succ.map(id => linkBtn(id, '')).join('')}</div><p class="note">In all, ${L(D.size, 'idea rests', 'ideas rest')} on it, directly or through a chain.</p>` : '<p class="note">Nothing: this idea ends one of the lines.</p>'}`;
}
let panelFor = null;
function renderPanel(){
  const narrow = matchMedia('(max-width:760px)').matches;
  if (!selected){
    panel.innerHTML = layout === 'nbook' ? nbPanelHTML() : aboutHTML();
    if (narrow && !panel.dataset.touched) panel.classList.add('collapsed');
  } else {
    panel.classList.remove('collapsed');
    panel.innerHTML = ideaHTML();
    typesetPanel();
  }
  if (panelFor !== selected){ panel.scrollTop = 0; panelFor = selected; }
  const tgl = $('gvSheetToggle');
  if (tgl) tgl.addEventListener('click', () => { panel.dataset.touched = '1'; panel.classList.toggle('collapsed'); renderPanel(); });
  const cs = $('gvClearSel'); if (cs) cs.addEventListener('click', () => select(null));
  panel.querySelectorAll('[data-read]').forEach(b => b.addEventListener('click', () => readBook(b.getAttribute('data-read'))));
  const d0 = $('gvDirectOnly'); if (d0) d0.addEventListener('change', () => { directOnly = d0.checked; select(selected); });
  const nbo = $('gvNbOpen'); if (nbo) nbo.addEventListener('click', () => setLayout('nbook'));
  panel.querySelectorAll('[data-go]').forEach(b => b.addEventListener('click', () => { const id = b.getAttribute('data-go'); if (!isVisible(byId.get(id))) showAll(); select(id); centerOn(id); }));
  panel.querySelectorAll('[data-nbsec]').forEach(b => b.addEventListener('click', () => {
    const si = +b.getAttribute('data-nbsec'), band = bandOf(si); if (band){ nbGoTo(band.y0); flashBand(si); } }));
  panel.querySelectorAll('[data-nbpart]').forEach(b => b.addEventListener('click', () => {
    const pi = +b.getAttribute('data-nbpart'), ph = HEADS.nb && HEADS.nb.parts.find(x => x.pi === pi); if (ph) nbGoTo(ph.y0 - 4); }));
  panel.querySelectorAll('[data-nbgo]').forEach(b => b.addEventListener('click', () => {
    const id = b.getAttribute('data-nbgo');
    if (layout !== 'nbook') setLayout('nbook', {focus: id});
    else { if (!isVisible(byId.get(id))) showAll(); centerOn(id); }
  }));
}
/* ---------- the notes: the same ideas as a text, in the order of the layout "By the notes" ---------- */
const bookBody = $('bvBody');
const markHTML = n => `<a class="imark${n.lv ? ' lv' + n.lv : ''}" id="i-${hid(n.id)}" href="#g-${hid(n.id)}" style="--c:var(--t${n.tr})" title="“${esc(plain(n.l))}” on the graph of ideas${n.lv ? ' · ' + (n.on ? LEVELS[n.lv].on : KIND[n.k].name) : ''}">${fmtHTML(n.l)}</a>`;
const marksHTML = list => `<span class="imarks">${list.map(markHTML).join('')}</span>`;
function partMapSVG(){                    // which part uses which: the links between the ideas, taken part by part
  const P = NB.parts.length, partOf = id => NB.secs[secOf(id)].p;
  const uses = Array.from({length: P}, () => new Set());
  NODES.forEach(n => n.p.forEach(p => { const a = partOf(p), b = partOf(n.id); if (a !== b) uses[b].add(a); }));
  const anc = uses.map(() => new Set());
  for (let b = 0; b < P; b++) uses[b].forEach(a => { anc[b].add(a); anc[a].forEach(x => anc[b].add(x)); });
  const direct = uses.map((u, b) => [...u].filter(a => ![...u].some(c => c !== a && anc[c].has(a))).sort((x, y) => x - y));
  const level = [];
  for (let b = 0; b < P; b++) level[b] = direct[b].length ? 1 + Math.max(...direct[b].map(a => level[a])) : 0;
  const kids = direct.map(() => []); direct.forEach((d, b) => d.forEach(a => kids[a].push(b)));
  const col = [], taken = new Set(), key = (c, l) => c + ':' + l;
  const byLevel = [...Array(P).keys()].sort((x, y) => level[x] - level[y] || x - y);
  for (const b of byLevel){               // a part stands under the first part it uses, or beside it when that place is taken
    const base = direct[b].length ? col[direct[b][0]] : 0;
    const c = [0, 1, -1, 2, -2, 3, -3].map(d => base + d).find(c => !taken.has(key(c, level[b])));
    col[b] = c; taken.add(key(c, level[b]));
    const far = Math.max(level[b], ...kids[b].map(k => level[k] - 1));
    for (let l = level[b] + 1; l <= far; l++) taken.add(key(c, l));
  }
  const PN_FONT = "600 13px 'IBM Plex Sans', system-ui, sans-serif";
  mctx.font = PN_FONT;
  const BW = Math.ceil(Math.max(150, ...NB.parts.map(p => mctx.measureText(p.name).width + 30))), BH = 46, GX = 26, GY = 26, c0 = Math.min(...col), c1 = Math.max(...col), rows = Math.max(...level) + 1;
  const X = b => (col[b] - c0) * (BW + GX) + BW / 2 + 1, Y = b => level[b] * (BH + GY) + 1;
  const Wd = (c1 - c0 + 1) * (BW + GX) - GX + 2, Ht = rows * (BH + GY) - GY + 8;
  let s = `<svg class="pmap" viewBox="0 0 ${Wd} ${Ht}" width="${Wd}" height="${Ht}" role="img" aria-label="Which part of the notes uses which"><defs><marker id="bvAh" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z"/></marker></defs>`;
  direct.forEach((d, b) => d.forEach((a, k) => {
    const x0 = X(a), y0 = Y(a) + BH, x1 = X(b) + (k - (d.length - 1) / 2) * 26, y1 = Y(b) - 2, ym = y1 - GY + 4;
    s += `<path class="pe" marker-end="url(#bvAh)" d="M${x0},${y0} L${x0},${Math.max(y0, ym - 8)} C${x0},${ym + 12} ${x1},${y1 - 20} ${x1},${y1}"/>`;
  }));
  NB.parts.forEach((p, b) => {
    s += `<a href="#p${b + 1}"><rect class="pb" x="${X(b) - BW / 2}" y="${Y(b)}" width="${BW}" height="${BH}" rx="6"/><text class="pk" x="${X(b) - BW / 2 + 12}" y="${Y(b) + 17}">PART ${p.n}</text><text class="pn" x="${X(b) - BW / 2 + 12}" y="${Y(b) + 35}">${esc(p.name)}</text></a>`;
  });
  return s + '</svg>';
}
function noteHTML(n){                     // one idea as the notes state it: name, tag, text, formulas
  if (n.at) return '';                    // stated inside another idea: its mark stands there
  const own = [n].concat(NODES.filter(m => m.at === n.id));
  const first = n.b.length && n.b[0][0] === 'p' ? n.b[0][1] : null, rest = first === null ? n.b : n.b.slice(1);
  const tag = n.g ? ` <span class="tg k-${n.k}">(${rich(n.g)})</span>` : '';
  return `<div class="st k-${n.k}" data-ideas="${own.map(m => m.id).join(' ')}">${marksHTML(own)}<p><b class="nm">${fmtHTML(n.nm || n.l)}</b>${tag}${first !== null ? ': ' + rich(first) : rest.length ? ':' : ''}</p>${blocksHTML(rest)}</div>`;
}
function buildBook(){
  const t0 = performance.now();
  let toc = '', body = '';
  const intro = NB.intro.map(b => b[0] === 'map' ? `<div class="pmapwrap">${partMapSVG()}</div>` : blocksHTML([b])).join('');
  NB.parts.forEach((P, pi) => {
    toc += `<section><h4><a href="#p${pi + 1}">Part ${P.n}. ${esc(P.name)}</a></h4><ol>`;
    body += `<div class="part" id="p${pi + 1}"><p class="k">Part ${P.n}</p><p class="t">${esc(P.name)}</p><p class="d">${fmtHTML(P.d)}</p></div>`;
    NB.secs.forEach((s, si) => {
      if (s.p !== pi) return;
      toc += `<li><span>${s.c}</span><a href="#s${si + 1}">${fmtHTML(s.t)}</a></li>`;
      const need = new Set();
      s.ids.forEach(id => byId.get(id).p.forEach(p => { if (secOf(p) !== si) need.add(secOf(p)); }));
      const rests = [...need].sort((a, b) => a - b).map(k => `<a href="#s${k + 1}" title="${esc(plain(NB.secs[k].t))}">${NB.secs[k].c}</a>`).join(' ');
      const lead = s.lead_idea ? `<div class="st sl" data-ideas="${s.lead_idea}">${marksHTML([byId.get(s.lead_idea)])}${blocksHTML(byId.get(s.lead_idea).b)}</div>`
        : s.lead ? `<div class="sl">${blocksHTML(s.lead)}</div>` : '';
      body += `<section class="chap"><h2 id="s${si + 1}"><span class="num">${s.c}</span>${fmtHTML(s.t)}</h2>
<div class="pmeta"><p><span class="k">Rests on</span>${rests || '<span class="none">nothing: the notes start here</span>'}<span class="k cnt">${L(s.ids.length, 'idea', 'ideas')}</span><a class="pm-graph" href="#g-s${si + 1}" title="This section on the graph of ideas">on the graph ↗</a></p></div>
${lead}${s.ids.filter(id => id !== s.lead_idea).map(id => noteHTML(byId.get(id))).join('')}</section>`;
    });
    toc += '</ol></section>';
  });
  $('bvTitle').textContent = NB.title;
  $('bvLead').innerHTML = `${fmtHTML(NB.sub)} <span class="cnt">${ST.nodes} ideas, ${ST.edges} links, ${NB.secs.length} sections, ${NB.parts.length} parts.</span>`;
  bookBody.innerHTML = `<section class="chap intro"><h2 id="how">How these notes are built</h2>${intro}</section><nav class="toc" id="toc" aria-label="Contents">${toc}</nav>${body}`;
  const t1 = performance.now();
  typeset(bookBody);
  window.__bookMs = [Math.round(t1 - t0), Math.round(performance.now() - t1)];   // building the text, typesetting the formulas
}
buildBook();

/* ---------- search ---------- */
let q, ql, lastQ = '';
function buildSearch(){
  ql.textContent = '';
  NODES.forEach(n => { const o = document.createElement('option'); o.value = plain(n.l); ql.appendChild(o); });
  q.value = ''; q.setCustomValidity(''); lastQ = '';
}
function doSearch(force){
  const s = q.value.trim().toLowerCase(); if (!s || (!force && s === lastQ)) return;
  lastQ = s;
  const has = t => !!t && plain(t).toLowerCase().includes(s);
  const inText = n => n.b.some(b => b[0] === 'p' ? has(b[1]) : (b[0] === 'ul' || b[0] === 'ol') ? b[1].some(has) : b[0] === 'tb' ? b[1].some(r => r.some(has)) : false);
  const m = NODES.find(n => plain(n.l).toLowerCase() === s) || NODES.find(n => has(n.l)) || NODES.find(n => has(n.nm)) || NODES.find(n => has(n.g)) || NODES.find(inText);
  if (m){ if (!isVisible(m)) showAll(); select(m.id); centerOn(m.id); q.setCustomValidity(''); }
  else { q.setCustomValidity('Nothing found'); q.reportValidity(); }
}

/* ---------- toolbar ---------- */
const LY = {nbook: 'gvLyBook', layers: 'gvLyLayers'};
const LY_TITLE = {layers: 'Layers: every idea stands below all its prerequisites',
  nbook: 'By the notes: parts and sections from top to bottom; every idea stands below what it rests on'};
const HINT = {
  other: 'Click a node: everything it rests on lights up, directly or through a chain. Nodes can be dragged; the wheel or two fingers zoom.',
  nbook: 'Parts and sections of the notes from top to bottom. The wheel scrolls, Ctrl + wheel or two fingers zoom; the contents are in the panel.'
};
function markLayout(){
  for (const k in LY){ const b = $(LY[k]); b.setAttribute('aria-pressed', String(layout === k)); b.title = LY_TITLE[k]; }
  if (!hintEl.classList.contains('gone')) hintEl.textContent = HINT[layout === 'nbook' ? 'nbook' : 'other'];
}
function setHash(){                        // the address follows the idea selected on the graph
  if (!shown) return;
  const h = 'g' + (selected ? '-' + hid(selected) : '');
  if (window.CourseAddr) window.CourseAddr(h); else { try { history.replaceState(null, '', '#' + h); } catch (e) {} }
}
function setLayout(ly, opt){
  opt = opt || {};
  if (!has(LY, ly)) return;
  finishMorph(); cancelAnimationFrame(anim);
  const oldPos = new Map(pos), V0 = {...view}, was = layout;
  layout = ly; markLayout();
  try { localStorage.setItem('physics-graph-layout', ly); } catch (e) {}
  applyLayout();
  let V1;
  if (opt.focus && pos.has(opt.focus)){
    const a = visibleArea(), p = pos.get(opt.focus), k = Math.max(ly === 'nbook' ? nbTopView().k : V0.k, .85);
    V1 = {k, x: a.w / 2 - p.x * k, y: a.h / 2 - p.y * k};
    autoView = false;
  } else if (ly === 'nbook' && opt.sec !== undefined && bandOf(opt.sec)){ V1 = nbTopView(bandOf(opt.sec).y0 - 24); autoView = false; }
  else if (ly === 'nbook'){ V1 = nbTopView(); autoView = true; }
  else { V1 = fitView(); autoView = true; }
  runMorph(oldPos, V0, V1);
  if (opt.focus && byId.has(opt.focus)){ if (!isVisible(byId.get(opt.focus))) showAll(); select(opt.focus); }
  else if (was !== ly) renderPanel();
  if (opt.sec !== undefined) flashBand(opt.sec);
}

/* ---------- wiring (once, at the first opening) ---------- */
function wire(){
  svg.addEventListener('wheel', ev => {
    ev.preventDefault();
    finishMorph(); cancelAnimationFrame(anim);
    autoView = false;
    if (layout === 'nbook' && !ev.ctrlKey && !ev.metaKey){    // a long book scrolls; Ctrl/⌘ or a pinch zooms
      const u = ev.deltaMode === 1 ? 18 : ev.deltaMode === 2 ? canvas.clientHeight * 0.9 : 1;
      const dx = ev.shiftKey && !ev.deltaX ? ev.deltaY : ev.deltaX, dy = ev.shiftKey && !ev.deltaX ? 0 : ev.deltaY;
      view.x -= dx * u; view.y -= dy * u; setView(); return;
    }
    const r = svg.getBoundingClientRect();
    zoomAt(Math.exp(-ev.deltaY * (ev.ctrlKey ? 0.01 : 0.0016)), ev.clientX - r.left, ev.clientY - r.top);
  }, {passive: false});

  /* pointer: drag nodes, pan, pinch, click */
  const pts = new Map();
  let drag = null, pinch = null;
  svg.addEventListener('pointerdown', ev => {
    finishMorph(); cancelAnimationFrame(anim);
    hintEl.classList.add('gone');
    const r = svg.getBoundingClientRect();
    pts.set(ev.pointerId, {x: ev.clientX - r.left, y: ev.clientY - r.top});
    try { svg.setPointerCapture(ev.pointerId); } catch (e) {}
    if (pts.size === 2){
      const [a, b] = [...pts.values()];
      pinch = {d: Math.hypot(a.x - b.x, a.y - b.y), k: view.k};
      if (drag && drag.mode === 'node') byId.get(drag.id).el.classList.remove('dragging');
      drag = null; return;
    }
    const g = ev.target.closest && ev.target.closest('.node');
    const rd = ev.target.closest && ev.target.closest('[data-read]');
    const p = pts.get(ev.pointerId);
    if (g && gNodes.contains(g)){ const id = g.getAttribute('data-id'), qq = pos.get(id);
      drag = {mode: 'node', id, sx: p.x, sy: p.y, ox: qq.x, oy: qq.y, moved: false}; }
    else drag = {mode: 'pan', sx: p.x, sy: p.y, ox: view.x, oy: view.y, moved: false, read: rd ? rd.getAttribute('data-read') : null};
  });
  svg.addEventListener('pointermove', ev => {
    if (!pts.has(ev.pointerId)) return;
    const r = svg.getBoundingClientRect();
    pts.set(ev.pointerId, {x: ev.clientX - r.left, y: ev.clientY - r.top});
    if (pinch && pts.size >= 2){
      const [a, b] = [...pts.values()], d = Math.hypot(a.x - b.x, a.y - b.y);
      zoomAt((pinch.k * d / pinch.d) / view.k, (a.x + b.x) / 2, (a.y + b.y) / 2); return;
    }
    if (!drag) return;
    const p = pts.get(ev.pointerId), dx = p.x - drag.sx, dy = p.y - drag.sy;
    if (!drag.moved && Math.hypot(dx, dy) < 4) return;
    drag.moved = true; autoView = false;
    if (drag.mode === 'pan'){ svg.classList.add('panning'); view.x = drag.ox + dx; view.y = drag.oy + dy; setView(); }
    else {
      const n = byId.get(drag.id); n.el.classList.add('dragging');
      const [lo, hi] = yRange(drag.id), y = drag.oy + dy / view.k;   // an arrow never turns upwards
      pos.set(drag.id, {x: drag.ox + dx / view.k, y: lo > hi ? drag.oy : Math.max(lo, Math.min(hi, y))});
      placeNode(n); edgesOf.get(drag.id).forEach(e => drawEdge(e));
    }
  });
  function endPointer(ev){
    if (!pts.has(ev.pointerId)) return;
    pts.delete(ev.pointerId);
    if (pinch){ if (pts.size < 2) pinch = null; drag = null; return; }
    if (!drag) return;
    svg.classList.remove('panning');
    if (drag.mode === 'node'){
      const n = byId.get(drag.id); n.el.classList.remove('dragging');
      if (drag.moved){ const qq = pos.get(drag.id); moves[drag.id] = [Math.round(qq.x), Math.round(qq.y)]; saveMoves(moves); }
      else select(drag.id === selected ? null : drag.id);
    } else if (!drag.moved){ if (drag.read && ev.type === 'pointerup') readBook(drag.read); else select(null); }
    drag = null;
  }
  svg.addEventListener('pointerup', endPointer);
  svg.addEventListener('pointercancel', endPointer);

  /* hover: direct edges */
  const incoming = id => (edgesOf.get(id) || []).filter(e => e.t === id);
  gNodes.addEventListener('pointerover', ev => { const g = ev.target.closest('.node'); if (!g || drag || (ev.relatedTarget && g.contains(ev.relatedTarget))) return; incoming(g.getAttribute('data-id')).forEach(e => e.el.classList.add('hl')); refreshMarkers(); });
  gNodes.addEventListener('pointerout', ev => { const g = ev.target.closest('.node'); if (!g || (ev.relatedTarget && g.contains(ev.relatedTarget))) return; incoming(g.getAttribute('data-id')).forEach(e => e.el.classList.remove('hl')); refreshMarkers(); });
  gNodes.addEventListener('keydown', ev => {
    const g = ev.target.closest('.node'); if (!g) return;
    if (ev.key === 'Enter' || ev.key === ' '){ ev.preventDefault(); const id = g.getAttribute('data-id'); select(id); centerOn(id); }
  });
  document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && shown && selected) select(null); });

  q.addEventListener('change', () => doSearch(false));
  q.addEventListener('keydown', ev => { if (ev.key === 'Enter'){ ev.preventDefault(); doSearch(true); } });
  q.addEventListener('input', () => q.setCustomValidity(''));
  for (const k in LY) $(LY[k]).addEventListener('click', () => setLayout(k));
  $('gvFit').addEventListener('click', () => { fit(); if (layout === 'nbook'){ autoView = false; } });
  $('gvZin').addEventListener('click', () => { finishMorph(); const a = visibleArea(); zoomAt(1.25, a.w / 2, a.h / 2); });
  $('gvZout').addEventListener('click', () => { finishMorph(); const a = visibleArea(); zoomAt(0.8, a.w / 2, a.h / 2); });
  $('gvReset').addEventListener('click', () => {
    finishMorph(); cancelAnimationFrame(anim);
    try { localStorage.removeItem(KEY()); } catch (e) {}
    const oldPos = new Map(pos), V0 = {...view};
    applyLayout(); autoView = true; runMorph(oldPos, V0, homeView());
  });
  $('gvFToggle').addEventListener('click', ev => { const bar = document.querySelector('#gv .bar'); const on = bar.classList.toggle('show-filters'); ev.currentTarget.setAttribute('aria-expanded', on); });
  let rz = null;
  window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => {
    if (!shown){ stale = true; return; }
    if (selected || morph || !autoView) return;
    Object.assign(view, homeView()); setView();
  }, 150); });
}

/* ---------- start and the outside interface ---------- */
let started = false, ready = false, shown = false, stale = false, pending = null;
function start(){
  svg = $('gvSvg'); world = $('gvWorld'); gEdges = $('gvEdges'); gNodes = $('gvNodes'); gHeads = $('gvHeads'); gGhosts = $('gvGhosts');
  canvas = $('gvCanvas'); laneTags = $('gvLaneTags'); panel = $('gvPanel'); hintEl = $('gvHint'); q = $('gvQ'); ql = $('gvQlist');
  try { const l = localStorage.getItem('physics-graph-layout'); if (l && has(LY, l)) layout = l; } catch (e) {}
  $('gvCount').textContent = `${ST.nodes} ideas · ${ST.edges} links`;
  buildNodes(); buildEdges(); buildFilters(); buildSearch(); markLayout();
  wire();
  applyLayout(); renderPanel(); refreshMarkers();
  Object.assign(view, homeView()); setView(); autoView = true;
  ready = true;
  if (pending !== null){ const t = pending; pending = null; goTarget(t); }
}
function goTarget(t){
  if (!t) return;
  if (!byId.has(t) && byId.has(t.replace('-', '.'))) t = t.replace('-', '.');   // qp-state in an address is the idea qp.state
  const m = /^s(\d+)$/.exec(t);
  if (byId.has(t)){
    if (!isVisible(byId.get(t))) showAll();
    if (selected !== t) select(t); else setHash();
    centerOn(t);
  } else if (m && +m[1] >= 1 && +m[1] <= NB.secs.length){
    const si = +m[1] - 1;
    if (selected) select(null);
    if (layout !== 'nbook') setLayout('nbook', {sec: si});
    else { const b = bandOf(si); if (b){ finishMorph(); autoView = false; animateView(nbTopView(b.y0 - 24)); flashBand(si); } }
    setHash();
  }
}
window.GraphApp = {
  typeset(){ typesetPanel(); },
  open(target){
    shown = true;
    if (!started){
      started = true; pending = target || null;
      const go = () => { if (!ready) start(); };
      if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(go);
      else go();
      return;
    }
    if (!ready){ pending = target || null; return; }
    if (stale){ stale = false; if (autoView && !selected){ Object.assign(view, homeView()); setView(); } }
    if (target) goTarget(target); else setHash();
  },
  hide(){ shown = false; finishMorph(); cancelAnimationFrame(anim); }
};
})();
