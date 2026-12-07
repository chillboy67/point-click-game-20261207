// sprites.js — every figure in the game, drawn with canvas paths:
// Pip the apprentice, Old Maren, Miso the cat, and the inventory icons.
// No image files anywhere: the art is code, so the game loads nothing.

export function drawPip(ctx, x, y, facing, bob, scale = 1) {
  // A small apprentice in a teal hooded cloak, lantern in hand.
  // The silhouette reads at a glance: hood point, cloak flare, warm lantern dot.
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(facing * scale, scale);
  const bounce = Math.sin(bob) * 2;
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(0, 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // cloak
  ctx.fillStyle = '#2f7d7a';
  ctx.beginPath();
  ctx.moveTo(0, -62 + bounce * 0.4);
  ctx.quadraticCurveTo(20, -58, 24, -6);
  ctx.quadraticCurveTo(12, 0, 0, 0);
  ctx.quadraticCurveTo(-12, 0, -24, -6);
  ctx.quadraticCurveTo(-20, -58, 0, -62 + bounce * 0.4);
  ctx.fill();
  // cloak trim
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-22, -10);
  ctx.quadraticCurveTo(0, -2, 22, -10);
  ctx.stroke();
  // hood
  ctx.fillStyle = '#2f7d7a';
  ctx.beginPath();
  ctx.moveTo(0, -92 + bounce * 0.4);
  ctx.quadraticCurveTo(17, -88, 15, -66);
  ctx.quadraticCurveTo(8, -58, 0, -58);
  ctx.quadraticCurveTo(-8, -58, -15, -66);
  ctx.quadraticCurveTo(-17, -88, 0, -92 + bounce * 0.4);
  ctx.fill();
  // hood point
  ctx.beginPath();
  ctx.moveTo(-2, -92 + bounce * 0.4);
  ctx.quadraticCurveTo(6, -102, 14, -96);
  ctx.quadraticCurveTo(6, -90, -2, -90);
  ctx.fill();
  // face
  ctx.fillStyle = '#f7cfa8';
  ctx.beginPath();
  ctx.arc(2, -72 + bounce * 0.4, 9, 0, Math.PI * 2);
  ctx.fill();
  // eyes
  ctx.fillStyle = '#241d18';
  ctx.beginPath();
  ctx.arc(5, -73 + bounce * 0.4, 1.4, 0, Math.PI * 2);
  ctx.arc(10, -73 + bounce * 0.4, 1.4, 0, Math.PI * 2);
  ctx.fill();
  // little lantern swinging from the hand
  const swing = Math.sin(bob * 0.5) * 4;
  ctx.strokeStyle = '#8a6a3f';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(16, -34 + bounce * 0.4);
  ctx.lineTo(22 + swing, -22);
  ctx.stroke();
  ctx.fillStyle = '#3a2f1d';
  ctx.fillRect(18 + swing, -24, 9, 11);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(22.5 + swing, -18.5, 3.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawMaren(ctx, x, y, t, glasses = false) {
  // Old Maren, keeper of the lighthouse for forty years: grey bun, plum
  // shawl, rocking chair by the fire. She sits; she remembers everything.
  ctx.save();
  ctx.translate(x, y);
  const rock = Math.sin(t * 0.9) * 2;
  // rocking chair
  ctx.strokeStyle = '#6b4a2f';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(0, 6, 34, Math.PI * 0.15, Math.PI * 0.85);
  ctx.stroke();
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(-26, 2); ctx.lineTo(-26, -52);
  ctx.moveTo(26, 2); ctx.lineTo(26, -52);
  ctx.moveTo(-26, -52); ctx.lineTo(26, -52);
  ctx.stroke();
  // shawl (plum) and dress
  ctx.fillStyle = '#7a4a6e';
  ctx.beginPath();
  ctx.moveTo(-24, -52 + rock);
  ctx.quadraticCurveTo(0, -62 + rock, 24, -52 + rock);
  ctx.lineTo(28, 0);
  ctx.quadraticCurveTo(0, 8, -28, 0);
  ctx.closePath();
  ctx.fill();
  // head
  ctx.fillStyle = '#f2c9a0';
  ctx.beginPath();
  ctx.arc(0, -70 + rock, 13, 0, Math.PI * 2);
  ctx.fill();
  // grey bun
  ctx.fillStyle = '#cfc8bd';
  ctx.beginPath();
  ctx.arc(0, -84 + rock, 8, 0, Math.PI * 2);
  ctx.arc(-11, -76 + rock, 5, 0, Math.PI * 2);
  ctx.arc(11, -76 + rock, 5, 0, Math.PI * 2);
  ctx.fill();
  // spectacles (only after Pip returns them)
  if (glasses) {
    ctx.strokeStyle = '#d8b25c';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(-5, -70 + rock, 4.4, 0, Math.PI * 2);
    ctx.arc(5, -70 + rock, 4.4, 0, Math.PI * 2);
    ctx.moveTo(-1, -70 + rock); ctx.lineTo(1, -70 + rock);
    ctx.stroke();
  }
  // eyes
  ctx.fillStyle = '#241d18';
  ctx.beginPath();
  ctx.arc(-5, -71 + rock, 1.3, 0, Math.PI * 2);
  ctx.arc(5, -71 + rock, 1.3, 0, Math.PI * 2);
  ctx.fill();
  // knitting in her lap: two needles, a ball of yarn
  ctx.strokeStyle = '#c9a86a';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(-8, -30 + rock); ctx.lineTo(4, -44 + rock);
  ctx.moveTo(8, -30 + rock); ctx.lineTo(-2, -44 + rock);
  ctx.stroke();
  ctx.fillStyle = '#b8574a';
  ctx.beginPath();
  ctx.arc(14, -24 + rock, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function drawCat(ctx, x, y, t, petted) {
  // Miso, the lighthouse cat: ginger, loaf-shaped, tail curled.
  ctx.save();
  ctx.translate(x, y);
  const breathe = Math.sin(t * 1.6) * 1.5;
  // tail
  ctx.strokeStyle = '#d98a3d';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-26, -6);
  ctx.quadraticCurveTo(-38, -22, -28, -34 + breathe);
  ctx.stroke();
  // body (loaf)
  ctx.fillStyle = '#e09a4a';
  ctx.beginPath();
  ctx.ellipse(0, -12, 26, 15 + breathe * 0.3, 0, 0, Math.PI * 2);
  ctx.fill();
  // stripes
  ctx.strokeStyle = '#b96f2a';
  ctx.lineWidth = 2.5;
  for (const sx of [-14, -4, 6]) {
    ctx.beginPath();
    ctx.moveTo(sx, -24);
    ctx.quadraticCurveTo(sx + 3, -14, sx, -4);
    ctx.stroke();
  }
  // head
  ctx.beginPath();
  ctx.arc(24, -26, 12, 0, Math.PI * 2);
  ctx.fill();
  // ears
  ctx.beginPath();
  ctx.moveTo(15, -34); ctx.lineTo(18, -44); ctx.lineTo(23, -35);
  ctx.moveTo(26, -36); ctx.lineTo(31, -44); ctx.lineTo(34, -34);
  ctx.fill();
  // eyes: happy slits when petted, round otherwise
  ctx.fillStyle = '#241d18';
  if (petted) {
    ctx.beginPath();
    ctx.moveTo(19, -27); ctx.quadraticCurveTo(22, -30, 25, -27);
    ctx.moveTo(28, -27); ctx.quadraticCurveTo(31, -30, 34, -27);
    ctx.stroke();
  } else {
    ctx.beginPath();
    ctx.arc(22, -27, 1.8, 0, Math.PI * 2);
    ctx.arc(31, -27, 1.8, 0, Math.PI * 2);
    ctx.fill();
  }
  // pink nose
  ctx.fillStyle = '#e58a8a';
  ctx.beginPath();
  ctx.moveTo(33, -22); ctx.lineTo(37, -22); ctx.lineTo(35, -19);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

// --- inventory icons, drawn small inside the strip -------------------------

export function drawItemIcon(ctx, id, cx, cy, s = 1) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(s, s);
  ctx.lineWidth = 2;
  if (id === 'spectacles') {
    ctx.strokeStyle = '#d8b25c';
    ctx.beginPath();
    ctx.arc(-9, 0, 8, 0, Math.PI * 2);
    ctx.arc(9, 0, 8, 0, Math.PI * 2);
    ctx.moveTo(-1, 0); ctx.lineTo(1, 0);
    ctx.moveTo(-17, -2); ctx.lineTo(-24, -6);
    ctx.moveTo(17, -2); ctx.lineTo(24, -6);
    ctx.stroke();
    ctx.fillStyle = 'rgba(180,220,255,0.35)';
    ctx.beginPath();
    ctx.arc(-9, 0, 8, 0, Math.PI * 2);
    ctx.arc(9, 0, 8, 0, Math.PI * 2);
    ctx.fill();
  } else if (id === 'brassKey') {
    ctx.strokeStyle = '#d8b25c';
    ctx.fillStyle = '#d8b25c';
    ctx.beginPath();
    ctx.arc(-8, -8, 7, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0)';
    ctx.stroke();
    ctx.fillStyle = '#d8b25c';
    ctx.fillRect(-2, -10, 20, 4);
    ctx.fillRect(12, -6, 4, 8);
    ctx.fillRect(18, -6, 4, 6);
  } else if (id === 'oilCan') {
    ctx.fillStyle = '#7a8a99';
    ctx.beginPath();
    ctx.moveTo(-12, -6); ctx.lineTo(6, -6); ctx.lineTo(10, 12); ctx.lineTo(-12, 12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5a6a79';
    ctx.beginPath();
    ctx.moveTo(6, -6); ctx.quadraticCurveTo(18, -14, 24, -4);
    ctx.lineTo(20, 0); ctx.quadraticCurveTo(14, -6, 8, -2);
    ctx.stroke();
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(20, -5, 2.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#4a5a69';
    ctx.beginPath();
    ctx.moveTo(-12, -6); ctx.lineTo(-12, -12); ctx.lineTo(-4, -12); ctx.lineTo(-4, -6);
    ctx.stroke();
  } else if (id === 'flint') {
    ctx.fillStyle = '#8d949c';
    ctx.beginPath();
    ctx.moveTo(-14, 8); ctx.lineTo(-6, -12); ctx.lineTo(10, -10); ctx.lineTo(16, 6); ctx.lineTo(2, 12);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#ffd98a';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-2, -8); ctx.lineTo(6, -2); ctx.lineTo(-2, 4);
    ctx.stroke();
  } else if (id === 'fishTreat') {
    ctx.fillStyle = '#c98a4a';
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 6, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a5a2a';
    ctx.beginPath();
    ctx.moveTo(14, -3); ctx.lineTo(24, -8); ctx.lineTo(24, 2); ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#241d18';
    ctx.beginPath();
    ctx.arc(-8, -2, 1.6, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}
