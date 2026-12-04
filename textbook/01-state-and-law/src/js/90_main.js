/* Запуск: формулы, меню разделов, полоса прочитанного, рисунки. */
window.bookMath = function () {
  if (!window.katex) return;
  D.querySelectorAll('.m:not(.done), .eq:not(.done)').forEach((el) => {
    const tex = el.textContent;
    try {
      window.katex.render(tex, el, { displayMode: el.classList.contains('eq'), throwOnError: false, strict: 'ignore' });
      el.classList.add('done');
    } catch (e) { console.error('Формула не набрана:', tex, e); }
  });
  D.documentElement.classList.remove('math-wait');
  fitMath();
  if (D.fonts && D.fonts.ready) D.fonts.ready.then(fitMath);
};
/* Узкий экран: формула, которая не помещается по ширине, набирается чуть мельче (не мельче 80 %); если и так не помещается, её можно прокрутить вбок. */
function fitEqs() {
  for (const eq of D.querySelectorAll('.eq.done, .eqs')) {
    eq.style.fontSize = '';
    const over = eq.scrollWidth / Math.max(1, eq.clientWidth);
    if (over > 1.004) eq.style.fontSize = Math.round(Math.max(0.8, 1 / over - 0.012) * 1000) / 10 + '%';
  }
}
function fitMath() { fitEqs(); fitTags(); }
/* Номер формулы стоит у правого края. Если формула подошла к нему вплотную (узкий экран), номер уходит на строку ниже. */
function fitTags() {
  for (const eq of D.querySelectorAll('.eq.done')) {
    const tag = eq.querySelector('.katex-html > .katex-tag');
    if (!tag) continue;
    eq.classList.remove('tagbelow');
    const left = tag.getBoundingClientRect().left;
    let right = 0;
    for (const b of eq.querySelectorAll('.katex-html > .katex-base')) right = Math.max(right, b.getBoundingClientRect().right);
    if (right > left - 14) eq.classList.add('tagbelow');
  }
}
(function () {
  let queued = false;
  window.addEventListener('resize', () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; fitMath(); }); } });
})();
window.bookMathFallback = function () {          // запасной адрес библиотеки формул
  const s = D.createElement('script');
  s.src = 'https://cdn.jsdelivr.net/npm/katex@0.19.1/dist/katex.min.js';
  s.onload = window.bookMath;
  s.onerror = () => D.documentElement.classList.remove('math-wait');
  D.head.append(s);
};

(function nav() {
  const nav = D.querySelector('.nav'), bar = D.querySelector('.prog i');
  if (nav) {
    nav.addEventListener('click', (e) => { if (e.target.closest('a')) nav.open = false; });
    D.addEventListener('click', (e) => { if (nav.open && !nav.contains(e.target)) nav.open = false; });
    D.addEventListener('keydown', (e) => { if (e.key === 'Escape' && nav.open) { nav.open = false; nav.querySelector('summary').focus(); } });
  }
  if (bar) {
    let queued = false;
    const upd = () => {
      queued = false;
      const max = D.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? clamp(window.scrollY / max, 0, 1) : 0})`;
    };
    window.addEventListener('scroll', () => { if (!queued) { queued = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }
})();

(function figures() {
  const queue = [...D.querySelectorAll('[data-w]')];
  const next = () => {
    const el = queue.shift();
    if (!el) return;
    const f = W[el.dataset.w];
    try { if (f) f(el); else throw new Error('нет рисунка ' + el.dataset.w); }
    catch (e) { console.error(e); el.append(h('p', { class: 'note warn', text: 'Этот рисунок не удалось построить. Остальная глава читается без него.' })); }
    setTimeout(next, 0);
  };
  next();
})();
