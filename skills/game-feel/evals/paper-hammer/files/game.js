// Hammer: arrows walk, Z swings. step() runs at 60 per second.
const HIT_FRAME = 18, SWING = 40, REACH = 46, DAMAGE = 10, WALK = 1.2, GROUND = 145;

function spawn() {
  return [
    { kind: 'crate', x: 130, w: 18, h: 18, hp: 10 },
    { kind: 'golem', x: 190, w: 26, h: 44, hp: 50 },
    { kind: 'crate', x: 236, w: 18, h: 18, hp: 10 },
    { kind: 'golem', x: 285, w: 26, h: 44, hp: 50 },
  ];
}

function createGame() {
  return { t: 0, clear: 0, player: { x: 50, face: 1, state: 'idle', f: 0 }, targets: spawn() };
}

function step(g, input) {
  g.t++;
  const p = g.player;
  if (p.state === 'idle') {
    const dx = (input.right ? WALK : 0) - (input.left ? WALK : 0);
    if (dx) p.face = Math.sign(dx);
    p.x = Math.max(10, Math.min(310, p.x + dx));
    if (input.a) { p.state = 'swing'; p.f = 0; }
  } else {
    p.f++;
    if (p.f === HIT_FRAME) {
      const near = g.targets.filter(e => e.hp > 0 && (e.x - p.x) * p.face > 0 && Math.abs(e.x - p.x) < REACH);
      near.sort((a, b) => Math.abs(a.x - p.x) - Math.abs(b.x - p.x));
      if (near[0]) near[0].hp -= DAMAGE;
    }
    if (p.f >= SWING) p.state = 'idle';
  }
  if (g.targets.every(e => e.hp <= 0) && ++g.clear > 120) { g.targets = spawn(); g.clear = 0; }
}

function draw(g, ctx) {
  const p = g.player;
  ctx.fillStyle = '#9bc'; ctx.fillRect(0, 0, 320, 180);
  ctx.fillStyle = '#685'; ctx.fillRect(0, GROUND, 320, 35);
  for (const e of g.targets) {
    if (e.hp <= 0) continue;
    ctx.fillStyle = e.kind === 'crate' ? '#a73' : '#778';
    ctx.fillRect(e.x - e.w / 2, GROUND - e.h, e.w, e.h);
  }
  ctx.fillStyle = '#36c'; ctx.fillRect(p.x - 6, GROUND - 24, 12, 24);
  const a = p.state === 'swing' ? -1 + 1.2 * Math.sin(Math.PI * p.f / SWING) : -1;
  ctx.save();
  ctx.translate(p.x, GROUND - 14); ctx.scale(p.face, 1); ctx.rotate(a);
  ctx.fillStyle = '#542'; ctx.fillRect(0, -2, 30, 4);
  ctx.fillStyle = '#444'; ctx.fillRect(26, -10, 14, 20);
  ctx.restore();
}

if (typeof module !== 'undefined') module.exports = { createGame, step, draw };
