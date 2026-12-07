// The Teahouse at Dusk — the painted scene.
// Everything on screen is drawn here in code: the dusk sky over the
// mountains, the moon in the window, the wooden teahouse, the low table,
// the stove and kettle, the tea chest, the hanging lanterns and the steam.

const W = 1280;
const H = 800;

function ridge(ctx, baseY, amp, color, seed) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(0, baseY);
  for (let x = 0; x <= W; x += 80) {
    const y = baseY + Math.sin((x + seed) * 0.011) * amp + Math.sin((x + seed) * 0.004) * amp * 1.6;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H);
  ctx.closePath();
  ctx.fill();
}

function drawSky(ctx, t) {
  const sky = ctx.createLinearGradient(0, 0, 0, 460);
  sky.addColorStop(0, '#241d4e');
  sky.addColorStop(0.45, '#5d3a68');
  sky.addColorStop(0.75, '#b25a52');
  sky.addColorStop(1, '#e08a5a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 470);

  // Stars fading in as dusk deepens.
  ctx.fillStyle = 'rgba(255,255,240,0.85)';
  const stars = [[90, 60], [210, 120], [330, 48], [470, 90], [620, 40], [760, 110], [900, 55], [1080, 90], [1190, 40], [150, 180], [540, 150], [1010, 160]];
  for (const [x, y] of stars) {
    const tw = 0.5 + 0.5 * Math.sin(t * 1.4 + x);
    ctx.globalAlpha = 0.25 + 0.55 * tw;
    ctx.beginPath();
    ctx.arc(x, y, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // The moon, climbing over the far ridge, inside the window.
  const moonX = 880;
  const moonY = 140;
  const halo = ctx.createRadialGradient(moonX, moonY, 10, moonX, moonY, 110);
  halo.addColorStop(0, 'rgba(255,244,214,0.55)');
  halo.addColorStop(1, 'rgba(255,244,214,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(moonX - 120, moonY - 120, 240, 240);
  ctx.fillStyle = '#f7ecd0';
  ctx.beginPath();
  ctx.arc(moonX, moonY, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214,196,160,0.7)';
  ctx.beginPath();
  ctx.arc(moonX - 14, moonY - 8, 9, 0, Math.PI * 2);
  ctx.arc(moonX + 12, moonY + 14, 6, 0, Math.PI * 2);
  ctx.arc(moonX + 16, moonY - 16, 5, 0, Math.PI * 2);
  ctx.fill();

  ridge(ctx, 330, 34, '#4a3560', 0);
  ridge(ctx, 380, 44, '#38284a', 260);
  ridge(ctx, 430, 30, '#2a1e38', 520);
}

function drawRoom(ctx) {
  // Back wall of the teahouse, warm timber.
  ctx.fillStyle = '#5a3d28';
  ctx.fillRect(0, 0, W, 470);
  // The great open window: the dusk outside is painted behind the wall,
  // so the window is a hole cut through it.
  ctx.save();
  ctx.beginPath();
  ctx.rect(300, 60, 680, 380);
  ctx.clip();
  drawSky(ctx, 1.5);
  ctx.restore();
  // Window frame.
  ctx.fillStyle = '#3a2617';
  ctx.fillRect(288, 48, 704, 16);
  ctx.fillRect(288, 440, 704, 16);
  ctx.fillRect(288, 48, 16, 408);
  ctx.fillRect(964, 48, 16, 408);
  ctx.fillRect(632, 48, 16, 408);
  ctx.fillRect(300, 240, 680, 12);
  // Paper screens at the edges of the window.
  ctx.fillStyle = 'rgba(244,230,200,0.92)';
  ctx.fillRect(60, 70, 200, 370);
  ctx.fillRect(1020, 70, 200, 370);
  ctx.strokeStyle = '#7a5a38';
  ctx.lineWidth = 4;
  for (const sx of [60, 1020]) {
    ctx.strokeRect(sx, 70, 200, 370);
    ctx.beginPath();
    ctx.moveTo(sx, 190);
    ctx.lineTo(sx + 200, 190);
    ctx.moveTo(sx, 310);
    ctx.lineTo(sx + 200, 310);
    ctx.moveTo(sx + 100, 70);
    ctx.lineTo(sx + 100, 440);
    ctx.stroke();
  }
  // Roof beam across the top.
  ctx.fillStyle = '#33200f';
  ctx.fillRect(0, 0, W, 44);
  ctx.fillStyle = '#4a2f1a';
  ctx.fillRect(0, 44, W, 10);
  // Wooden floor.
  const floor = ctx.createLinearGradient(0, 470, 0, H);
  floor.addColorStop(0, '#7a5233');
  floor.addColorStop(1, '#4c3018');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 470, W, H - 470);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 500; y < H; y += 42) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y);
    ctx.stroke();
  }
  // Tatami mat under the table.
  ctx.fillStyle = '#8a7a4a';
  ctx.fillRect(420, 540, 440, 86);
  ctx.fillStyle = '#978852';
  ctx.fillRect(430, 550, 420, 66);
  ctx.strokeStyle = '#5f5228';
  ctx.lineWidth = 3;
  ctx.strokeRect(420, 540, 440, 86);
}

function drawLantern(ctx, x, y, t, lit) {
  const sway = Math.sin(t * 0.7 + x) * 3;
  const lx = x + sway;
  // Cord.
  ctx.strokeStyle = '#2a1a0c';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, 44);
  ctx.lineTo(lx, y - 46);
  ctx.stroke();
  // Glow.
  if (lit) {
    const glow = ctx.createRadialGradient(lx, y, 8, lx, y, 110);
    glow.addColorStop(0, 'rgba(255,190,90,0.5)');
    glow.addColorStop(1, 'rgba(255,190,90,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 120, y - 120, 240, 240);
  }
  // Paper lantern body.
  ctx.fillStyle = lit ? '#ffd98f' : '#d8c49a';
  ctx.beginPath();
  ctx.ellipse(lx, y, 34, 46, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#a33d2a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.ellipse(lx, y, 34, 46, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(163,61,42,0.6)';
  ctx.lineWidth = 2;
  for (const dy of [-26, -9, 9, 26]) {
    ctx.beginPath();
    ctx.ellipse(lx, y + dy, 30, 6, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.fillStyle = '#a33d2a';
  ctx.fillRect(lx - 12, y - 52, 24, 8);
  ctx.fillRect(lx - 12, y + 44, 24, 8);
  // Tassel.
  ctx.strokeStyle = '#a33d2a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(lx, y + 52);
  ctx.lineTo(lx, y + 72);
  ctx.stroke();
}

function drawTable(ctx) {
  // Low lacquered table.
  ctx.fillStyle = '#2e1a0c';
  ctx.fillRect(500, 570, 280, 14);
  ctx.fillStyle = '#4a2a14';
  ctx.fillRect(500, 562, 280, 10);
  ctx.fillStyle = '#2e1a0c';
  ctx.fillRect(516, 584, 14, 42);
  ctx.fillRect(750, 584, 14, 42);
  // Teapot on the table.
  ctx.fillStyle = '#3f6d5a';
  ctx.beginPath();
  ctx.ellipse(640, 540, 42, 26, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#35604e';
  ctx.beginPath();
  ctx.ellipse(640, 522, 20, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2c5244';
  ctx.fillRect(634, 508, 12, 8);
  // Spout and handle.
  ctx.strokeStyle = '#3f6d5a';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(676, 530);
  ctx.quadraticCurveTo(700, 514, 706, 496);
  ctx.stroke();
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(596, 530, 16, Math.PI * 0.6, Math.PI * 1.5);
  ctx.stroke();
  // Two small cups on the table.
  for (const cx of [560, 716]) {
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.ellipse(cx, 554, 16, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c9b48a';
    ctx.beginPath();
    ctx.ellipse(cx, 548, 16, 6, 0, 0, Math.PI);
    ctx.fill();
  }
}

function drawStoveAndKettle(ctx, t, lit) {
  // Stone stove, right of the table.
  ctx.fillStyle = '#6d6d72';
  ctx.beginPath();
  ctx.moveTo(920, 626);
  ctx.lineTo(920, 566);
  ctx.lineTo(1060, 566);
  ctx.lineTo(1060, 626);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#55555a';
  ctx.fillRect(920, 566, 140, 10);
  // Fire glow under the kettle.
  if (lit) {
    const fire = ctx.createRadialGradient(990, 566, 4, 990, 566, 60);
    fire.addColorStop(0, 'rgba(255,170,60,0.8)');
    fire.addColorStop(1, 'rgba(255,120,40,0)');
    ctx.fillStyle = fire;
    ctx.beginPath();
    ctx.arc(990, 566, 60, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff9a3d';
    ctx.beginPath();
    ctx.moveTo(972, 566);
    ctx.quadraticCurveTo(982, 532 + Math.sin(t * 6) * 4, 990, 522);
    ctx.quadraticCurveTo(998, 536 + Math.cos(t * 5) * 4, 1008, 566);
    ctx.closePath();
    ctx.fill();
  }
  // Iron kettle.
  ctx.fillStyle = '#2b2b30';
  ctx.beginPath();
  ctx.ellipse(990, 532, 46, 32, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3a3a40';
  ctx.beginPath();
  ctx.ellipse(990, 512, 18, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#1c1c20';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.arc(990, 518, 34, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.strokeStyle = '#2b2b30';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(1030, 522);
  ctx.quadraticCurveTo(1056, 508, 1062, 486);
  ctx.stroke();
}

function drawChest(ctx, t, leafStillThere) {
  // Wooden tea chest, left of the table, lid ajar, moonleaf glowing inside.
  ctx.fillStyle = '#5d3a1e';
  ctx.fillRect(150, 556, 150, 70);
  ctx.fillStyle = '#6d4525';
  ctx.fillRect(150, 556, 150, 12);
  ctx.strokeStyle = '#3a2410';
  ctx.lineWidth = 3;
  ctx.strokeRect(150, 556, 150, 70);
  ctx.beginPath();
  ctx.moveTo(150, 592);
  ctx.lineTo(300, 592);
  ctx.stroke();
  // Lid, tilted open.
  ctx.save();
  ctx.translate(150, 556);
  ctx.rotate(-0.28);
  ctx.fillStyle = '#7a4c28';
  ctx.fillRect(0, -14, 150, 14);
  ctx.restore();
  if (!leafStillThere) return;
  // A soft green shimmer of moonleaf inside.
  const shimmer = 0.5 + 0.5 * Math.sin(t * 1.8);
  const glow = ctx.createRadialGradient(225, 552, 4, 225, 552, 46);
  glow.addColorStop(0, `rgba(170,230,150,${0.35 + 0.3 * shimmer})`);
  glow.addColorStop(1, 'rgba(170,230,150,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(180, 506, 90, 90);
  ctx.fillStyle = '#9fd67f';
  for (const [lx, ly] of [[205, 548], [225, 542], [245, 548]]) {
    ctx.beginPath();
    ctx.ellipse(lx, ly, 7, 12, (lx - 225) * 0.03, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawSteam(ctx, x, y, t, amount) {
  ctx.strokeStyle = 'rgba(240,240,255,0.55)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  for (let i = 0; i < amount; i++) {
    const p = ((t * 0.35 + i / amount) % 1);
    const sx = x + Math.sin((t + i * 2.1) * 1.6) * 8 * p;
    const sy = y - p * 70;
    ctx.globalAlpha = 0.55 * (1 - p);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + 8, sy - 12, sx - 4, sy - 22);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}

export function drawScene(ctx, state) {
  const t = state.time;
  drawSky(ctx, t);
  drawRoom(ctx);
  drawChest(ctx, t, !state.hasLeaf && !state.leavesInPot && !state.cupFilled);
  drawTable(ctx);
  drawStoveAndKettle(ctx, t, true);
  // Lanterns: one by the door, one by the keeper.
  drawLantern(ctx, 180, 180, t, true);
  drawLantern(ctx, 1195, 165, t, true);
  // Steam rises from the kettle and, once brewed, from the teapot.
  drawSteam(ctx, 990, 506, t, 3);
  if (state.waterPoured) drawSteam(ctx, 640, 506, t, 3);
  // A warm pool of lantern light on the floor.
  const pool = ctx.createRadialGradient(640, 610, 20, 640, 610, 300);
  pool.addColorStop(0, 'rgba(255,190,100,0.10)');
  pool.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = pool;
  ctx.fillRect(340, 470, 600, 162);
}
