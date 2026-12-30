// Brawler: arrows move, Z light attack, X heavy attack. step() runs at 60 fps.
function createGame() {
  return {
    t: 0,
    player: { x: 100, y: 140, vx: 0, face: 1, state: 'idle', f: 0, move: null, hit: false },
    enemy: { x: 150, y: 140, vx: 0, hp: 60, state: 'idle', f: 0 },
  };
}

function step(g, input) {
  g.t++;
  const p = g.player, e = g.enemy;
  if (p.state === 'idle') {
    p.vx = (input.right ? 1.5 : 0) - (input.left ? 1.5 : 0);
    if (p.vx) p.face = Math.sign(p.vx);
    p.x += p.vx;
    if (input.a || input.b) { p.state = 'attack'; p.move = input.b ? 'heavy' : 'light'; p.f = 0; p.hit = false; }
  } else {
    p.f++;
    const heavy = p.move === 'heavy';
    if (p.f === (heavy ? 20 : 10) && !p.hit) {
      const reach = heavy ? 40 : 30;
      const d = (e.x - p.x) * p.face;
      if (d > 0 && d < reach && e.hp > 0) { e.hp -= heavy ? 12 : 5; e.vx = p.face * 2; e.state = 'hurt'; e.f = 0; p.hit = true; }
    }
    if (p.f >= (heavy ? 40 : 20)) p.state = 'idle';
  }
  if (e.state === 'hurt') { e.f++; e.x += e.vx; e.vx *= 0.8; if (e.f > 15) e.state = 'idle'; }
  if (e.hp <= 0) e.state = 'dead';
}

function draw(g, ctx) {
  const p = g.player, e = g.enemy;
  ctx.fillStyle = '#334'; ctx.fillRect(0, 0, 320, 180);
  ctx.fillStyle = '#565'; ctx.fillRect(0, 140, 320, 40);
  ctx.fillStyle = '#4af'; ctx.fillRect(p.x - 8, p.y - 32, 16, 32);
  let arm = 6;
  if (p.state === 'attack') {
    const total = p.move === 'heavy' ? 40 : 20;
    arm = 6 + (p.move === 'heavy' ? 30 : 20) * Math.sin(Math.PI * p.f / total);
  }
  ctx.fillStyle = '#fff'; ctx.fillRect(p.face > 0 ? p.x : p.x - arm, p.y - 22, arm, 4);
  if (e.state !== 'dead') { ctx.fillStyle = '#e55'; ctx.fillRect(e.x - 8, e.y - 32, 16, 32); }
  ctx.fillStyle = '#fff'; ctx.fillRect(10, 10, Math.max(0, e.hp), 4);
}

if (typeof module !== 'undefined') module.exports = { createGame, step, draw };
