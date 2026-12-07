// The Teahouse at Dusk — the clickable hotspots.
// Each hotspot is an ellipse on the scene with a name, a hint, and a
// glow that answers the cursor at once. Hovering shows its label; the
// cursor turns into a pointer over one.

export const HOTSPOTS = [
  {
    id: 'chest',
    label: 'Tea chest',
    hint: 'Something green glimmers inside.',
    x: 225, y: 592, rx: 85, ry: 40,
  },
  {
    id: 'teapot',
    label: 'Teapot',
    hint: 'The pot waits on the low table.',
    x: 640, y: 540, rx: 70, ry: 36,
  },
  {
    id: 'kettle',
    label: 'Iron kettle',
    hint: 'The kettle sings over the stove.',
    x: 990, y: 532, rx: 75, ry: 48,
  },
  {
    id: 'keeper',
    label: 'Keeper Rin',
    hint: 'The keeper watches you, patient as dusk.',
    x: 1085, y: 500, rx: 60, ry: 120,
  },
  {
    id: 'window',
    label: 'Moon window',
    hint: 'The moon climbs over the far ridge.',
    x: 880, y: 150, rx: 130, ry: 95,
  },
];

export function hotspotAt(px, py) {
  for (const spot of HOTSPOTS) {
    const dx = (px - spot.x) / spot.rx;
    const dy = (py - spot.y) / spot.ry;
    if (dx * dx + dy * dy <= 1) return spot;
  }
  return null;
}

function drawLabel(ctx, text, x, y) {
  ctx.font = '600 15px Georgia, "Times New Roman", serif';
  const w = ctx.measureText(text).width + 22;
  const lx = Math.max(8, Math.min(1280 - w - 8, x - w / 2));
  const ly = y;
  ctx.fillStyle = 'rgba(20,14,8,0.88)';
  ctx.beginPath();
  ctx.roundRect(lx, ly, w, 28, 8);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = '#f7ecd0';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, lx + w / 2, ly + 15);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

export function drawHotspots(ctx, state, t) {
  const pulse = 0.5 + 0.5 * Math.sin(t * 2.2);
  for (const spot of HOTSPOTS) {
    // On the title screen the panel covers the window, so its ring and
    // label would only show as a ghost through the panel: skip it there.
    if (spot.id === 'window' && state.phase === 'title') continue;
    const hovered = state.hoverId === spot.id;
    const alpha = hovered ? 0.85 : 0.28 + 0.22 * pulse;
    // A soft ring that says "this answers back".
    ctx.strokeStyle = `rgba(255,214,130,${alpha})`;
    ctx.lineWidth = hovered ? 3.5 : 2;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.ellipse(spot.x, spot.y, spot.rx, spot.ry, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    // A small star at the ring's top.
    const starY = spot.y - spot.ry - 6 + Math.sin(t * 2 + spot.x) * 2;
    ctx.fillStyle = `rgba(255,222,150,${0.5 + 0.4 * pulse})`;
    ctx.beginPath();
    ctx.arc(spot.x, starY, hovered ? 5 : 3.5, 0, Math.PI * 2);
    ctx.fill();
    // Labels: always in screenshot mode, on hover while playing.
    // Below the ring, unless that would run into the dialogue box —
    // then above it.
    if (state.showLabels || hovered) {
      const below = spot.y + spot.ry + 38;
      const labelY = below > 632 ? spot.y - spot.ry - 40 : spot.y + spot.ry + 10;
      drawLabel(ctx, spot.label, spot.x, labelY);
    }
  }
}
