// The Teahouse at Dusk — the inventory strip.
// A low wooden strip along the bottom of the screen. Each carried
// object sits in its own slot, drawn in code; tapping one selects it,
// and the selected slot glows gold.

const STRIP_Y = 748;
const SLOT = 44;

export function drawItemIcon(ctx, id, x, y, size) {
  const s = size / 44;
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(s, s);
  if (id === 'cup') {
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.ellipse(0, 4, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6a3a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(15, 2, 7, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.fillStyle = '#c9b48a';
    ctx.beginPath();
    ctx.ellipse(0, -3, 15, 6, 0, 0, Math.PI);
    ctx.fill();
  } else if (id === 'tea') {
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath();
    ctx.ellipse(0, 4, 15, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#8a6a3a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(15, 2, 7, -Math.PI / 2, Math.PI / 2);
    ctx.stroke();
    ctx.fillStyle = '#c98a3d';
    ctx.beginPath();
    ctx.ellipse(0, -3, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(240,240,255,0.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-4, -10);
    ctx.quadraticCurveTo(-2, -18, -6, -24);
    ctx.stroke();
  } else if (id === 'leaf') {
    ctx.fillStyle = '#9fd67f';
    for (const [lx, ang] of [[-8, -0.5], [0, 0], [8, 0.5]]) {
      ctx.save();
      ctx.translate(lx, 0);
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.ellipse(0, 0, 6, 12, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.strokeStyle = '#4a7a3a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(0, 12);
    ctx.stroke();
  } else if (id === 'charm') {
    ctx.fillStyle = '#ffd98f';
    ctx.beginPath();
    ctx.ellipse(0, 2, 10, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#a33d2a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 2, 10, 13, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#a33d2a';
    ctx.fillRect(-3, -14, 6, 6);
    ctx.strokeStyle = '#a33d2a';
    ctx.beginPath();
    ctx.moveTo(0, 15);
    ctx.lineTo(0, 20);
    ctx.stroke();
  }
  ctx.restore();
}

export function drawInventory(ctx, state) {
  // Wooden strip.
  ctx.fillStyle = 'rgba(30,18,8,0.92)';
  ctx.fillRect(0, STRIP_Y, 1280, 52);
  ctx.fillStyle = '#c9a227';
  ctx.fillRect(0, STRIP_Y, 1280, 2);
  ctx.fillStyle = '#f7ecd0';
  ctx.font = '600 13px Georgia, "Times New Roman", serif';
  ctx.textBaseline = 'middle';
  ctx.fillText('Satchel', 16, STRIP_Y + 26);
  // Slots, left to right, room for each name beside its slot.
  const PITCH = 154;
  state.inventory.forEach((item, i) => {
    const sx = 100 + i * PITCH;
    const sy = STRIP_Y + 4;
    const selected = state.selected === item.id;
    ctx.fillStyle = selected ? 'rgba(255,214,130,0.25)' : 'rgba(255,255,255,0.08)';
    ctx.beginPath();
    ctx.roundRect(sx, sy, SLOT, SLOT, 8);
    ctx.fill();
    ctx.strokeStyle = selected ? '#ffd682' : 'rgba(247,236,208,0.4)';
    ctx.lineWidth = selected ? 2.5 : 1.5;
    ctx.stroke();
    drawItemIcon(ctx, item.id, sx + SLOT / 2, sy + SLOT / 2, 34);
    ctx.fillStyle = '#f7ecd0';
    ctx.font = '12px Georgia, "Times New Roman", serif';
    ctx.fillText(item.name, sx + SLOT + 6, sy + SLOT / 2);
  });
  // A quiet hint on the right.
  ctx.fillStyle = 'rgba(247,236,208,0.65)';
  ctx.font = 'italic 13px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'right';
  ctx.fillText('Click a glowing ring to use it · click an object to carry it in hand', 1264, STRIP_Y + 26);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

// Returns the inventory item under a click, or null. Slots are laid out
// exactly as drawInventory draws them.
export function inventoryAt(state, px, py) {
  if (py < STRIP_Y + 4 || py > STRIP_Y + 4 + SLOT) return null;
  for (let i = 0; i < state.inventory.length; i++) {
    const sx = 100 + i * 154;
    if (px >= sx && px <= sx + SLOT) return state.inventory[i];
  }
  return null;
}
