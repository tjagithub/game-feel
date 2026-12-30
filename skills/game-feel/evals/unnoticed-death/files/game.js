// Shooter: arrows move, Z fires. step() runs at 60 fps.
function createGame() {
  return {
    t: 0, lives: 3, score: 0, cool: 0,
    ship: { x: 40, y: 90 }, shots: [], bullets: [],
    boss: { x: 270, y: 90, hp: 40, alive: true },
  };
}

function step(g, input) {
  g.t++;
  const s = g.ship, b = g.boss;
  s.x = Math.max(8, Math.min(312, s.x + (input.right ? 2 : 0) - (input.left ? 2 : 0)));
  s.y = Math.max(8, Math.min(172, s.y + (input.down ? 2 : 0) - (input.up ? 2 : 0)));
  if (g.cool > 0) g.cool--;
  if (input.a && !g.cool) { g.shots.push({ x: s.x + 8, y: s.y }); g.cool = 8; }
  for (const q of g.shots) q.x += 6;
  for (const q of g.bullets) { q.x += q.vx; q.y += q.vy; }
  if (b.alive) {
    b.y = 90 + Math.sin(g.t / 40) * 50;
    if (g.t % 24 === 0) {
      const d = Math.hypot(s.x - b.x, s.y - b.y);
      g.bullets.push({ x: b.x, y: b.y, vx: (s.x - b.x) / d * 2.2, vy: (s.y - b.y) / d * 2.2 });
    }
    g.shots = g.shots.filter(q => {
      if (Math.abs(q.x - b.x) < 16 && Math.abs(q.y - b.y) < 16) { b.hp--; g.score += 10; return false; }
      return q.x < 330;
    });
    if (b.hp <= 0) { b.alive = false; g.score += 1000; }
  }
  g.bullets = g.bullets.filter(q => q.x > -10 && q.x < 330 && q.y > -10 && q.y < 190);
  if (g.bullets.some(q => Math.abs(q.x - s.x) < 6 && Math.abs(q.y - s.y) < 5)) {
    g.lives--; s.x = 40; s.y = 90; g.bullets = [];
  }
}

function draw(g, ctx) {
  ctx.fillStyle = '#112'; ctx.fillRect(0, 0, 320, 180);
  ctx.fillStyle = '#4cf'; ctx.fillRect(g.ship.x - 8, g.ship.y - 5, 16, 10);
  if (g.boss.alive) { ctx.fillStyle = '#c4c'; ctx.fillRect(g.boss.x - 16, g.boss.y - 16, 32, 32); }
  ctx.fillStyle = '#ff8'; for (const q of g.shots) ctx.fillRect(q.x - 3, q.y - 1, 6, 2);
  ctx.fillStyle = '#f66'; for (const q of g.bullets) ctx.fillRect(q.x - 2, q.y - 2, 4, 4);
  ctx.fillStyle = '#fff'; for (let i = 0; i < g.lives; i++) ctx.fillRect(10 + i * 10, 8, 6, 4);
}

if (typeof module !== 'undefined') module.exports = { createGame, step, draw };
