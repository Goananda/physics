// Every displayed formula of the course must compile with the KaTeX that the page uses.
//     node tools/check_formulas.js [build/course.json]
// tools/build.py runs this by itself when Node.js is installed.
const path = require('path');
const katex = require(path.join(__dirname, '..', 'vendor', 'katex', 'katex.min.js'));
const file = process.argv[2] || path.join(__dirname, '..', 'build', 'course.json');
const course = JSON.parse(require('fs').readFileSync(file, 'utf8'));
const all = [];
course.nodes.forEach(n => n.b.forEach(b => { if (b[0] === 'f') all.push([n.id, b[1]]); }));
course.secs.forEach(s => (s.lead || []).forEach(b => { if (b[0] === 'f') all.push(['the lead of ' + s.c, b[1]]); }));
let bad = 0;
for (const [where, tex] of all){
  try { katex.renderToString(tex, {displayMode: true, throwOnError: true, strict: 'error'}); }
  catch (e) { bad++; console.log(`formula in ${where}: ${String(e.message).slice(0, 200)}`); }
}
console.log(`formulas: ${all.length} compiled with KaTeX ${katex.version}` + (bad ? `, ${bad} FAILED` : ''));
process.exit(bad ? 1 : 0);
