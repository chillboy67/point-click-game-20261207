// render.js — one frame of the game: the painted room, Pip walking in
// it, the glowing hotspots, the dialogue bar, the inventory strip and
// the custom cursor that says what will answer a click.

import { FLOOR_Y, H, W } from './state.js';
import { drawCliff, drawCottage } from './scenes.js';
import { drawPip } from './sprites.js';
import { drawInventory } from './inventory.js';

function sparkle(ctx, x, y, t, phase) {
  const p = (t * 1.4 + phase) % 1;
  const r = 3 + p * 7;
  const a = p < 0.5 ? p * 2 : (1 - p) * 2;
  ctx.save();
  ctx.globalAlpha = a * 0.9;
  ctx.strokeStyle = '#ffe9a8';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(x - r, y); ctx.lineTo(x + r, y);
  ctx.moveTo(x, y - r); ctx.lineTo(x, y + r);
  ctx.stroke();
  ctx.restore();
}

function drawHotspots(ctx, state, hotspots, hover) {
  for (const h of hotspots) {
    if (!h.visible()) continue;
    const cx = h.x + h.w / 2;
    const cy = h.y + h.h / 2;
    // a soft halo so usable things read as usable at a glance
    const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, Math.max(h.w, h.h) * 0.75);
    halo.addColorStop(0, 'rgba(255, 233, 168, 0.20)');
    halo.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(cx - h.w, cy - h.h, h.w * 2, h.h * 2);
    // a twinkling sparkle above each hotspot
    sparkle(ctx, cx, h.y + 8, state.time, (h.x % 7) / 7);
    if (hover === h) {
      ctx.strokeStyle = '#ffe9a8';
      ctx.lineWidth = 2.5;
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      ctx.roundRect(h.x - 4, h.y - 4, h.w + 8, h.h + 8, 10);
      ctx.stroke();
      ctx.setLineDash([]);
      // tooltip: verb + name
      ctx.font = 'bold 15px Georgia, serif';
      const label = `${h.verb} ${h.label}`;
      const tw = ctx.measureText(label).width;
      const tx = Math.max(8, Math.min(W - tw - 28, cx - tw / 2));
      const ty = Math.max(8, h.y - 34);
      ctx.fillStyle = 'rgba(20, 14, 36, 0.92)';
      ctx.beginPath();
      ctx.roundRect(tx - 10, ty - 20, tw + 20, 28, 8);
      ctx.fill();
      ctx.fillStyle = '#ffe9a8';
      ctx.textAlign = 'left';
      ctx.fillText(label, tx, ty);
    }
  }
}

function drawDialogue(ctx, state) {
  const d = state.dialogue;
  if (!d) return;
  const [speaker, line] = d.lines[d.i];
  // The bar sits at the TOP, so the painted scene and both characters
  // stay visible while someone is talking.
  const x = 240, y = 16, w = W - 480, h = 118;
  ctx.fillStyle = 'rgba(16, 11, 30, 0.94)';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = '#8a6a3f';
  ctx.lineWidth = 2;
  ctx.stroke();
  // speaker tag
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText(speaker, x + 22, y + 28);
  // the line itself, wrapped
  ctx.fillStyle = '#f3ead8';
  ctx.font = '17px Georgia, serif';
  const words = line.split(' ');
  const lines = [];
  let cur = '';
  for (const word of words) {
    const test = cur ? `${cur} ${word}` : word;
    if (ctx.measureText(test).width > w - 44 && cur) {
      lines.push(cur);
      cur = word;
    } else cur = test;
  }
  lines.push(cur);
  lines.slice(0, 3).forEach((ln, i) => ctx.fillText(ln, x + 22, y + 56 + i * 24));
  // continue hint
  ctx.fillStyle = '#8a7aa8';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.textAlign = 'right';
  ctx.fillText(d.i < d.lines.length - 1 ? 'click to continue ▸' : 'click to close ✕', x + w - 16, y + h - 12);
  ctx.textAlign = 'left';
}

function drawToast(ctx, state) {
  if (!state.toast || state.time > state.toastUntil) return;
  ctx.font = 'italic 16px Georgia, serif';
  const tw = ctx.measureText(state.toast).width;
  const x = (W - tw) / 2 - 14;
  const y = FLOOR_Y - 96;
  ctx.fillStyle = 'rgba(16, 11, 30, 0.85)';
  ctx.beginPath();
  ctx.roundRect(x, y, tw + 28, 34, 10);
  ctx.fill();
  ctx.fillStyle = '#e8ddc8';
  ctx.fillText(state.toast, x + 14, y + 23);
}

function drawTitle(ctx, state) {
  ctx.fillStyle = 'rgba(10, 7, 20, 0.72)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('Pip & the Clockwork', W / 2, 250);
  ctx.fillText('Lighthouse', W / 2, 315);
  ctx.fillStyle = '#e8ddc8';
  ctx.font = 'italic 21px Georgia, serif';
  ctx.fillText('A point-and-click adventure in one long night', W / 2, 368);
  ctx.font = '17px Georgia, serif';
  ctx.fillStyle = '#b8a8d8';
  ctx.fillText('The lighthouse lamp has gone dark on the night of the Star Festival.', W / 2, 420);
  ctx.fillText('Help Pip find what the lamp needs — and mind the cat.', W / 2, 448);
  const pulse = 0.7 + Math.sin(state.time * 2.4) * 0.3;
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.fillText('— Click anywhere to begin —', W / 2, 540);
  ctx.globalAlpha = 1;
  ctx.font = '14px Georgia, serif';
  ctx.fillStyle = '#8a7aa8';
  ctx.fillText('Click to walk · Click glowing things to use them · Click objects in your pockets to hold them', W / 2, 620);
  ctx.textAlign = 'left';
}

function drawWin(ctx, state) {
  ctx.fillStyle = 'rgba(10, 7, 20, 0.45)';
  ctx.fillRect(0, 0, W, H);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 46px Georgia, serif';
  ctx.fillText('The Light Is Back!', W / 2, 240);
  ctx.fillStyle = '#f3ead8';
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillText('The beam sweeps the bay, and every lantern on the cliff answers it.', W / 2, 292);
  ctx.font = '18px Georgia, serif';
  ctx.fillStyle = '#b8a8d8';
  ctx.fillText('Maren is already telling the story to Miso. You did it, keeper.', W / 2, 330);
  const pulse = 0.7 + Math.sin(state.time * 2.4) * 0.3;
  ctx.globalAlpha = pulse;
  ctx.fillStyle = '#ffd98a';
  ctx.font = 'bold 20px Georgia, serif';
  ctx.fillText('— Click to play again —', W / 2, 420);
  ctx.globalAlpha = 1;
  ctx.textAlign = 'left';
}

function drawCursor(ctx, mouse, hover) {
  if (!mouse.inside) return;
  const { x, y } = mouse;
  ctx.save();
  ctx.strokeStyle = hover ? '#ffd98a' : 'rgba(232, 221, 200, 0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, hover ? 11 : 8, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = hover ? '#ffd98a' : 'rgba(232, 221, 200, 0.9)';
  ctx.beginPath();
  ctx.arc(x, y, 2.5, 0, Math.PI * 2);
  ctx.fill();
  if (hover) {
    ctx.font = 'bold 12px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#ffd98a';
    ctx.fillText(hover.verb, x + 16, y - 10);
  }
  ctx.restore();
}

export function render(ctx, state, hotspots, hover, mouse) {
  ctx.clearRect(0, 0, W, H);
  if (state.room === 'cottage') drawCottage(ctx, state);
  else drawCliff(ctx, state);

  if (state.screen !== 'title') {
    drawHotspots(ctx, state, hotspots, state.dialogue ? null : hover);
    const pip = state.pip;
    drawPip(ctx, pip.x, pip.y, pip.facing, pip.walking ? pip.bob : 0);
    drawToast(ctx, state);
    drawDialogue(ctx, state);
    drawInventory(ctx, state);
  }
  if (state.screen === 'title') drawTitle(ctx, state);
  if (state.screen === 'win') drawWin(ctx, state);
  if (state.screen !== 'title') drawCursor(ctx, mouse, state.dialogue ? null : hover);
}
