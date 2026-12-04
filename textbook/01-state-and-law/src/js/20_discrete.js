/* Рисунки первой половины главы: системы с конечным числом состояний. */

function Strip(rows) {                           // лента «история по шагам»: строки rows, столбцы добавляются
  const el = h('div', { class: 'strip', tabindex: '0', role: 'group', 'aria-label': 'История системы по шагам' });
  const hdr = h('div', { class: 'hdr' }, rows.map((t) => h('div', {}, h('span', { html: t }))));
  el.append(hdr);
  let last = null, count = 0;
  return {
    el,
    push(vals, hi = []) {
      if (last) last.classList.remove('last');
      last = h('div', { class: 'cell last' }, vals.map((v, i) => h('div', { class: i === 0 ? 'n' : hi.includes(i) ? 'hi' : null }, v)));
      el.append(last);
      if (++count > 80) { hdr.nextSibling.remove(); count--; }
      el.scrollLeft = el.scrollWidth;
    },
    clear() { while (hdr.nextSibling) hdr.nextSibling.remove(); last = null; count = 0; },
  };
}
const OR = ['О', 'Р'];                            // 0 — орёл, 1 — решка

/* Рис. 1. Два пространства состояний */
W.states = (stage) => {
  const row = h('div', { class: 'mini' });
  const a = h('div'), b = h('div');
  miniDiagram(a, { w: 190, h: 96, r: 24, nodes: [{ x: 56, y: 48, t: 'О' }, { x: 134, y: 48, t: 'Р' }], edges: [], aria: 'Два состояния монеты: орёл и решка' });
  a.append(h('b', { text: 'Монета' }), 'два состояния');
  const R = 62, nodes = ringPts(6, 100, 84, R).map((p, i) => ({ x: p.x, y: p.y, t: String(i) }));
  miniDiagram(b, { w: 200, h: 168, r: 17, nodes, edges: [], aria: 'Шесть состояний колёсика: цифры от 0 до 5' });
  b.append(h('b', { text: 'Колёсико счётчика' }), 'шесть состояний');
  row.append(a, b);
  stage.append(row);
};

/* Рис. 3. Монета и её закон */
W.coin = (stage) => {
  const laws = { stay: [0, 1], flip: [1, 0] };
  let law = 'flip', n = 0, acc = 0, s0 = 0;       // acc — время с последнего шага при автоматическом воспроизведении; s0 — состояние на шаге 0
  const coin = h('button', { type: 'button', class: 'coin h', 'aria-label': 'Монета. Нажмите, чтобы изменить начальное состояние', title: 'Изменить начальное состояние' }, 'О');
  const gbox = h('div', { style: 'flex:0 1 340px' });
  stage.append(h('div', { class: 'row', style: 'align-items:center;justify-content:center' }, coin, gbox));
  const G = Graph(gbox, {
    n: 2, f: laws[law], r: 24, tokens: 'one', pick: true, maxW: 360, label: (i) => OR[i],
    aria: 'Два состояния монеты и стрелки закона',
    layout: (w) => ({ pts: [{ x: w / 2 - 72, y: 84 }, { x: w / 2 + 72, y: 84 }], h: 136, out: () => -Math.PI / 2 }),
    onchange: () => restart(),
  });
  const strip = Strip(['шаг <i>n</i>', 'состояние <i>s<sub>n</sub></i>']);   // число σ появляется в тексте позже, поэтому здесь его нет
  stage.append(strip.el);
  let face = 0, faceId = 0;                       // face — сторона, которую сейчас показывает большая монета
  const showCoin = (s, animate) => {
    const id = ++faceId;                          // отложенный переворот не должен затереть более позднее состояние
    const set = () => { if (id !== faceId) return; face = s; coin.textContent = OR[s]; coin.classList.toggle('h', s === 0); coin.classList.remove('flip'); };
    if (!animate || face === s) return set();
    coin.classList.add('flip'); setTimeout(set, 170);
  };
  const record = () => strip.push([String(n), OR[G.cur]]);
  function restart() { n = 0; acc = 0; s0 = G.cur; strip.clear(); showCoin(G.cur, false); record(); }   // acc = 0: выбранное состояние успеет побыть на экране до следующего шага
  function step() {
    acc = 0;
    G.finish();                                   // сначала довести до конца предыдущий шаг, если он ещё идёт
    const to = G.f[G.cur];                        // куда ведёт закон; G.step без анимации меняет G.cur сразу, поэтому запоминаем заранее
    G.step(1, () => { n++; record(); });
    showCoin(to, true);
  }
  coin.addEventListener('click', () => { G.setCur(1 - face); restart(); });   // переворачивается та сторона, которую читатель видит, даже посреди шага
  const tick = Ticker(stage, (dt) => { acc += dt; if (acc > 0.85 && !G.busy) step(); });
  const pb = playBtn(tick);
  stage.append(h('div', { class: 'controls' },
    h('span', { text: 'Закон:' }),
    seg('Закон', [{ value: 'stay', label: 'Не менять' }, { value: 'flip', label: 'Переворачивать' }], law, (v) => { law = v; G.setLaw(laws[v]); restart(); }),
    btn('Шаг', step), pb,
    btn('В начало', () => { tick.stop(); pb.sync(); G.setCur(s0); restart(); })));
  restart();
};

/* Рис. 4. Колёсико: шесть состояний по кругу */
W.wheel = (stage) => {
  let s0 = 4, n = 0;
  const cyc = [[0, 1, 2, 3, 4, 5]];
  const gbox = h('div', { class: 'grow' }), side = h('div', { class: 'grow', style: 'display:grid;gap:12px;align-content:center' });
  stage.append(h('div', { class: 'row', style: 'align-items:center' }, gbox, side));
  const G = Graph(gbox, {
    n: 6, f: [1, 2, 3, 4, 5, 0], r: 20, tokens: 'one', pick: true, cur: s0, maxW: 300,
    aria: 'Шесть состояний по кругу: стрелки ведут от каждой цифры к следующей',
    layout: (w) => cycleLayout(cyc, w, { rn: 20, sp: Math.min(86, (w - 70) / 2.05), pad: 26, top: 4 }),
    onchange: () => { s0 = G.cur; n = 0; sl.set(0); show(); },
  });
  const out = h('p', { class: 'note', 'aria-live': 'polite' });
  const sl = range('wheel-n', 'Число шагов n', { min: 0, max: 120, value: 0 }, (v) => { n = v; G.setCur((s0 + n) % 6); show(); });
  function show() {
    const sum = s0 + n, q = Math.floor(sum / 6), r = sum % 6;
    out.innerHTML = `Начальное состояние <b>s<sub>0</sub> = ${s0}</b>, прошло <b>${n}</b> ${plural(n, 'шаг', 'шага', 'шагов')}.<br>` +
      `<span class="num">(${s0} + ${n}) mod 6 = ${sum} mod 6 = <b>${r}</b></span>` +
      (sum >= 6 ? `<br><span class="mu">потому что ${sum} = 6·${q} + ${r}</span>` : `<br><span class="mu">${sum} меньше 6, делить нечего</span>`);
  }
  side.append(out, h('div', { class: 'controls' }, sl),
    h('div', { class: 'controls' }, btn('Ещё один шаг', () => { G.finish(); if (n >= 120) return; G.step(1, () => { n++; sl.set(n); show(); }); }), btn('В начало', () => { n = 0; sl.set(0); G.setCur(s0); show(); })));
  show();
};

/* Рис. 5. Что не является законом */
W.notlaws = (stage) => {
  const row = h('div', { class: 'mini' });
  const a = h('div'), b = h('div');
  const N3 = [{ x: 44, y: 92, t: '0' }, { x: 110, y: 34, t: '1' }, { x: 176, y: 92, t: '2' }];
  miniDiagram(a, { w: 220, h: 128, nodes: N3, edges: [[0, 1], [1, 2, 'bad'], [1, 0, 'bad'], [2, 0, '', 0.2]], aria: 'Из состояния 1 выходят две стрелки' });
  a.append(h('b', { text: 'Две стрелки из состояния 1' }), 'будущее не определено');
  miniDiagram(b, { w: 220, h: 128, nodes: [N3[0], N3[1], { x: 176, y: 92, t: '2', cls: 'empty' }], edges: [[0, 1], [1, 0]], aria: 'Из состояния 2 не выходит ни одной стрелки' });
  b.append(h('b', { text: 'Ни одной стрелки из состояния 2' }), 'правило молчит');
  row.append(a, b);
  stage.append(row);
};

/* Рис. 6. Все четыре закона монеты */
W.coinlaws = (stage) => {
  const row = h('div', { class: 'mini' });
  const nodes = [{ x: 42, y: 70, t: 'О', loop: -Math.PI / 2 }, { x: 128, y: 70, t: 'Р', loop: -Math.PI / 2 }];
  const all = [
    ['Не менять', 'О → О, Р → Р', [[0, 0], [1, 1]]],
    ['Переворачивать', 'О → Р, Р → О', [[0, 1], [1, 0]]],
    ['Всегда орёл', 'О → О, Р → О', [[0, 0], [1, 0]]],
    ['Всегда решка', 'О → Р, Р → Р', [[0, 1], [1, 1]]],
  ];
  for (const [name, rule, edges] of all) {
    const d = h('div');
    miniDiagram(d, { w: 170, h: 104, r: 19, nodes, edges, aria: name + ': ' + rule });
    d.append(h('b', { text: name }), rule);
    row.append(d);
  }
  stage.append(row);
};

/* Рис. 7. Конструктор законов */
W.builder = (stage) => {
  const N = 6, lab = (i) => String(i);
  const presets = {
    ring: ['Круг из шести', [1, 2, 3, 4, 5, 0]],
    two: ['Два круга по три', [2, 3, 4, 5, 0, 1]],
    pairs: ['Три пары', [3, 4, 5, 0, 1, 2]],
    merge: ['Два состояния сливаются', [1, 2, 3, 4, 5, 3]],
    all0: ['Всё в ноль', [0, 0, 0, 0, 0, 0]],
  };
  const gbox = h('div', { class: 'grow', style: 'flex-basis:330px' }), side = h('div', { class: 'grow', style: 'display:grid;gap:12px;align-content:start' });
  stage.append(h('div', { class: 'row' }, gbox, side));
  const G = Graph(gbox, {
    n: N, f: presets.merge[1], r: 21, tokens: 'all', editable: true, maxW: 420, label: lab, bend: 0.1,
    aria: 'Шесть состояний и стрелки закона, который можно менять',
    layout: (w) => { const R = Math.min(w / 2 - 62, 128), cy = R + 62; return { pts: ringPts(N, w / 2, cy, R), h: 2 * cy }; },
    edgeClass: (i, j, kin) => (kin[j] > 1 ? 'bad' : ''),
    nodeClass: (i, kin) => (kin[i] === 0 ? 'empty' : ''),
    onchange: () => { G.resetTokens(); sync(); },
    oncarry: (i, inHand) => {                     // подсказка под схемой: что делать со стрелкой
      hint.classList.toggle('mu', i < 0);
      hint.innerHTML = i < 0 ? IDLE : inHand
        ? `Стрелка из состояния <b>${i}</b> у вас в руке: нажмите на нужный кружок. Нажатие мимо кружков её отпустит.`
        : `Стрелка из состояния <b>${i}</b>: отпустите её над нужным кружком.`;
    },
  });
  const IDLE = 'Возьмитесь за любую стрелку и перенесите её остриё на другой кружок. Можно и в два нажатия: на стрелку, потом на кружок.';
  const hint = h('p', { class: 'note mu hintline', 'aria-live': 'polite', html: IDLE });
  gbox.append(hint);
  // закон таблицей
  const sels = [];
  const tab = h('div', { class: 'lawtab', role: 'group', 'aria-label': 'Закон в виде таблицы' }, h('div', { class: 'lh' }, h('span', { text: 's' }), h('span', { text: 'f(s)' })));
  for (let i = 0; i < N; i++) {
    const s = select('bld-f' + i, 'Куда ведёт стрелка из состояния ' + i, Array.from({ length: N }, (_, j) => ({ value: j, label: String(j) })), G.f[i], (v) => { const f = G.f.slice(); f[i] = +v; G.setLaw(f); G.resetTokens(); sync(); });
    sels.push(s);
    tab.append(h('div', { class: 'lt' }, h('span', { text: String(i) }), s));
  }
  const verdict = h('p', { class: 'note', 'aria-live': 'polite' }), occ = h('p', { class: 'note' });
  const list = (a) => (a.length === 1 ? a[0] : a.slice(0, -1).join(', ') + ' и ' + a[a.length - 1]);
  const back = btn('Шаг назад', () => { if (G.step(-1, sync)) return; });
  function sync() {
    const f = G.f, kin = inDegrees(f);
    sels.forEach((s, i) => { s.value = f[i]; });
    const merges = [], dead = [];
    kin.forEach((k, j) => { if (k > 1) merges.push(`в состояние <b>${j}</b> ведут стрелки из ${list(G.preds(j))}`); if (k === 0) dead.push(j); });
    if (!merges.length) {
      verdict.className = 'note ok';
      verdict.innerHTML = 'В каждое состояние входит ровно одна стрелка. <b>Закон обратим:</b> по нынешнему состоянию однозначно восстанавливается предыдущее.';
    } else {
      verdict.className = 'note warn';
      verdict.innerHTML = `<b>Закон необратим:</b> ${merges.join('; ')}. Попав туда, система «забывает», откуда пришла. ` +
        (dead.length ? `Зато в ${dead.length === 1 ? 'состояние' : 'состояния'} ${list(dead)} не ведёт ни одна стрелка: попасть туда нельзя.` : '');
    }
    const used = new Set(G.tok).size;
    occ.innerHTML = `Жетоны занимают <b>${used}</b> ${plural(used, 'состояние', 'состояния', 'состояний')} из 6.` + (used < 6 ? ' Жетоны, оказавшиеся вместе, больше не разойдутся.' : '');
    back.disabled = !isBijection(f);
    back.title = back.disabled ? 'У необратимого закона прошлое не определено' : '';
  }
  side.append(h('p', { class: 'lawcap', text: 'Тот же закон таблицей: под каждым состоянием — следующее за ним.' }), tab, verdict, occ);
  const ps = select('bld-preset', 'Готовый закон', [{ value: '', label: 'Готовые законы…' }].concat(Object.entries(presets).map(([k, v]) => ({ value: k, label: v[0] })), [{ value: 'rf', label: 'Случайный закон' }, { value: 'rp', label: 'Случайный обратимый' }]), '', (v) => {
    if (!v) return;
    const f = v === 'rf' ? Array.from({ length: N }, () => Math.floor(Math.random() * N)) : v === 'rp' ? randomPerm(N) : presets[v][1];
    G.setLaw(f); G.resetTokens(); sync(); ps.value = '';
  });
  stage.append(h('div', { class: 'controls' }, btn('Шаг вперёд', () => G.step(1, sync), 'pri'), back, btn('Вернуть жетоны на места', () => { G.resetTokens(); sync(); }), ps));
  sync();
};

/* Рис. 8. Циклы обратимого закона */
W.cycles = (stage) => {
  let N = 14, mode = 'mix', rnd = mulberry(20), acc = 0;
  let f = randomPerm(N, rnd);
  const gbox = h('div');
  stage.append(gbox);
  const rOf = () => (N <= 16 ? 14 : N <= 24 ? 12 : 10.5);
  const layMix = (w) => { const H = clamp(w * 0.56, 250, 350), r = rOf(), a = w / 2 - r - 26, b = H / 2 - r - 26; return { pts: Array.from({ length: N }, (_, i) => ({ x: w / 2 + a * Math.cos(-Math.PI / 2 + TAU * i / N), y: H / 2 + b * Math.sin(-Math.PI / 2 + TAU * i / N) })), h: H, rn: r }; };
  const layCyc = (w, G) => { const r = rOf(), L = cycleLayout(cyclesOf(G ? G.f : f), w, { rn: r, sp: r * 3.5, pad: 22, top: 10 }); L.h = Math.max(L.h, 120); return L; };
  const note = h('p', { class: 'note', 'aria-live': 'polite' });
  const G = Graph(gbox, {
    n: N, f, tokens: 'one', pick: true, cur: 0, maxW: 720, bend: 0.1, label: (i) => String(i + 1),
    aria: 'Состояния и стрелки случайного обратимого закона',
    layout: layMix, onchange: () => { steps = 0; acc = 0; show(); },
  });
  let steps = 0;
  function show() {
    const cs = cyclesOf(G.f).sort((a, b) => b.length - a.length), mine = cs.find((c) => c.includes(G.cur));
    note.innerHTML = `Циклы: <span class="num">${cs.map((c) => c.length).join(' + ')} = ${N}</span>. Система сейчас в состоянии <b>${G.cur + 1}</b>; оно лежит в цикле длины <b>${mine.length}</b>, так что через ${mine.length} ${plural(mine.length, 'шаг', 'шага', 'шагов')} система вернётся сюда же.` +
      (steps ? ` <span class="mu">Сделано шагов: ${steps}.</span>` : '');
  }
  const sg = seg('Раскладка', [{ value: 'mix', label: 'Вперемешку' }, { value: 'cyc', label: 'По циклам' }], mode, (v) => { mode = v; G.setLayout(v === 'mix' ? layMix : layCyc); });
  function fresh() { tick.stop(); pb.sync(); f = randomPerm(N, rnd); G.layoutFn = mode === 'mix' ? layMix : layCyc; G.cur = 0; G.reset(N, f); steps = 0; show(); }
  const step = (ms) => { acc = 0; G.step(1, () => { steps++; show(); }, ms); };
  const tick = Ticker(stage, (dt) => { acc += dt; if (acc > 0.62 && !G.busy) step(380); });
  const pb = playBtn(tick);
  stage.append(note, h('div', { class: 'controls' }, sg, pb, btn('Шаг', () => step()), btn('Другой закон', fresh),
    range('cyc-n', 'Состояний', { min: 5, max: 30, value: N }, (v) => { N = v; fresh(); })));
  show();
};

/* Рис. 9. Две монеты, закон «перевернуть обе» */
W.twocoins = (stage) => {
  const d = h('div', { style: 'display:flex;justify-content:center' });
  miniDiagram(d, {
    w: 420, h: 150, r: 23, aria: 'Четыре состояния двух монет: стрелки соединяют ОО с РР и ОР с РО',
    nodes: [{ x: 52, y: 62, t: 'ОО', fs: 15 }, { x: 160, y: 62, t: 'РР', fs: 15 }, { x: 260, y: 62, t: 'ОР', fs: 15 }, { x: 368, y: 62, t: 'РО', fs: 15 }],
    edges: [[0, 1], [1, 0], [2, 3], [3, 2]],
    labels: [{ x: 106, y: 138, t: 'монеты лежат одинаково' }, { x: 314, y: 138, t: 'монеты лежат по-разному' }],
  });
  stage.append(d);
};

/* Рис. 10. Монеты по кругу: число орлов сохраняется */
W.rot = (stage) => {
  let n = 3, steps = 0, acc = 0, start = 0;       // start — состояние на шаге 0
  const strOf = (s, nn = n) => Array.from({ length: nn }, (_, k) => ((s >> (nn - 1 - k)) & 1 ? 'О' : 'Р')).join('');   // место 1 — старший бит
  const heads = (s) => { let c = 0; for (let k = 0; k < n; k++) c += (s >> k) & 1; return c; };
  const rotR = (s, nn = n) => (s >> 1) | ((s & 1) << (nn - 1));              // каждая монета переходит на следующее место по часовой стрелке
  const lawFor = (nn) => Array.from({ length: 1 << nn }, (_, s) => rotR(s, nn));
  const tbl = h('div', { style: 'flex:none' }), gbox = h('div', { class: 'grow', style: 'flex-basis:300px' });
  stage.append(h('div', { class: 'row', style: 'align-items:center;justify-content:center' }, tbl, gbox));
  // «стол» с монетами
  const TS = 150, tsvg = sv('svg', { class: 'gs', width: TS, height: TS + 22, viewBox: `0 0 ${TS} ${TS + 22}`, role: 'img', 'aria-label': 'Монеты, разложенные по кругу' });
  const tg = sv('g', { style: 'transform-origin:75px 75px;transform-box:view-box' });
  tsvg.append(sv('circle', { class: 'ring', cx: 75, cy: 75, r: 46 }), tg, sv('text', { class: 'lab', x: 75, y: TS + 14 }, 'место № 1 сверху'), sv('path', { d: 'M75,6 l-5,-6 h10 z', fill: 'var(--muted)' }));
  tbl.append(tsvg);
  function drawTable(s) {
    tg.textContent = ''; tg.style.transition = 'none'; tg.style.transform = 'rotate(0deg)';
    const str = strOf(s);
    ringPts(n, 75, 75, 46).forEach((p, k) => {
      const hd = str[k] === 'О';
      tg.append(sv('g', { transform: `translate(${p.x.toFixed(1)},${p.y.toFixed(1)})` },
        sv('circle', { r: 17, fill: hd ? 'var(--ink)' : 'var(--paper)', stroke: 'var(--ink)', 'stroke-width': 1.5 }),
        sv('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', 'font-size': 15, 'font-weight': 600, fill: hd ? 'var(--paper)' : 'var(--ink)' }, str[k])));
    });
  }
  const glyph = (i, g, r) => {
    const str = strOf(i), pr = Math.max(2.4, r * 0.17);
    ringPts(n, 0, 0, r * 0.5).forEach((p, k) => g.append(sv('circle', { class: 'pip' + (str[k] === 'О' ? ' on' : ''), cx: p.x.toFixed(1), cy: p.y.toFixed(1), r: pr })));
  };
  const lay = (w, G) => cycleLayout(cyclesOf(G ? G.f : lawFor(n)), w, { rn: 19, sp: 54, pad: 40, gap: 4, top: 4 });
  const G = Graph(gbox, {
    n: 8, f: lawFor(3), r: 19, tokens: 'one', pick: true, cur: 0b100, maxW: 520, glyph, layout: lay,
    aria: 'Все состояния монет, разложенные по циклам закона',
    decorate: (G, gE) => { for (const r of G.lay.rings) gE.append(sv('text', { class: 'lab', x: r.cx, y: r.cy + r.R + G.r + 17 }, 'орлов: ' + heads(r.ids[0]))); },
    onchange: () => restart(),
  });
  const strip = Strip(['шаг <i>n</i>', 'состояние', 'число орлов', 'монета на месте № 1']);
  stage.append(strip.el);
  const record = () => { const s = strOf(G.cur); strip.push([String(steps), s, String(heads(G.cur)), s[0]], [2]); };
  function restart() { steps = 0; acc = 0; start = G.cur; strip.clear(); drawTable(G.cur); record(); }
  function step() {
    acc = 0;
    G.finish();                                   // довести до конца предыдущий шаг: стол уже нарисован в новом положении, без поворота
    void getComputedStyle(tg).transform;          // чтение стиля фиксирует это исходное положение, и поворот начнётся с нуля
    tg.style.transition = 'transform .5s ease-in-out'; tg.style.transform = `rotate(${360 / n}deg)`;
    G.step(1, () => { steps++; drawTable(G.cur); record(); }, 520);   // в конце шага стол перерисовывается без поворота
  }
  const tick = Ticker(stage, (dt) => { acc += dt; if (acc > 0.95 && !G.busy) step(); });
  const pb = playBtn(tick);
  stage.append(h('div', { class: 'controls' },
    seg('Число монет', [{ value: 3, label: '3 монеты' }, { value: 4, label: '4 монеты' }], 3, (v) => { tick.stop(); pb.sync(); n = v; G.cur = v === 3 ? 0b100 : 0b1100; G.reset(1 << n, lawFor(n)); restart(); }),
    btn('Шаг', step), pb, btn('В начало', () => { tick.stop(); pb.sync(); G.setCur(start); restart(); })));
  restart();
};
