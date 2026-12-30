// Platformer: arrows move, Z jumps. step() runs at 60 fps. The level is wider than the screen.
const PLATFORMS = [
  { x: 0, y: 160, w: 260 }, { x: 180, y: 118, w: 60 }, { x: 290, y: 90, w: 60 },
  { x: 400, y: 160, w: 200 }, { x: 640, y: 125, w: 80 }, { x: 770, y: 160, w: 300 },
];

function createGame() {
  return { t: 0, player: { x: 40, y: 160, vx: 0, vy: 0, grounded: true }, cam: { x: 0, y: 0 } };
}

function step(g, input) {
  g.t++;
  const p = g.player;
  p.vx = (input.right ? 2 : 0) - (input.left ? 2 : 0);
  if (input.a && p.grounded) { p.vy = -5; p.grounded = false; }
  p.vy += 0.18;
  const oldY = p.y;
  p.x += p.vx; p.y += p.vy;
  p.grounded = false;
  for (const s of PLATFORMS) {
    if (p.x > s.x && p.x < s.x + s.w && oldY <= s.y && p.y >= s.y) { p.y = s.y; p.vy = 0; p.grounded = true; }
  }
  if (p.y > 260) { p.x = 40; p.y = 160; p.vy = 0; }
  g.cam.x = p.x - 160; g.cam.y = p.y - 110;
}

function draw(g, ctx) {
  const p = g.player;
  ctx.fillStyle = '#223'; ctx.fillRect(0, 0, 320, 180);
  ctx.fillStyle = '#6a6';
  for (const s of PLATFORMS) ctx.fillRect(s.x - g.cam.x, s.y - g.cam.y, s.w, 12);
  ctx.fillStyle = '#fc4'; ctx.fillRect(p.x - 6 - g.cam.x, p.y - 16 - g.cam.y, 12, 16);
}

if (typeof module !== 'undefined') module.exports = { createGame, step, draw };
