// Tank from above: arrows drive, Z fires. step() runs at 60 per second.
const DRIVE = 0.8, RELOAD = 50, SHELL_SPEED = 5, DAMAGE = 1;
const DIRS = { right: [1, 0], left: [-1, 0], down: [0, 1], up: [0, -1] };

function spawn() {
  const out = [];
  for (let i = 0; i < 5; i++) out.push({ kind: 'wall', x: 150, y: 50 + i * 20, r: 10, hp: 2 });
  for (const [x, y] of [[230, 40], [270, 90], [230, 140], [70, 30]]) out.push({ kind: 'tank', x, y, r: 11, hp: 3 });
  return out;
}

function createGame() {
  return { t: 0, clear: 0, tank: { x: 60, y: 90, dir: 'right', reload: 0 }, shells: [], targets: spawn() };
}

function step(g, input) {
  g.t++;
  const k = g.tank;
  for (const d of ['up', 'down', 'left', 'right']) {
    if (!input[d]) continue;
    k.dir = d;
    const x = k.x + DIRS[d][0] * DRIVE, y = k.y + DIRS[d][1] * DRIVE;
    const blocked = g.targets.some(e => e.hp > 0 && Math.abs(e.x - x) < e.r + 10 && Math.abs(e.y - y) < e.r + 10);
    if (!blocked && x > 12 && x < 308 && y > 12 && y < 168) { k.x = x; k.y = y; }
    break;
  }
  if (k.reload > 0) k.reload--;
  if (input.a && !k.reload) {
    const [dx, dy] = DIRS[k.dir];
    g.shells.push({ x: k.x + dx * 16, y: k.y + dy * 16, dx, dy, live: true });
    k.reload = RELOAD;
  }
  for (const s of g.shells) {
    s.x += s.dx * SHELL_SPEED; s.y += s.dy * SHELL_SPEED;
    const e = g.targets.find(e => e.hp > 0 && Math.abs(e.x - s.x) < e.r + 2 && Math.abs(e.y - s.y) < e.r + 2);
    if (e) { e.hp -= DAMAGE; s.live = false; }
    if (s.x < 0 || s.x > 320 || s.y < 0 || s.y > 180) s.live = false;
  }
  g.shells = g.shells.filter(s => s.live);
  if (g.targets.every(e => e.hp <= 0) && ++g.clear > 120) { g.targets = spawn(); g.clear = 0; }
}

function draw(g, ctx) {
  const k = g.tank;
  ctx.fillStyle = '#cb8'; ctx.fillRect(0, 0, 320, 180);
  for (const e of g.targets) {
    if (e.hp <= 0) continue;
    ctx.fillStyle = e.kind === 'wall' ? '#a54' : '#734';
    ctx.fillRect(e.x - e.r, e.y - e.r, e.r * 2, e.r * 2);
    if (e.kind === 'tank') { ctx.fillStyle = '#412'; ctx.fillRect(e.x - 16, e.y - 2, 16, 4); }
  }
  const [dx, dy] = DIRS[k.dir];
  ctx.fillStyle = '#374'; ctx.fillRect(k.x - 10, k.y - 10, 20, 20);
  ctx.fillStyle = '#152'; ctx.fillRect(k.x + Math.min(0, dx * 18) - (dx ? 0 : 2), k.y + Math.min(0, dy * 18) - (dy ? 0 : 2), dx ? 18 : 4, dy ? 18 : 4);
  ctx.fillStyle = '#222'; for (const s of g.shells) ctx.fillRect(s.x - 1.5, s.y - 1.5, 3, 3);
}

if (typeof module !== 'undefined') module.exports = { createGame, step, draw };
