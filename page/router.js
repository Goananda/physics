(function(){
'use strict';
/* two views of one course: the notes (#bv) and the graph of ideas (#gv); the address keeps which one is open
   #g = the graph, #g-qp-state = the graph with an idea selected, #g-s12 = section 12 on the graph; anything else = the notes:
   #i-qp-state = an idea, #s12 = a section, #p3 = a part. An address holds only letters, digits and hyphens. */
const $ = id => document.getElementById(id);
const root = document.documentElement, gv = $('gv');
const TITLE = document.title;
let graphOn = false, bookY = 0;
function pressed(){
  document.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String((b.getAttribute('data-view') === 'graph') === graphOn)));
}
function showGraph(target){
  if (!graphOn){
    bookY = window.scrollY || root.scrollTop || 0;
    graphOn = true;
    root.classList.add('gv-on');
    gv.hidden = false;
    pressed();
    document.title = 'Graph of ideas — ' + TITLE;
  }
  if (window.GraphApp) window.GraphApp.open(target || null);
}
function flash(el){
  const t = (el.closest && el.closest('[data-ideas]')) || el;
  t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash');
  setTimeout(() => t.classList.remove('flash'), 2400);
}
function goAnchor(id){
  const el = id && $(id); if (!el) return false;
  const t = (el.closest && el.closest('[data-ideas]')) || el;
  t.scrollIntoView({block: 'start'});
  if (id.indexOf('i-') === 0) flash(el);
  return true;
}
function showBook(anchor){
  if (graphOn){
    graphOn = false;
    if (window.GraphApp) window.GraphApp.hide();
    gv.hidden = true;
    root.classList.remove('gv-on');
    pressed();
    document.title = TITLE;
    if (!goAnchor(anchor)) window.scrollTo(0, bookY);
  } else goAnchor(anchor);
}
function hashId(){ let h = location.hash.slice(1); try { h = decodeURIComponent(h); } catch (e) {} return h; }
let routed = '';                            // the address shown last
function route(h){
  if (typeof h !== 'string') h = hashId();
  routed = h;
  if (h === 'g') showGraph(null);
  else if (h.indexOf('g-') === 0) showGraph(h.slice(2));
  else showBook(h || null);
}
/* every link inside the page is followed by this script, never by the browser: inside a preview frame a link to "#place"
   can be refused as a navigation. The address is updated when the frame allows it, and the place is shown either way.
   On a hosted page the address is changed as a real change of the hash, so that the frame around the page can follow it;
   in a local preview it is only rewritten. */
const WEB = /^https?:$/.test(location.protocol);
function address(h, replace){
  routed = h;
  try {
    if (hashId() === h) return;
    const url = location.pathname + location.search + (h ? '#' + h : '');
    if (!WEB){ if (replace) history.replaceState(null, '', url); else history.pushState(null, '', url); }
    else if (h){ if (replace) location.replace('#' + h); else location.hash = h; }
    else { if (!replace) location.hash = ''; history.replaceState(null, '', url); }   // no name: the start view, and no "#" left behind
  } catch (e) {}
}
function nav(h){
  address(h, false);
  route(h);
}
window.CourseNav = nav;
window.CourseAddr = h => address(h, true);
const follow = () => { if (hashId() !== routed) route(); };
window.addEventListener('popstate', follow);
window.addEventListener('hashchange', follow);
document.addEventListener('click', ev => {
  const a = ev.target.closest && ev.target.closest('a[href^="#"]');
  if (!a || ev.defaultPrevented || ev.button || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
  ev.preventDefault();
  nav(a.getAttribute('href').slice(1));
});
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('[data-view]'); if (!b) return;
  if (b.getAttribute('data-view') === 'graph'){
    if (graphOn) return;
    // from the middle of the notes the graph opens on the section being read
    let at = '';
    if ((window.scrollY || 0) > 400) document.querySelectorAll('#bv .chap > h2[id^="s"]').forEach(h => { if (h.getBoundingClientRect().top < window.innerHeight * 0.4) at = '-' + h.id; });
    nav('g' + at);
  } else {
    if (!graphOn) return;
    nav('');
  }
});

/* ---------- colour theme: the reader's choice is remembered in this browser ---------- */
function markTheme(){
  const t = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
  document.querySelectorAll('[data-theme-set]').forEach(b => b.setAttribute('aria-pressed', String(b.getAttribute('data-theme-set') === t)));
}
function setTheme(t){
  root.setAttribute('data-theme', t);
  try { localStorage.setItem('physics-graph-theme', t); } catch (e) {}
  markTheme();
}
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('[data-theme-set]'); if (b) setTheme(b.getAttribute('data-theme-set'));
});
markTheme();
pressed();
if (location.hash.length > 1) route();
})();
