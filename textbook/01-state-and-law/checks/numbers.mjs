// Recompute the numbers that the text of the chapter quotes.
//
//     node textbook/01-state-and-law/checks/numbers.mjs
//
// Each line names a statement of the text and the value found here. The billiard is computed with the same script
// that draws figures 16 and 17, src/js/42_bil_engine.js. The exit code is 0 only if every statement holds.
// Run it after a change of a number in the text or of a parameter of a figure. Needs Node.js and no packages.
import fs from 'node:fs';

const src = (name) => fs.readFileSync(new URL('../src/js/' + name, import.meta.url), 'utf8');
const Bil = new Function(src('42_bil_engine.js') + '; return Bil;')();
let failed = 0;
function check(statement, ok, found) {
  console.log((ok ? '  ok    ' : '  FAIL  ') + statement + '   [' + found + ']');
  if (!ok) failed++;
}
const between = (x, a, b) => x >= a && x <= b;

console.log('1.1 Counting states');
check('ten coins have 1024 states, twenty more than a million', 2 ** 10 === 1024 && 2 ** 20 > 1e6, `2^20 = ${2 ** 20}`);
check('2^100 is about 1.27e30', between(2 ** 100, 1.265e30, 1.275e30), (2 ** 100).toExponential(3));
check('266 coins are the first to have more states than 1e80', 2 ** 266 > 1e80 && 2 ** 265 < 1e80, `2^265 = ${(2 ** 265).toExponential(2)}, 2^266 = ${(2 ** 266).toExponential(2)}`);

console.log('1.2 Remainders');
check('17 mod 6 = 5, (10 + 5) mod 12 = 3, (4 + 100) mod 6 = 2', 17 % 6 === 5 && (10 + 5) % 12 === 3 && (4 + 100) % 6 === 2 && 104 === 6 * 17 + 2, `${17 % 6}, ${15 % 12}, ${104 % 6}`);

console.log('1.3 to 1.5 Counting laws');
check('six states have 6^6 = 46 656 laws, 6! = 720 of them reversible: one in about sixty-five', 6 ** 6 === 46656 && between(6 ** 6 / 720, 64, 66), `ratio ${(6 ** 6 / 720).toFixed(1)}`);
const seconds = 2 ** 100 / 1e9, years = seconds / 3.156e7;
check('2^100 states at a billion a second take about 1.27e21 s, 4e13 years, three thousand ages of the Universe', between(seconds, 1.26e21, 1.28e21) && between(years, 3.9e13, 4.1e13) && between(years / 1.4e10, 2700, 3100), `${seconds.toExponential(2)} s, ${years.toExponential(2)} years, ${(years / 1.4e10).toFixed(0)} ages`);

console.log('1.7 The rule for a small step');
check('the planets of figure 11 are moved in steps of seven hours near the orbit of the Earth', src('30_planet.js').includes('0.0008') && between(0.0008 * 365.25 * 24, 6.9, 7.1), `${(0.0008 * 365.25 * 24).toFixed(2)} h`);
const turn = (N) => {                               // one turn of the spring by rule (1.11) with k/m = 1, in N steps, from x = 10 cm at rest
  const dt = 2 * Math.PI / N;
  let x = 10, v = 0;
  for (let i = 0; i < N; i++) [x, v] = [x + v * dt, v - x * dt];
  return { miss: Math.hypot(x - 10, v), energy: (x * x + v * v) / 100, formula: (1 + dt * dt) ** N };
};
check('with 4096 steps to a turn the broken line misses its start by less than half a millimetre', turn(4096).miss < 0.05, `${turn(4096).miss.toFixed(4)} cm`);
check('with 32 steps it misses by centimetres, with 512 by millimetres', turn(32).miss > 5 && between(turn(512).miss, 0.1, 1), `${turn(32).miss.toFixed(1)} cm, ${turn(512).miss.toFixed(2)} cm`);
check('each step multiplies the energy by 1 + (k/m) Δt², formula (1.13)', [16, 32, 512, 4096].every((N) => Math.abs(turn(N).energy / turn(N).formula - 1) < 1e-9), `after a turn of 32 steps: ×${turn(32).energy.toFixed(4)}`);

console.log('1.8 The coin');
const flight = 2 * 2.5 / 9.8, turns = 38 * flight;
check('thrown up at 2.5 m/s the coin flies 0.51 s and at 38 turns a second makes almost nineteen and a half turns: tails', between(flight, 0.505, 0.515) && between(turns, 19.3, 19.5) && Math.cos(2 * Math.PI * turns) < 0, `${flight.toFixed(3)} s, ${turns.toFixed(2)} turns`);
check('half a turn more needs a change of one fortieth, about 2.6 %', between(0.5 / turns, 0.024, 0.027), `${(100 * 0.5 / turns).toFixed(2)} %`);

console.log('1.8 The billiard of figure 16');
const X0 = 0.25, Y0 = 0.3, A0 = 0.42, STEP = 0.01;  // the start and the direction of ball A, as in src/js/43_billiard.js
check('figure 16 starts its balls from this point in this direction', /X0 = 0\.25, Y0 = 0\.3, A0 = 0\.42/.test(src('43_billiard.js')), 'src/js/43_billiard.js');
const apart = (delta, obstacle) => Bil.curve(X0, Y0, A0, delta, obstacle, 40, STEP);
const reaches = (d, far) => d.findIndex((v) => v > far) * STEP;      // when the distance between A and B first exceeds `far` metres
const d6 = apart(1e-6, true), d9 = apart(1e-9, true);
check('a difference of 1e-6 rad separates the balls by a micron after the first metre', between(apart(1e-6, false)[Math.round(1 / STEP)], 0.99e-6, 1.01e-6), `${apart(1e-6, false)[Math.round(1 / STEP)].toExponential(2)} m`);
check('with 1e-6 rad the balls are far apart after seven to eight seconds', between(reaches(d6, 0.3), 7, 8), `more than 0.3 m apart at ${reaches(d6, 0.3).toFixed(2)} s`);
check('with 1e-9 rad after about fourteen seconds: six to seven seconds more', between(reaches(d9, 0.3), 13.5, 14.5) && between(reaches(d9, 0.3) - reaches(d6, 0.3), 6, 7), `${reaches(d9, 0.3).toFixed(2)} s`);
const decades = (reaches(d9, 0.1) - reaches(d9, 1e-9)) / 8;
check('the distance grows tenfold in one and a half to two seconds on average', between(decades, 1.4, 2.1), `${decades.toFixed(2)} s for each factor of ten`);
const ball = Bil.ball(X0, Y0, A0);
for (let t = 0; t < 40; t += STEP) Bil.advance(ball, STEP, true);
check('the ball flies about two metres between two hits of the obstacle', between(40 / ball.hits, 1.6, 2.6), `${ball.hits} hits in 40 m: ${(40 / ball.hits).toFixed(2)} m`);
const empty = apart(1e-6, false);
check('on the empty table the distance grows in proportion to the path', [10, 20, 40].every((t) => Math.abs(empty[Math.round(t / STEP)] / (1e-6 * t) - 1) < 0.01), `${empty[Math.round(40 / STEP)].toExponential(2)} m after 40 m`);
const back = (T) => {                               // 200 balls fly T seconds, turn round and fly T seconds more: how far from the start the worst one ends
  const balls = Array.from({ length: 200 }, (_, i) => Bil.ball(X0, Y0, A0 + 1e-6 * i / 199));
  const dt = 1.2 / 60, n = Math.round(T / dt);
  for (let i = 0; i < n; i++) for (const b of balls) Bil.advance(b, dt, true);
  for (const b of balls) { b.vx = -b.vx; b.vy = -b.vy; }
  for (let i = 0; i < n; i++) for (const b of balls) Bil.advance(b, dt, true);
  return Math.max(...balls.map((b) => Math.hypot(b.x - X0, b.y - Y0)));
};
const near = back(10), far = back(25);
check('turned round after ten seconds, the balls gather at the start; after more than twenty they no longer do', near < 2e-3 && far > 2e-3, `worst miss ${near.toExponential(1)} m after 10 s, ${far.toExponential(1)} m after 25 s`);

console.log('1.8 The Solar System');
check('15 m growing tenfold every ten million years become 150 million km in a hundred million years', 15 * 10 ** (100 / 10) === 1.5e11, `${(15 * 10 ** 10 / 1e9).toFixed(0)} million km`);

console.log('\n' + (failed ? `FAILED: ${failed}` : 'all numbers hold'));
process.exit(failed ? 1 : 0);
