// The Teahouse at Dusk — the two people in the scene.
// Keeper Rin, who stands behind the low table and remembers what the
// traveler has done, and the traveler, who stands by the door with a
// satchel. Both are drawn in code, readable by silhouette alone.

export function drawKeeper(ctx, x, y, t, mood) {
  const bob = Math.sin(t * 1.1) * 2;
  const by = y + bob;
  // Long robe, deep teal with a pale collar.
  ctx.fillStyle = '#1f5a52';
  ctx.beginPath();
  ctx.moveTo(x - 46, by + 190);
  ctx.quadraticCurveTo(x - 52, by + 60, x - 26, by + 34);
  ctx.lineTo(x + 26, by + 34);
  ctx.quadraticCurveTo(x + 52, by + 60, x + 46, by + 190);
  ctx.closePath();
  ctx.fill();
  // Apron.
  ctx.fillStyle = '#e8dcc0';
  ctx.beginPath();
  ctx.moveTo(x - 22, by + 60);
  ctx.lineTo(x + 22, by + 60);
  ctx.lineTo(x + 30, by + 170);
  ctx.lineTo(x - 30, by + 170);
  ctx.closePath();
  ctx.fill();
  // Sash.
  ctx.fillStyle = '#a33d2a';
  ctx.fillRect(x - 30, by + 96, 60, 10);
  // Arms, folded in front.
  ctx.strokeStyle = '#1f5a52';
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 24, by + 60);
  ctx.quadraticCurveTo(x - 34, by + 108, x - 8, by + 116);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 24, by + 60);
  ctx.quadraticCurveTo(x + 34, by + 108, x + 8, by + 116);
  ctx.stroke();
  // Head and hair bun.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, by + 12, 22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2118';
  ctx.beginPath();
  ctx.arc(x, by + 2, 22, Math.PI, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, by - 20, 10, 0, Math.PI * 2);
  ctx.fill();
  // Hairpin.
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x - 12, by - 22);
  ctx.lineTo(x + 14, by - 28);
  ctx.stroke();
  // Face: closed, kind eyes and a smile that widens when the tea is served.
  ctx.strokeStyle = '#2e2118';
  ctx.lineWidth = 2;
  const smile = mood === 'happy' ? 8 : 4;
  ctx.beginPath();
  ctx.arc(x - 8, by + 12, 4, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x + 8, by + 12, 4, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(x, by + 18, smile, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.stroke();
  // Blush.
  ctx.fillStyle = 'rgba(220,120,110,0.5)';
  ctx.beginPath();
  ctx.arc(x - 13, by + 18, 4, 0, Math.PI * 2);
  ctx.arc(x + 13, by + 18, 4, 0, Math.PI * 2);
  ctx.fill();
}

export function drawTraveler(ctx, x, y, t) {
  const bob = Math.sin(t * 1.3 + 1) * 2;
  const by = y + bob;
  // Dusty blue cloak.
  ctx.fillStyle = '#4a5a8a';
  ctx.beginPath();
  ctx.moveTo(x - 40, by + 180);
  ctx.quadraticCurveTo(x - 46, by + 56, x - 22, by + 32);
  ctx.lineTo(x + 22, by + 32);
  ctx.quadraticCurveTo(x + 46, by + 56, x + 40, by + 180);
  ctx.closePath();
  ctx.fill();
  // Cloak clasp and satchel strap.
  ctx.fillStyle = '#c9a227';
  ctx.beginPath();
  ctx.arc(x, by + 52, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#6d4525';
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(x - 20, by + 40);
  ctx.lineTo(x + 22, by + 96);
  ctx.stroke();
  // Satchel.
  ctx.fillStyle = '#7a4c28';
  ctx.beginPath();
  ctx.roundRect(x + 8, by + 92, 34, 28, 6);
  ctx.fill();
  ctx.fillStyle = '#a33d2a';
  ctx.fillRect(x + 8, by + 92, 34, 8);
  // Wide traveler's hat.
  ctx.fillStyle = '#8a6a3a';
  ctx.beginPath();
  ctx.ellipse(x, by - 6, 40, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(x, by - 8, 18, Math.PI, Math.PI * 2);
  ctx.fill();
  // Face in the hat's shade, eyes looking toward the keeper.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, by + 10, 19, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2e2118';
  ctx.beginPath();
  ctx.arc(x + 5, by + 8, 2.5, 0, Math.PI * 2);
  ctx.arc(x + 13, by + 8, 2.5, 0, Math.PI * 2);
  ctx.fill();
  // A walking stick, planted on the floor.
  ctx.strokeStyle = '#5d3a1e';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 48, by + 40);
  ctx.lineTo(x - 52, by + 184);
  ctx.stroke();
}
