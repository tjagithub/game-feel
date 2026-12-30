// Mech: arrows walk, Z jumps. step() runs at 60 per second.
const WALK = 0.9, JUMP = 5, GRAVITY = 0.2, WORLD = 900;
const LAND = [[0, 150, 900], [170, 118, 90], [330, 95, 80], [520, 118, 120], [720, 90, 100]];

function spawn() {
  return [110, 300, 440, 480, 670, 860].map(x => ({ x, alive: true }));
}

function createGame() {
  return { t: 0, clear: 0, mech: { x: 40, y: 150, vy: 0, face: 1, grounded: true }, cars: spawn() };
}

function step(g, input) {
  g.t++;
  const m = g.mech;
  const dx = (input.right ? WALK : 0) - (input.left ? WALK : 0);
  if (dx) m.face = Math.sign(dx);
  m.x = Math.max(16, Math.min(WORLD - 16, m.x + dx));
  if (input.a && m.grounded) { m.vy = -JUMP; m.grounded = false; }
  const old = m.y;
  m.vy += GRAVITY; m.y += m.vy; m.grounded = false;
  for (const [x, y, w] of LAND) {
    if (m.vy >= 0 && old <= y && m.y >= y && m.x > x && m.x < x + w) { m.y = y; m.vy = 0; m.grounded = true; }
  }
  for (const c of g.cars) if (c.alive && m.y > 140 && Math.abs(c.x - m.x) < 22) c.alive = false;
  if (g.cars.every(c => !c.alive) && ++g.clear > 120) { g.cars = spawn(); g.clear = 0; }
}

function draw(g, ctx) {
  const m = g.mech, cam = Math.max(0, Math.min(WORLD - 320, m.x - 160));
  ctx.fillStyle = '#fc9'; ctx.fillRect(0, 0, 320, 180);
  ctx.save(); ctx.translate(-cam, 0);
  ctx.fillStyle = '#b87'; for (let x = 20; x < WORLD; x += 70) ctx.fillRect(x, 60 + (x * 7) % 40, 40, 90);
  ctx.fillStyle = '#555'; for (const [x, y, w] of LAND) ctx.fillRect(x, y, w, 180 - y);
  ctx.fillStyle = '#c33'; for (const c of g.cars) if (c.alive) ctx.fillRect(c.x - 9, 142, 18, 8);
  ctx.fillStyle = '#357'; ctx.fillRect(m.x - 14, m.y - 42, 28, 24);
  ctx.fillStyle = '#ff6'; ctx.fillRect(m.x + (m.face > 0 ? 4 : -12), m.y - 37, 8, 5);
  ctx.fillStyle = '#246'; ctx.fillRect(m.x - 12, m.y - 18, 9, 18); ctx.fillRect(m.x + 3, m.y - 18, 9, 18);
  ctx.restore();
}

if (typeof module !== 'undefined') module.exports = { createGame, step, draw };
