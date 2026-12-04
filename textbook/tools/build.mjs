// Build a chapter of the textbook from its sources.
//
//     node textbook/tools/build.mjs [chapter folder ...]
//
// Reads   <chapter>/src/template.html   the frame of the page
//         <chapter>/src/style.css       its styles
//         <chapter>/src/body/*.html     the text, in the order of the file names
//         <chapter>/src/js/*.js         the figures and the scripts of the page, in the order of the file names
//         vendor/katex/                 KaTeX, the library that typesets the formulas
// Writes  <chapter>/index.html          the chapter
//         <chapter>/katex.css           the styles of KaTeX with its fonts inside
//
// With no argument every chapter is built: every folder of textbook/ that holds src/template.html.
// The sources are checked first: every formula compiles, no id repeats, every figure named in the text has its
// script, the scripts parse. If anything is wrong, the problems are listed and nothing is written.
// Needs Node.js 20.11 or later and no packages. textbook/README.md describes the sources.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const TEXTBOOK = path.resolve(import.meta.dirname, '..');
const KATEX = path.resolve(TEXTBOOK, '..', 'vendor', 'katex');
const katex = createRequire(import.meta.url)(path.join(KATEX, 'katex.min.js'));
const read = (p) => fs.readFileSync(p, 'utf8');

// katex.css: the stylesheet of KaTeX with every font inside it as a data: address, so the page needs one file for the formulas
function katexCss() {
  let css = read(path.join(KATEX, 'katex.min.css'));
  css = css.replace(/src:url\(fonts\/([\w-]+)\.woff2\) format\("woff2"\),url\([^)]*\) format\("woff"\),url\([^)]*\) format\("truetype"\)/g, (m, name) => {
    const b64 = fs.readFileSync(path.join(KATEX, 'fonts', name + '.woff2')).toString('base64');
    return `src:url(data:font/woff2;base64,${b64}) format("woff2")`;
  });
  if (/url\(fonts\//.test(css)) throw new Error('katex.css: a font is still loaded from a file');
  return `/* KaTeX ${katex.version} (https://katex.org), MIT License, Copyright (c) 2013-2020 Khan Academy and other contributors. Стили и шрифты для формул. */\n` + css;
}

// Russian typography: spaces and hyphens that must not break a line. Applied to the text only, never inside formulas,
// scripts or figures. \u00a0 is a no-break space, \u2011 a no-break hyphen.
function fixText(t) {
  if (!/\S/.test(t)) return t;
  t = t.replace(/(\s)—(\s)/g, '\u00a0—$2').replace(/^—(\s)/, '—$1');
  t = t.replace(/(^|[\s(«„\u00a0])([вВкКсСоОуУиИаАяЯ])\s+(?=[^\s<])/g, '$1$2\u00a0');
  t = t.replace(/(^|[\s(«„\u00a0])([вВкКсСоОуУиИаАяЯ])\s+(?=[^\s<])/g, '$1$2\u00a0');
  t = t.replace(/(^|[\s(«„\u00a0])(не|на|ни|но|по|из|за|до|от|об|во|со|ко|Не|На|Ни|Но|По|Из|За|До|От|Об|Во|Со|Ко)\s+(?=[^\s<])/g, '$1$2\u00a0');
  t = t.replace(/\s+(же|бы|ли|ль)(?=[\s.,;:!?)»]|$)/g, '\u00a0$1');
  t = t.replace(/(\d)\s+(м\/с|км\/с|об\/с|а\.\u00a0?е\.|мм|см|км|кг|нм|мкм|м|с|%)(?=[\s.,;:!?)»]|$)/g, '$1\u00a0$2');
  t = t.replace(/(рис\.|Рис\.|§)\s+(?=\d)/g, '$1\u00a0');
  // a unit right after a formula: «v = 2,5 м/с»
  t = t.replace(/^\s+(м\/с|км\/с|об\/с|мм|см|км|кг|нм|мкм|%)(?=[\s.,;:!?)»]|$)/, '\u00a0$1');
  t = t.replace(/^\s+(м|с)(?=[.,;:!?)»]|$)/, '\u00a0$1');
  // a hyphen that must not break in short compounds: по-прежнему, какой-то, из-за
  t = t.replace(/(^|[^А-Яа-яЁё\w])([А-Яа-яЁё]{1,3})-(?=[А-Яа-яЁё])/g, '$1$2\u2011');
  t = t.replace(/([А-Яа-яЁё])-([А-Яа-яЁё]{1,3})(?![А-Яа-яЁё\w])/g, '$1\u2011$2');
  return t;
}
function typograph(html) {
  const out = [];
  const re = /<!--[\s\S]*?-->|<[^>]+>/g;
  let last = 0, skip = null, m;
  while ((m = re.exec(html))) {
    const text = html.slice(last, m.index);
    out.push(skip ? text : fixText(text));
    const tag = m[0];
    out.push(tag);
    last = m.index + tag.length;
    const t = /^<(\/?)([a-zA-Z0-9]+)/.exec(tag);
    if (!t) continue;
    const name = t[2].toLowerCase(), closing = t[1] === '/';
    if (!skip) {
      if (!closing && (['script', 'style', 'code', 'pre', 'svg', 'select', 'textarea'].includes(name) || /class="(?:[^"]* )?(m|eq)(?: [^"]*)?"/.test(tag))) skip = name;
    } else if (closing && name === skip) skip = null;
  }
  out.push(fixText(html.slice(last)));
  return out.join('');
}

// Every formula of the text, <span class="m"> and <div class="eq">, must compile with the KaTeX that the page uses.
const ENTITY = { '&lt;': '<', '&gt;': '>', '&amp;': '&', '&nbsp;': '\u00a0', '&minus;': '\u2212' };
const decode = (s) => s.replace(/&(lt|gt|amp|nbsp|minus);/g, (m) => ENTITY[m]);
function checkFormulas(html, problems) {
  const re = /<(span|div) class="(m|eq)"[^>]*>([\s\S]*?)<\/\1>/g;
  let m, n = 0;
  while ((m = re.exec(html))) {
    n++;
    const tex = decode(m[3]);
    if (/<[a-zA-Z/]/.test(m[3])) problems.push(`a tag inside a formula: ${m[3].slice(0, 80)}`);
    try {
      katex.renderToString(tex, { displayMode: m[2] === 'eq', throwOnError: true, strict: (code, msg) => { problems.push(`formula, ${code}: ${msg} :: ${tex.slice(0, 80)}`); return 'ignore'; } });
    } catch (e) { problems.push(`formula: ${e.message} :: ${tex.slice(0, 100)}`); }
  }
  return n;
}

function scriptsParse(js, problems) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'textbook-'));
  const file = path.join(dir, 'scripts.js');
  fs.writeFileSync(file, js);
  try { execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' }); }
  catch (e) { problems.push('the scripts do not parse:\n' + String(e.stderr).replaceAll(file, 'src/js')); }
  fs.rmSync(dir, { recursive: true });
}

function build(chapter) {
  const src = (...p) => path.join(chapter, 'src', ...p);
  const list = (dir) => fs.readdirSync(src(dir)).filter((f) => !f.startsWith('.')).sort().map((f) => src(dir, f));
  const problems = [];
  const css = read(src('style.css'));
  let body = list('body').map(read).join('\n');
  const js = list('js').map((f) => `// ======== ${path.basename(f)} ========\n` + read(f)).join('\n');
  const formulas = checkFormulas(body, problems);
  body = typograph(body);
  if (js.includes('</script')) problems.push('the scripts contain </script, which would end the script of the page');
  scriptsParse(js, problems);
  const html = read(src('template.html')).replace('/*{{css}}*/', () => css).replace('<!--{{body}}-->', () => body).replace('/*{{js}}*/', () => js);
  const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]);
  const repeated = [...new Set(ids.filter((x, i) => ids.indexOf(x) !== i))];
  if (repeated.length) problems.push('ids that repeat: ' + repeated.join(', '));
  const figures = [...body.matchAll(/data-w="([\w-]+)"/g)].map((x) => x[1]);
  const orphans = [...new Set(figures.filter((f) => !new RegExp(`W\\.${f}\\s*=|W\\['${f}'\\]\\s*=`).test(js)))];
  if (orphans.length) problems.push('figures with no script (data-w without W.<name>): ' + orphans.join(', '));
  const name = path.basename(chapter);
  if (problems.length) {
    console.log(`${name}: NOT BUILT`);
    for (const p of problems) console.log('  ' + p);
    return false;
  }
  fs.writeFileSync(path.join(chapter, 'katex.css'), katexCss());
  fs.writeFileSync(path.join(chapter, 'index.html'), html);
  const kb = (s) => (s.length / 1024).toFixed(0);
  console.log(`${name}: index.html ${kb(html)} KB (text ${kb(body)}, scripts ${kb(js)}, styles ${kb(css)}); ${formulas} formulas compiled with KaTeX ${katex.version}; ${figures.length} figures`);
  return true;
}

const chapters = process.argv.length > 2
  ? process.argv.slice(2).map((p) => path.resolve(p))
  : fs.readdirSync(TEXTBOOK).map((f) => path.join(TEXTBOOK, f)).filter((d) => fs.existsSync(path.join(d, 'src', 'template.html'))).sort();
if (!chapters.length) { console.log('no chapter found'); process.exitCode = 1; }
for (const chapter of chapters) if (!build(chapter)) process.exitCode = 1;
