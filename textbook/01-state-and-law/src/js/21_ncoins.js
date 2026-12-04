/* Рис. 2. Сколько состояний у N монет */
W.ncoins = (stage) => {
  let N = 3;
  const marks = [                                // с чем сравнить: десятичный порядок числа
    { e: 80, t: '10<sup>80</sup>', d: 'атомов в наблюдаемой Вселенной' },
    { e: 50, t: '10<sup>50</sup>', d: 'атомов в земном шаре' },
    { e: 27.85, t: '7·10<sup>27</sup>', d: 'атомов в теле человека' },
    { e: 23, t: '10<sup>23</sup>', d: 'звёзд в наблюдаемой Вселенной' },
    { e: 18.9, t: '10<sup>19</sup>', d: 'песчинок на всех пляжах Земли' },
    { e: 9.9, t: '8·10<sup>9</sup>', d: 'людей на Земле' },
    { e: 6.3, t: '2·10<sup>6</sup>', d: 'точек на экране Full HD' },
  ];
  const cv = Canvas(stage, { ratio: 0.5, maxW: 600, minH: 170, maxH: 300, draw, label: 'Прямоугольник, разделённый на клетки: по одной на каждое состояние N монет' });
  const big = h('p', { class: 'bignum', 'aria-live': 'polite' }), ladder = h('ol', { class: 'ladder' });
  function draw(ctx, w, hh) {
    const c = Theme.c, cols = Math.pow(2, Math.ceil(N / 2)), rows = Math.pow(2, Math.floor(N / 2));
    const cw = w / cols, ch = hh / rows;
    ctx.fillStyle = c.bg; ctx.fillRect(0, 0, w, hh);
    if (cw * cv.dpr >= 2.5 && ch * cv.dpr >= 2.5) {
      if (cw >= 6 && ch >= 6) {                  // клетки с границами
        ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.beginPath();
        for (let i = 1; i < cols; i++) { const x = Math.round(i * cw) + 0.5; ctx.moveTo(x, 0); ctx.lineTo(x, hh); }
        for (let j = 1; j < rows; j++) { const y = Math.round(j * ch) + 0.5; ctx.moveTo(0, y); ctx.lineTo(w, y); }
        ctx.stroke();
      } else {                                   // мелкая шахматка
        ctx.fillStyle = c.line;
        for (let j = 0; j < rows; j++) for (let i = j % 2; i < cols; i += 2) ctx.fillRect(i * cw, j * ch, cw, ch);
      }
      const rr = Math.min(7, (cw - 8) / (2.6 * N), (ch - 8) / 2.4);
      if (rr >= 2.2) {                           // сами монеты: тёмная — орёл, светлая — решка
        const showText = ch >= 62 && cw >= N * 14;
        for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
          let str = '';
          for (let k = 0; k < N; k++) { const col = k % 2 === 0, idx = Math.floor(k / 2), bits = col ? Math.ceil(N / 2) : Math.floor(N / 2); str += ((col ? i : j) >> (bits - 1 - idx)) & 1 ? 'Р' : 'О'; }
          const x0 = (i + 0.5) * cw - (N - 1) * rr * 1.3, y0 = (j + 0.5) * ch - (showText ? 8 : 0);
          for (let k = 0; k < N; k++) {
            ctx.beginPath(); ctx.arc(x0 + k * rr * 2.6, y0, rr, 0, TAU);
            ctx.fillStyle = str[k] === 'О' ? c.ink : c.paper; ctx.fill();
            ctx.strokeStyle = c.ink; ctx.lineWidth = 1.1; ctx.stroke();
          }
          if (showText) label(ctx, str, (i + 0.5) * cw, y0 + rr + 17, { align: 'center', size: 13, color: c.muted, mono: true });
        }
      }
    } else {
      ctx.fillStyle = c.line; ctx.fillRect(0, 0, w, hh);
      label(ctx, 'Клеток больше, чем точек на этом рисунке', w / 2, hh / 2, { align: 'center', base: 'middle', size: 14, color: c.ink, weight: 500 });
    }
    ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.strokeRect(0.75, 0.75, w - 1.5, hh - 1.5);
  }
  function show() {
    const v = 2n ** BigInt(N), e10 = N * Math.log10(2);
    const approx = N > 26 ? ` ≈ ${fmt(Math.pow(10, e10 - Math.floor(e10)), 2)}·10<sup>${Math.floor(e10)}</sup>` : '';
    big.innerHTML = `<b>2<sup>${N}</sup> =</b>${group(v.toString())}${approx ? `<span class="mu">${approx}</span>` : ''}`;
    ladder.textContent = '';
    const me = h('li', { class: 'me' }, h('span', { html: `2<sup>${N}</sup>` }), h('span', { text: `состояний у ${N} ${plural(N, 'монеты', 'монет', 'монет')}` }));
    let placed = false;
    for (const m of marks) {
      if (!placed && e10 >= m.e) { ladder.append(me); placed = true; }
      ladder.append(h('li', {}, h('span', { html: m.t }), h('span', { text: m.d })));
    }
    if (!placed) ladder.append(me);
    cv.redraw();
  }
  const sl = range('ncoins-n', 'Число монет N', { min: 1, max: 300, value: N }, (v) => { N = v; show(); });
  const stepN = (d) => { N = clamp(N + d, 1, 300); sl.set(N); show(); };
  const pm = h('div', { class: 'seg', role: 'group', 'aria-label': 'Убрать или добавить одну монету' }, btn(MINUS + ' монета', () => stepN(-1)), btn('+ монета', () => stepN(1)));
  stage.append(h('div', { class: 'controls' }, sl, pm), big, ladder);
  show();
};
