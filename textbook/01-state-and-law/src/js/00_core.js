'use strict';
/* Общие инструменты: создание элементов, числа по-русски, цвета темы, холст, анимация, управление. */
const D = document;
const NS = 'http://www.w3.org/2000/svg';
const W = {};                                   // рисунки: имя из data-w → функция, которая строит рисунок внутри .stage
const TAU = Math.PI * 2;
const clamp = (x, a, b) => (x < a ? a : x > b ? b : x);
const lerp = (a, b, t) => a + (b - a) * t;
const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const MINUS = '−', NBSP = ' ', NNBSP = ' ';
const FONT = '"IBM Plex Sans", system-ui, sans-serif';
const MONO = '"IBM Plex Mono", ui-monospace, Menlo, monospace';

function h(tag, attrs, ...kids) {
  const el = D.createElement(tag);
  if (attrs) for (const k in attrs) {
    const v = attrs[k];
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'text') el.textContent = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : D.createTextNode(kid));
  return el;
}
function sv(tag, attrs, ...kids) {
  const el = D.createElementNS(NS, tag);
  if (attrs) for (const k in attrs) if (attrs[k] != null) el.setAttribute(k, attrs[k]);
  for (const kid of kids.flat()) if (kid != null && kid !== false) el.append(kid.nodeType ? kid : D.createTextNode(kid));
  return el;
}

/* ---- числа ---- */
function fmt(x, d = 2) {
  const s = Math.abs(x).toFixed(d);
  return (x < 0 && +s !== 0 ? MINUS : '') + s.replace('.', ',');
}
const group = (s) => String(s).replace(/\B(?=(\d{3})+(?!\d))/g, NNBSP);
const SUPS = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
const sup = (n) => String(n).replace(/[0-9-]/g, (c) => SUPS[c]);
function sci(x, d = 2) {                         // 1,27·10³⁰
  if (x === 0) return '0';
  let e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (+m.toFixed(d) >= 10) { m /= 10; e++; }
  return fmt(m, d) + '·10' + sup(e);
}
function plural(n, one, few, many) {             // 1 шаг, 2 шага, 5 шагов
  const a = Math.abs(n) % 100, b = a % 10;
  return a > 10 && a < 20 ? many : b === 1 ? one : b >= 2 && b <= 4 ? few : many;
}
function fmtLen(m) {                             // длина в удобных единицах
  const a = Math.abs(m);
  if (a === 0) return '0';
  const pick = a >= 1 ? [1, 'м'] : a >= 1e-3 ? [1e-3, 'мм'] : a >= 1e-6 ? [1e-6, 'мкм'] : [1e-9, 'нм'];
  const v = a / pick[0];
  return fmt(v, v >= 100 ? 0 : v >= 10 ? 1 : 2) + NBSP + pick[1];
}

/* ---- цвета темы для холста ---- */
const Theme = { c: {}, subs: [] };
function readTheme() {
  const cs = getComputedStyle(D.documentElement);
  for (const k of ['bg', 'paper', 'ink', 'muted', 'line', 'soft', 'blue', 'amber', 'teal', 'violet', 'mark', 's1', 's2', 's3', 'onblue']) Theme.c[k] = cs.getPropertyValue('--' + k).trim();
}
readTheme();
function themeChanged() { readTheme(); for (const f of Theme.subs) { try { f(); } catch (e) { console.error(e); } } }
new MutationObserver(themeChanged).observe(D.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', themeChanged);
if (D.fonts && D.fonts.ready) D.fonts.ready.then(themeChanged);
const onTheme = (f) => { Theme.subs.push(f); };
function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;
}
function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }

/* ---- холст: размер по контейнеру, чёткость на плотных экранах ---- */
function Canvas(parent, o) {
  const cv = h('canvas', { role: 'img', 'aria-label': o.label || '' });
  const box = h('div', { class: 'cv' }, h('div', { class: 'cvwrap' }, cv));
  parent.append(box);
  let ready = false;                             // первый раз рисуем после того, как рисунок закончит собираться
  const api = {
    cv, box: cv.parentNode, ctx: cv.getContext('2d'), w: 0, h: 0, dpr: 1,
    redraw() {
      if (!ready || !api.w) return;
      const c = api.ctx;
      c.setTransform(api.dpr, 0, 0, api.dpr, 0, 0);
      c.clearRect(0, 0, api.w, api.h);
      o.draw(c, api.w, api.h);
    },
  };
  function size() {
    const w = Math.floor(Math.min(box.clientWidth, o.maxW || 1e9));
    if (w < 60) return;                           // рисунок ещё не размещён или сжат до нечитаемого
    const hh = Math.round(clamp(w * (o.ratio || 0.6), o.minH || 0, o.maxH || 1e9));
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    if (w === api.w && hh === api.h && dpr === api.dpr) return;
    api.w = w; api.h = hh; api.dpr = dpr;
    cv.style.width = w + 'px'; cv.style.height = hh + 'px';
    cv.width = Math.round(w * dpr); cv.height = Math.round(hh * dpr);
    if (ready) { if (o.resize) o.resize(w, hh); api.redraw(); }
  }
  new ResizeObserver(size).observe(box);
  onTheme(() => api.redraw());
  size();
  queueMicrotask(() => { ready = true; if (api.w) { if (o.resize) o.resize(api.w, api.h); api.redraw(); } });
  return api;
}

/* ---- ручка: кнопка поверх холста, которую можно тащить мышью, пальцем или стрелками ---- */
function Handle(cvApi, label, onMove, o = {}) {
  const el = h('button', { type: 'button', class: 'hd', 'aria-label': label, title: label });
  cvApi.box.append(el);
  const api = { el, x: 0, y: 0, place(x, y) { api.x = x; api.y = y; el.style.transform = `translate(${x}px,${y}px)`; } };
  /* Обработчики движения висят на window: перетаскивание не зависит от того, удался ли захват указателя,
     и не «залипает», если кнопку отпустили за пределами страницы. */
  let dragId = null;
  el.addEventListener('pointerdown', (e) => {
    if (e.button > 0 || dragId != null) return;
    e.preventDefault();
    el.focus({ preventScroll: true });
    try { el.setPointerCapture(e.pointerId); } catch (err) { /* без захвата тоже работает */ }
    dragId = e.pointerId;
    const r0 = cvApi.box.getBoundingClientRect();
    const dx = api.x - (e.clientX - r0.left), dy = api.y - (e.clientY - r0.top);
    const mv = (ev) => {
      if (ev.pointerId !== dragId) return;
      if (ev.pointerType === 'mouse' && ev.buttons === 0) { up(ev); return; }     // кнопку отпустили там, где страница этого не увидела
      const r = cvApi.box.getBoundingClientRect();
      onMove(ev.clientX - r.left + dx, ev.clientY - r.top + dy);
    };
    const up = (ev) => {
      if (ev.pointerId !== dragId) return;
      dragId = null;
      for (const type of ['pointermove', 'pointerup', 'pointercancel']) window.removeEventListener(type, type === 'pointermove' ? mv : up, true);
      try { el.releasePointerCapture(ev.pointerId); } catch (err) { /* захвата могло и не быть */ }
      if (o.end) o.end();
    };
    for (const type of ['pointermove', 'pointerup', 'pointercancel']) window.addEventListener(type, type === 'pointermove' ? mv : up, true);
    if (o.start) o.start();
  });
  el.addEventListener('keydown', (e) => {
    const k = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
    if (!k) return;
    e.preventDefault();
    const s = e.shiftKey ? 1 : 6;
    if (o.start) o.start();
    onMove(api.x + k[0] * s, api.y + k[1] * s);
    if (o.end) o.end();
  });
  return api;
}

/* ---- анимация: идёт, только пока рисунок на экране ---- */
function Ticker(el, step) {
  let raf = 0, last = 0, on = false, vis = true;
  new IntersectionObserver((es) => {
    vis = es[es.length - 1].isIntersecting;
    if (vis && on && !raf) { last = 0; raf = requestAnimationFrame(frame); }
  }, { rootMargin: '150px' }).observe(el);
  function frame(t) {
    raf = 0;
    if (!on || !vis) return;
    const dt = last ? Math.min((t - last) / 1000, 0.05) : 1 / 60;
    last = t;
    step(dt);
    if (on && !raf) raf = requestAnimationFrame(frame);
  }
  return {
    get on() { return on; },
    start() { if (on) return; on = true; last = 0; if (vis && !raf) raf = requestAnimationFrame(frame); },
    stop() { on = false; if (raf) cancelAnimationFrame(raf); raf = 0; },
  };
}
function tween(ms, onFrame, onDone) {            // разовая анимация 0→1
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || ms <= 0) { onFrame(1); if (onDone) onDone(); return { cancel() {} }; }
  let raf, t0 = 0, dead = false;
  const f = (t) => {
    if (dead) return;
    if (!t0) t0 = t;
    const k = Math.min((t - t0) / ms, 1);
    onFrame(k);
    if (k < 1) raf = requestAnimationFrame(f); else if (onDone) onDone();
  };
  raf = requestAnimationFrame(f);
  return { cancel() { dead = true; cancelAnimationFrame(raf); } };
}

/* ---- управление ---- */
function btn(text, onclick, cls) { return h('button', { type: 'button', class: cls || null, onclick }, text); }
function playBtn(ticker, onToggle, labels = ['Пуск', 'Пауза']) {
  const b = btn(labels[0], () => { if (ticker.on) ticker.stop(); else ticker.start(); sync(); if (onToggle) onToggle(ticker.on); }, 'pri');
  function sync() { b.textContent = ticker.on ? labels[1] : labels[0]; }
  b.sync = sync;
  return b;
}
function seg(name, options, value, onchange) {
  const g = h('div', { class: 'seg', role: 'group', 'aria-label': name });
  const bs = options.map((o) => {
    const b = h('button', { type: 'button', 'aria-pressed': String(o.value === value), onclick() { if (g.value === o.value) return; g.set(o.value); onchange(o.value); } }, o.label);
    g.append(b);
    return b;
  });
  g.value = value;
  g.set = (v) => { g.value = v; options.forEach((o, i) => bs[i].setAttribute('aria-pressed', String(o.value === v))); };
  return g;
}
function range(id, label, a, oninput, format) {
  const out = h('output', { for: id });
  const inp = h('input', { type: 'range', id, min: a.min, max: a.max, step: a.step || 1, value: a.value });
  const upd = () => { out.textContent = format ? format(+inp.value) : inp.value; };
  inp.addEventListener('input', () => { upd(); oninput(+inp.value); });
  upd();
  const el = h('label', { class: 'ctl', for: id }, h('span', { text: label }), inp, out);
  el.input = inp;
  el.set = (v) => { inp.value = v; upd(); };
  return el;
}
function check(id, label, checked, onchange) {
  const inp = h('input', { type: 'checkbox', id });
  inp.checked = !!checked;
  inp.addEventListener('change', () => onchange(inp.checked));
  const el = h('label', { class: 'ctl', for: id }, inp, h('span', { text: label }));
  el.input = inp;
  return el;
}
function select(id, label, options, value, onchange) {
  const s = h('select', { id, 'aria-label': label }, options.map((o) => h('option', { value: o.value }, o.label)));
  s.value = value;
  s.addEventListener('change', () => onchange(s.value));
  return s;
}

/* ---- мелкие средства рисования на холсте ---- */
function arrow(ctx, x0, y0, x1, y1, head = 8) {
  const a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0);
  if (L < 1) return;
  const hl = Math.min(head, L * 0.6);
  ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hl * 0.8, y1 - Math.sin(a) * hl * 0.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - Math.cos(a - 0.42) * hl, y1 - Math.sin(a - 0.42) * hl);
  ctx.lineTo(x1 - Math.cos(a + 0.42) * hl, y1 - Math.sin(a + 0.42) * hl);
  ctx.closePath(); ctx.fill();
}
function dot(ctx, x, y, r, fill, ring) {
  if (ring) { ctx.beginPath(); ctx.arc(x, y, r + 2, 0, TAU); ctx.fillStyle = ring; ctx.fill(); }
  ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = fill; ctx.fill();
}
function label(ctx, text, x, y, o = {}) {
  ctx.font = `${o.weight || 400} ${o.size || 12}px ${o.mono ? MONO : FONT}`;
  ctx.textAlign = o.align || 'left'; ctx.textBaseline = o.base || 'alphabetic';
  if (o.halo) { ctx.lineWidth = 3.5; ctx.strokeStyle = o.halo; ctx.lineJoin = 'round'; ctx.strokeText(text, x, y); }
  ctx.fillStyle = o.color || Theme.c.muted;
  ctx.fillText(text, x, y);
}
function mulberry(seed) {                        // воспроизводимые «случайные» числа
  let a = seed >>> 0;
  return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
