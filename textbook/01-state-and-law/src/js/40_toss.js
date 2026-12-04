/* Рис. 14. Бросок монеты: исход полностью определён начальной скоростью и вращением, но полосы исходов очень узкие.
   Модель: монету бросают вертикально орлом вверх, она вращается вокруг горизонтальной оси и её ловят на той же высоте. */
W.toss = (stage) => {
  const G0 = 9.81, VMIN = 1, VMAX = 4, NMIN = 8, NMAX = 46, ML = 44, MB = 34, MT = 8, MR = 8, SP = [0.2, 0.5, 1, 2, 5, 10, 20], SLOW = 8;
  let v0 = 2.5, nu0 = 38, sp = 4, throws = [], tally = null, tau = 0, flying = false, done = false, img = null, imgKey = '';
  const turns = (v, nu) => nu * 2 * v / G0, heads = (v, nu) => Math.cos(TAU * turns(v, nu)) > 0;
  const left = h('div', { class: 'grow', style: 'flex-basis:340px' }), right = h('div', { style: 'flex:0 1 220px;display:grid;gap:8px;align-content:start' });
  stage.append(h('div', { class: 'row' }, left, right));
  const cv = Canvas(left, { ratio: 0.82, maxW: 480, draw, resize: place, label: 'Диаграмма: по горизонтали начальная скорость монеты, по вертикали скорость вращения; чередующиеся полосы показывают, орлом или решкой она упадёт' });
  const fl = Canvas(right, { ratio: 0.95, maxW: 220, draw: drawFlight, label: 'Полёт монеты, вид сбоку' });
  const xv = (v) => ML + (v - VMIN) / (VMAX - VMIN) * (cv.w - ML - MR), yn = (n) => MT + (NMAX - n) / (NMAX - NMIN) * (cv.h - MT - MB);
  const hd = Handle(cv, 'Бросок: скорость вверх и вращение. Тяните или двигайте стрелками', (hx, hy) => {
    v0 = clamp(VMIN + (hx - ML) / (cv.w - ML - MR) * (VMAX - VMIN), VMIN + 0.05, VMAX - 0.05);
    nu0 = clamp(NMAX - (hy - MT) / (cv.h - MT - MB) * (NMAX - NMIN), NMIN + 1, NMAX - 1);
    changed();
  });
  function place() { hd.place(xv(v0), yn(nu0)); }
  function stripes() {                             // картинка полос; пересчитывается при смене размера или темы
    const c = Theme.c, pw = Math.round((cv.w - ML - MR) * cv.dpr), ph = Math.round((cv.h - MT - MB) * cv.dpr), key = [pw, ph, c.paper, c.line].join();
    if (key === imgKey || pw < 4) return;
    imgKey = key;
    img = D.createElement('canvas'); img.width = pw; img.height = ph;
    const ictx = img.getContext('2d'), id = ictx.createImageData(pw, ph), a = rgb(c.paper), b = rgb(c.line);
    for (let j = 0; j < ph; j++) for (let i = 0; i < pw; i++) {
      let s = 0;
      for (let q = 0; q < 4; q++) {
        const v = VMIN + (i + 0.25 + 0.5 * (q & 1)) / pw * (VMAX - VMIN), nu = NMAX - (j + 0.25 + 0.5 * (q >> 1)) / ph * (NMAX - NMIN);
        if (heads(v, nu)) s++;
      }
      const f = s / 4, o = (j * pw + i) * 4;
      id.data[o] = b[0] + (a[0] - b[0]) * f; id.data[o + 1] = b[1] + (a[1] - b[1]) * f; id.data[o + 2] = b[2] + (a[2] - b[2]) * f; id.data[o + 3] = 255;
    }
    ictx.putImageData(id, 0, 0);
  }
  function draw(ctx, w, hh) {
    const c = Theme.c, pw = w - ML - MR, ph = hh - MT - MB, s = SP[sp] / 100;
    stripes();
    if (img) ctx.drawImage(img, ML, MT, pw, ph);
    ctx.strokeStyle = c.ink; ctx.lineWidth = 1.5; ctx.strokeRect(ML, MT, pw, ph);
    for (let v = 1; v <= 4; v++) label(ctx, fmt(v, 0), xv(v), hh - MB + 15, { align: v === 1 ? 'left' : v === 4 ? 'right' : 'center', size: 11 });
    for (const n of [10, 20, 30, 40]) label(ctx, String(n), ML - 6, yn(n) + 4, { align: 'right', size: 11 });
    label(ctx, 'начальная скорость вверх, м/с', ML + pw / 2, hh - 4, { align: 'center', size: 11.5 });
    ctx.save(); ctx.translate(11, MT + ph / 2); ctx.rotate(-Math.PI / 2); label(ctx, 'вращение, оборотов в секунду', 0, 0, { align: 'center', size: 11.5 }); ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.rect(ML, MT, pw, ph); ctx.clip();
    const x1 = xv(v0 * (1 - s)), x2 = xv(v0 * (1 + s)), y1 = yn(nu0 * (1 + s)), y2 = yn(nu0 * (1 - s));
    ctx.fillStyle = rgba(c.s1, 0.14); ctx.fillRect(x1, y1, x2 - x1, y2 - y1);
    ctx.strokeStyle = c.s1; ctx.lineWidth = 1.5; ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);
    for (const q of throws) dot(ctx, xv(q[0]), yn(q[1]), 1.8, c.ink);
    ctx.restore();
    dot(ctx, xv(v0), yn(nu0), 5, c.s1, c.paper);
  }
  function drawFlight(ctx, w, hh) {
    const c = Theme.c, tf = 2 * v0 / G0, gy = hh - 30, sc = (gy - 40) / 0.84, y = v0 * tau - G0 * tau * tau / 2, ph = TAU * nu0 * tau, cx = w / 2, cy = gy - 9 - y * sc;
    ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(14, gy + 0.5); ctx.lineTo(w - 14, gy + 0.5); ctx.stroke();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(done ? (heads(v0, nu0) ? 0 : Math.PI) : -ph);   // пойманная монета лежит плашмя
    ctx.fillStyle = c.muted; ctx.fillRect(-24, 0, 48, 4.5);                 // решка: нижняя сторона в начале
    ctx.fillStyle = c.s1; ctx.fillRect(-24, -4.5, 48, 4.5);                 // орёл: верхняя сторона в начале
    ctx.restore();
    label(ctx, flying ? `замедлено в ${SLOW} раз` : 'синяя сторона: орёл', cx, hh - 9, { align: 'center', size: 11.5 });
    if (done) label(ctx, heads(v0, nu0) ? 'Орёл' : 'Решка', cx, 26, { align: 'center', size: 17, weight: 600, color: c.ink });
    else if (!flying) label(ctx, `полёт ${fmt(tf, 2)} с`, cx, 24, { align: 'center', size: 12 });
  }
  const note = h('p', { class: 'note', 'aria-live': 'polite' });
  function show() {
    const tf = 2 * v0 / G0, n = turns(v0, nu0), s = SP[sp] / 100;
    let hc = 0; const M = 70;
    for (let i = 0; i < M; i++) for (let j = 0; j < M; j++) if (heads(v0 * (1 - s + 2 * s * (i + 0.5) / M), nu0 * (1 - s + 2 * s * (j + 0.5) / M))) hc++;
    const share = Math.round(hc / (M * M) * 100);
    note.innerHTML = `Бросок: скорость вверх <b>${fmt(v0, 2)} м/с</b>, вращение <b>${fmt(nu0, 1)} об/с</b>. Полёт длится ${fmt(tf, 2)} с, монета успевает сделать ${fmt(n, 1)} оборота и падает <b>${heads(v0, nu0) ? 'орлом' : 'решкой'}</b> вверх.<br>` +
      `Если рука повторяет бросок с точностью ±${fmt(SP[sp], SP[sp] < 1 ? 1 : 0)} %, в синей рамке орёл занимает <b>${share} %</b> площади.` +
      (tally ? `<br>Сто бросков внутри рамки: орёл ${tally[0]}, решка ${tally[1]}.` : '');
    place(); cv.redraw(); fl.redraw();
  }
  function changed() { throws = []; tally = null; flying = false; done = false; tau = 0; tick.stop(); show(); }
  const tick = Ticker(stage, (dt) => {
    const tf = 2 * v0 / G0;
    tau += dt / SLOW;
    if (tau >= tf) { tau = tf; flying = false; done = true; tick.stop(); }
    fl.redraw();
  });
  right.append(h('div', { class: 'controls' }, btn('Бросить', () => { tau = 0; flying = true; done = false; tick.start(); }, 'pri')));
  stage.append(note, h('div', { class: 'controls' },
    range('toss-sp', 'Точность руки ±', { min: 0, max: SP.length - 1, value: sp }, (v) => { sp = v; throws = []; tally = null; show(); }, (v) => fmt(SP[v], SP[v] < 1 ? 1 : 0) + ' %'),
    btn('Сто бросков', () => {
      const s = SP[sp] / 100; throws = []; tally = [0, 0];
      for (let i = 0; i < 100; i++) { const v = v0 * (1 - s + 2 * s * Math.random()), nu = nu0 * (1 - s + 2 * s * Math.random()); throws.push([v, nu]); tally[heads(v, nu) ? 0 : 1]++; }
      show();
    })),
    h('div', { class: 'legend', style: 'margin:0' }, h('span', {}, h('i', { style: 'height:11px;width:16px;border:1px solid var(--ink);background:var(--paper)' }), 'упадёт орлом'), h('span', {}, h('i', { style: 'height:11px;width:16px;border:1px solid var(--ink);background:var(--line)' }), 'упадёт решкой')));
  show();
};
