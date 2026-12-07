// scenes.js — the two painted rooms: the keeper's cottage and the
// lighthouse cliff at dusk. Everything is canvas gradients and shapes,
// lit warm by fire and lantern light, with a clear focal point in each.

import { W, FLOOR_Y } from './state.js';
import { drawCat, drawMaren } from './sprites.js';

function sky(ctx, top, bottom, stars) {
  const g = ctx.createLinearGradient(0, 0, 0, 420);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 430);
  ctx.fillStyle = '#fff';
  for (const [x, y, r, a] of stars) {
    ctx.globalAlpha = a;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function moon(ctx, x, y, r) {
  const glow = ctx.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  glow.addColorStop(0, 'rgba(255, 240, 200, 0.55)');
  glow.addColorStop(1, 'rgba(255, 240, 200, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(x - r * 4, y - r * 4, r * 8, r * 8);
  ctx.fillStyle = '#ffeec2';
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(214, 190, 140, 0.6)';
  ctx.beginPath();
  ctx.arc(x - r * 0.3, y - r * 0.2, r * 0.16, 0, Math.PI * 2);
  ctx.arc(x + r * 0.25, y + r * 0.3, r * 0.12, 0, Math.PI * 2);
  ctx.fill();
}

function fireGlow(ctx, x, y, t, strength = 1) {
  const flicker = 0.85 + Math.sin(t * 7) * 0.06 + Math.sin(t * 13.7) * 0.05;
  const g = ctx.createRadialGradient(x, y, 4, x, y, 190 * strength * flicker);
  g.addColorStop(0, 'rgba(255, 170, 60, 0.5)');
  g.addColorStop(1, 'rgba(255, 170, 60, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - 200, y - 200, 400, 400);
}

export function drawCottage(ctx, state) {
  const t = state.time;
  // Night through the window, warm lamplight inside.
  sky(ctx, '#1c2340', '#3a3f66', [
    [90, 60, 1.6, 0.9], [180, 110, 1.2, 0.6], [300, 50, 1.8, 0.8],
    [420, 90, 1.1, 0.5], [60, 160, 1.4, 0.7], [250, 150, 1, 0.5],
  ]);
  moon(ctx, 1080, 110, 34);
  // wall
  const wall = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  wall.addColorStop(0, '#4a3428');
  wall.addColorStop(1, '#5d4433');
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, FLOOR_Y);
  // timber beams
  ctx.fillStyle = '#3a2718';
  ctx.fillRect(0, 150, W, 14);
  ctx.fillRect(320, 0, 14, FLOOR_Y);
  ctx.fillRect(900, 0, 14, FLOOR_Y);
  // round window with the moon framed in it
  ctx.fillStyle = '#2c1e12';
  ctx.beginPath();
  ctx.arc(180, 240, 92, 0, Math.PI * 2);
  ctx.fill();
  ctx.save();
  ctx.beginPath();
  ctx.arc(180, 240, 80, 0, Math.PI * 2);
  ctx.clip();
  const wg = ctx.createLinearGradient(180, 160, 180, 320);
  wg.addColorStop(0, '#1c2340');
  wg.addColorStop(1, '#4a5480');
  ctx.fillStyle = wg;
  ctx.fillRect(100, 160, 160, 160);
  moon(ctx, 205, 215, 26);
  ctx.fillStyle = '#fff';
  ctx.beginPath(); ctx.arc(130, 190, 1.6, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(150, 260, 1.2, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.arc(225, 270, 1.4, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
  ctx.strokeStyle = '#2c1e12';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(100, 240); ctx.lineTo(260, 240);
  ctx.moveTo(180, 160); ctx.lineTo(180, 320);
  ctx.stroke();
  // fireplace (left of centre) with a living fire
  ctx.fillStyle = '#6e6a66';
  ctx.fillRect(480, 300, 220, 220);
  ctx.fillStyle = '#57534f';
  ctx.fillRect(480, 300, 220, 18);
  ctx.fillStyle = '#2b2320';
  ctx.fillRect(520, 380, 140, 140);
  const flame = 0.9 + Math.sin(t * 9) * 0.08 + Math.sin(t * 15.3) * 0.05;
  ctx.fillStyle = '#ff9a2e';
  ctx.beginPath();
  ctx.moveTo(560, 520);
  ctx.quadraticCurveTo(545, 460, 590, 420 * flame + 40);
  ctx.quadraticCurveTo(610, 470, 620, 520);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffd23e';
  ctx.beginPath();
  ctx.moveTo(572, 520);
  ctx.quadraticCurveTo(566, 480, 590, 452);
  ctx.quadraticCurveTo(604, 484, 608, 520);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2c22';
  ctx.fillRect(545, 512, 90, 10);
  fireGlow(ctx, 590, 460, t, 1);
  // mantel: the lamp manual and a candle
  ctx.fillStyle = '#7a5a38';
  ctx.fillRect(500, 286, 180, 14);
  ctx.fillStyle = '#f3e6c8';
  ctx.fillRect(520, 266, 34, 20);
  ctx.fillStyle = '#d8c090';
  ctx.fillRect(520, 266, 34, 4);
  // bookshelf (right), where the spectacles hide
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(950, 180, 150, 340);
  ctx.fillStyle = '#3a2718';
  ctx.fillRect(950, 180, 150, 12);
  const bookCols = ['#a34a3a', '#3a6ea3', '#4a8a4a', '#c9a227', '#7a4a8a', '#b8574a', '#2f7d7a'];
  for (let shelf = 0; shelf < 3; shelf++) {
    const y = 210 + shelf * 100;
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = bookCols[(shelf * 5 + i) % bookCols.length];
      const bw = 20 + ((shelf * 3 + i * 5) % 10);
      ctx.fillRect(960 + i * 28, y + 58 - (50 + ((i * 7) % 18)), bw, 50 + ((i * 7) % 18));
    }
    ctx.fillStyle = '#3a2718';
    ctx.fillRect(950, y + 60, 150, 10);
  }
  // round rug, the room's warm centre
  ctx.fillStyle = '#8a3a3a';
  ctx.beginPath();
  ctx.ellipse(640, 585, 260, 42, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#d8b25c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(640, 585, 220, 32, 0, 0, Math.PI * 2);
  ctx.stroke();
  // wooden floor
  ctx.fillStyle = '#6b4a2f';
  ctx.fillRect(0, 520, W, FLOOR_Y - 520);
  ctx.fillStyle = 'rgba(0,0,0,0.18)';
  for (let y = 540; y < FLOOR_Y; y += 26) ctx.fillRect(0, y, W, 3);
  // door to the cliff (right wall, the way out)
  ctx.fillStyle = state.flags.doorUnlocked ? '#5a3d24' : '#3d2817';
  ctx.fillRect(1120, 250, 130, 270);
  ctx.strokeStyle = '#2c1e12';
  ctx.lineWidth = 6;
  ctx.strokeRect(1120, 250, 130, 270);
  ctx.fillStyle = '#d8b25c';
  ctx.beginPath();
  ctx.arc(1232, 390, 7, 0, Math.PI * 2);
  ctx.fill();
  // drawer under the window (left wall), where the brass key waits
  ctx.fillStyle = '#4a3220';
  ctx.fillRect(80, 420, 110, 100);
  ctx.strokeStyle = '#2c1e12';
  ctx.lineWidth = 4;
  ctx.strokeRect(80, 420, 110, 100);
  ctx.beginPath();
  ctx.moveTo(80, 470); ctx.lineTo(190, 470);
  ctx.stroke();
  ctx.fillStyle = '#d8b25c';
  ctx.beginPath();
  ctx.arc(135, 445, 5, 0, Math.PI * 2);
  ctx.arc(135, 495, 5, 0, Math.PI * 2);
  ctx.fill();
  // table with a candle (centre-left)
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(330, 470, 150, 12);
  ctx.fillRect(345, 482, 10, 60);
  ctx.fillRect(455, 482, 10, 60);
  ctx.fillStyle = '#f3e6c8';
  ctx.fillRect(398, 448, 10, 22);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(403, 444, 4, 0, Math.PI * 2);
  ctx.fill();
  fireGlow(ctx, 403, 444, t, 0.35);
  // Old Maren in her rocking chair, knitting by the fire.
  drawMaren(ctx, 660, 522, t, state.flags.spectaclesGiven);
}

export function drawCliff(ctx, state) {
  const t = state.time;
  const lit = state.flags.lampLit;
  // Dusk sky over the sea; when the lamp is lit the whole sky warms.
  sky(ctx, lit ? '#2a2a55' : '#1a1f45', lit ? '#c96a3a' : '#5a4a72', [
    [80, 70, 1.6, 0.9], [200, 130, 1.2, 0.6], [420, 60, 1.8, 0.8],
    [700, 100, 1.1, 0.5], [1100, 60, 1.5, 0.8], [950, 140, 1.2, 0.6],
  ]);
  moon(ctx, 1080, 110, 30);
  // sea
  const sea = ctx.createLinearGradient(0, 380, 0, 560);
  sea.addColorStop(0, lit ? '#8a4a3a' : '#2a3a5a');
  sea.addColorStop(1, '#16233d');
  ctx.fillStyle = sea;
  ctx.fillRect(0, 380, W, 180);
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const y = 400 + i * 26;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 40) {
      const yy = y + Math.sin(x * 0.02 + t * 0.8 + i) * 4;
      if (x === 0) ctx.moveTo(x, yy); else ctx.lineTo(x, yy);
    }
    ctx.stroke();
  }
  // distant headland
  ctx.fillStyle = '#1c2440';
  ctx.beginPath();
  ctx.moveTo(0, 380);
  ctx.quadraticCurveTo(200, 330, 420, 380);
  ctx.closePath();
  ctx.fill();
  // festival lanterns strung across the cliff path
  ctx.strokeStyle = '#3a2c22';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(60, 180);
  ctx.quadraticCurveTo(640, 260, 1220, 180);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const x = 120 + i * 120;
    const y = 180 + Math.sin((x / W) * Math.PI) * 62;
    const sway = Math.sin(t * 1.2 + i) * 3;
    ctx.fillStyle = ['#e85a4a', '#ffd23e', '#4a9a8a'][i % 3];
    ctx.beginPath();
    ctx.ellipse(x + sway, y + 14, 12, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255, 210, 62, 0.85)';
    ctx.beginPath();
    ctx.arc(x + sway, y + 14, 5, 0, Math.PI * 2);
    ctx.fill();
  }
  // cliff ground
  ctx.fillStyle = '#4a3d33';
  ctx.beginPath();
  ctx.moveTo(0, 560);
  ctx.quadraticCurveTo(300, 530, 640, 556);
  ctx.quadraticCurveTo(1000, 580, W, 552);
  ctx.lineTo(W, FLOOR_Y);
  ctx.lineTo(0, FLOOR_Y);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  for (let i = 0; i < 12; i++) {
    const x = (i * 113) % W;
    ctx.beginPath();
    ctx.ellipse(x, 600 + ((i * 37) % 30), 26, 6, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  // THE lighthouse: striped tower, lamp room, the dark (or blazing) lamp
  const lx = 880;
  ctx.fillStyle = '#e8ddc8';
  ctx.beginPath();
  ctx.moveTo(lx - 55, 560);
  ctx.lineTo(lx - 38, 240);
  ctx.lineTo(lx + 38, 240);
  ctx.lineTo(lx + 55, 560);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#a34a3a';
  for (let i = 0; i < 3; i++) {
    const y0 = 300 + i * 80;
    ctx.beginPath();
    ctx.moveTo(lx - 50 + i * 4, y0 + 44);
    ctx.lineTo(lx - 46 + i * 4, y0);
    ctx.lineTo(lx + 46 - i * 4, y0);
    ctx.lineTo(lx + 50 - i * 4, y0 + 44);
    ctx.closePath();
    ctx.fill();
  }
  // gallery + lamp room
  ctx.fillStyle = '#3a2c22';
  ctx.fillRect(lx - 52, 228, 104, 14);
  ctx.fillStyle = lit ? '#ffe9a8' : '#2c3444';
  ctx.fillRect(lx - 34, 178, 68, 50);
  ctx.strokeStyle = '#1c1610';
  ctx.lineWidth = 4;
  ctx.strokeRect(lx - 34, 178, 68, 50);
  ctx.beginPath();
  ctx.moveTo(lx, 178); ctx.lineTo(lx, 228);
  ctx.moveTo(lx - 34, 203); ctx.lineTo(lx + 34, 203);
  ctx.stroke();
  ctx.fillStyle = '#a34a3a';
  ctx.beginPath();
  ctx.moveTo(lx - 40, 178);
  ctx.lineTo(lx, 150);
  ctx.lineTo(lx + 40, 178);
  ctx.closePath();
  ctx.fill();
  if (lit) {
    // the beam: two great cones of light sweeping the night
    const sweep = Math.sin(t * 0.5) * 0.5;
    ctx.save();
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.moveTo(lx, 203);
    ctx.lineTo(lx - 620, 120 + sweep * 90);
    ctx.lineTo(lx - 620, 260 + sweep * 90);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(lx, 203);
    ctx.lineTo(lx + 620, 300 - sweep * 90);
    ctx.lineTo(lx + 620, 160 - sweep * 90);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    const glow = ctx.createRadialGradient(lx, 203, 6, lx, 203, 260);
    glow.addColorStop(0, 'rgba(255, 230, 150, 0.9)');
    glow.addColorStop(1, 'rgba(255, 230, 150, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(lx - 280, -60, 560, 560);
    ctx.fillStyle = '#fff6c8';
    ctx.beginPath();
    ctx.arc(lx, 203, 14, 0, Math.PI * 2);
    ctx.fill();
  } else {
    // a faint, sad glimmer in the dead lamp
    ctx.fillStyle = 'rgba(255, 220, 140, 0.25)';
    ctx.beginPath();
    ctx.arc(lx, 203, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  // workbench with the oil can and toolbox
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(120, 470, 190, 12);
  ctx.fillRect(135, 482, 10, 60);
  ctx.fillRect(285, 482, 10, 60);
  // signpost back to the cottage
  ctx.fillStyle = '#5a3d24';
  ctx.fillRect(70, 480, 10, 60);
  ctx.fillStyle = '#7a5a38';
  ctx.beginPath();
  ctx.moveTo(20, 478);
  ctx.lineTo(120, 478);
  ctx.lineTo(132, 492);
  ctx.lineTo(20, 492);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#2c1e12';
  ctx.font = 'bold 13px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('COTTAGE', 76, 489);
  ctx.fillStyle = '#7a8a99';
  ctx.fillRect(150, 446, 26, 24);
  ctx.fillStyle = '#3a2c22';
  ctx.fillRect(230, 440, 56, 30);
  ctx.fillStyle = '#d8b25c';
  ctx.fillRect(230, 440, 56, 6);
  // Miso the lighthouse cat, loafing by the workbench.
  drawCat(ctx, 345, 568, t, state.flags.catPetted);
  // fireflies (only once the lamp burns — the festival wakes up)
  if (lit) {
    for (let i = 0; i < 26; i++) {
      const fx = (i * 97 + Math.sin(t * 0.7 + i * 2.1) * 60 + 1400) % W;
      const fy = 120 + ((i * 53) % 380) + Math.sin(t * 1.1 + i) * 24;
      ctx.fillStyle = `rgba(255, 230, 130, ${0.4 + 0.5 * Math.abs(Math.sin(t * 2 + i))})`;
      ctx.beginPath();
      ctx.arc(fx, fy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }
}
