/* Идеальный бильярд: точечный шарик, стол 2 × 1 м, упругие отражения; посреди стола может стоять круглая преграда. */
const Bil = {
  W: 2, H: 1, cx: 1, cy: 0.5, R: 0.3,
  ball(x, y, ang) { return { x, y, vx: Math.cos(ang), vy: Math.sin(ang), hits: 0 }; },
  // сдвинуть шарик на время dt (скорость 1 м/с, так что время в секундах равно пути в метрах)
  advance(b, dt, obst) {
    const { W, H, cx, cy, R } = Bil;
    let rem = dt, guard = 0;
    while (rem > 0 && guard++ < 2000) {
      let tw = Infinity, wall = 0;
      if (b.vx > 0) { tw = (W - b.x) / b.vx; wall = 1; } else if (b.vx < 0) { tw = -b.x / b.vx; wall = 1; }
      if (b.vy > 0) { const t = (H - b.y) / b.vy; if (t < tw) { tw = t; wall = 2; } } else if (b.vy < 0) { const t = -b.y / b.vy; if (t < tw) { tw = t; wall = 2; } }
      let tc = Infinity;
      if (obst) {
        const dx = b.x - cx, dy = b.y - cy, B = dx * b.vx + dy * b.vy;
        if (B < 0) {
          const A = b.vx * b.vx + b.vy * b.vy, C = dx * dx + dy * dy - R * R, disc = B * B - A * C;
          if (disc > 0) { const t = (-B - Math.sqrt(disc)) / A; if (t >= 0) tc = t; else if (C < 0) tc = 0; }
        }
      }
      const tm = Math.min(tw, tc);
      if (tm > rem) { b.x += b.vx * rem; b.y += b.vy * rem; return; }
      b.x += b.vx * tm; b.y += b.vy * tm; rem -= tm;
      if (tc <= tw) {                            // отражение от круглой стенки: меняет знак составляющая скорости вдоль радиуса
        const nx = (b.x - cx) / R, ny = (b.y - cy) / R, d = b.vx * nx + b.vy * ny;
        b.vx -= 2 * d * nx; b.vy -= 2 * d * ny; b.hits++;
      } else if (wall === 1) { b.vx = -b.vx; b.x = b.vx > 0 ? 0 : W; }   // борт: меняет знак одна составляющая скорости
      else { b.vy = -b.vy; b.y = b.vy > 0 ? 0 : H; }
    }
  },
  // расстояние между двумя шариками, пущенными из одной точки под углами ang и ang + delta, через каждые step секунд
  curve(x, y, ang, delta, obst, T, step) {
    const a = Bil.ball(x, y, ang), b = Bil.ball(x, y, ang + delta), out = [0];
    for (let t = step; t <= T + 1e-9; t += step) { Bil.advance(a, step, obst); Bil.advance(b, step, obst); out.push(Math.hypot(a.x - b.x, a.y - b.y)); }
    return out;
  },
};
