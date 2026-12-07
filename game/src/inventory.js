// inventory.js — the strip along the bottom of the screen: six slots,
// the objects Pip carries, and the one armed for use. Click an object
// to arm it; click it again (or right-click) to put it away.

import { FLOOR_Y, H, ITEMS, W } from './state.js';
import { drawItemIcon } from './sprites.js';

export const SLOT = 56; // slot size in px
export const STRIP_Y = FLOOR_Y; // strip starts where the scene ends

export function slotRect(i) {
  const x = 24 + i * (SLOT + 10);
  return { x, y: STRIP_Y + 16, w: SLOT, h: SLOT };
}

export function itemAt(state, x, y) {
  for (let i = 0; i < state.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return state.inventory[i];
  }
  return null;
}

export function drawInventory(ctx, state) {
  // strip background
  ctx.fillStyle = '#171226';
  ctx.fillRect(0, STRIP_Y, W, H - STRIP_Y);
  ctx.fillStyle = '#2c2140';
  ctx.fillRect(0, STRIP_Y, W, 2);
  // label, in the strip's top row above the slots
  ctx.fillStyle = '#8a7aa8';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.fillText('POCKETS', 24, STRIP_Y + 13);
  // slots
  for (let i = 0; i < 6; i++) {
    const r = slotRect(i);
    ctx.fillStyle = i < state.inventory.length ? '#241c38' : '#1a1428';
    ctx.strokeStyle = '#3d2f5e';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.roundRect(r.x, r.y, r.w, r.h, 8);
    ctx.fill();
    ctx.stroke();
  }
  // the objects themselves
  state.inventory.forEach((id, i) => {
    const r = slotRect(i);
    const cx = r.x + r.w / 2;
    const cy = r.y + r.h / 2;
    if (state.selected === id) {
      ctx.strokeStyle = '#ffd98a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.roundRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6, 10);
      ctx.stroke();
      // a soft glow under the armed object
      const g = ctx.createRadialGradient(cx, cy, 4, cx, cy, 40);
      g.addColorStop(0, 'rgba(255, 217, 138, 0.25)');
      g.addColorStop(1, 'rgba(255, 217, 138, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(cx - 40, cy - 40, 80, 80);
    }
    drawItemIcon(ctx, id, cx, cy, 1.1);
  });
  // the armed object's name, so the player always knows what they hold
  if (state.selected) {
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'italic 14px Georgia, serif';
    ctx.textAlign = 'left';
    ctx.fillText(`Holding: ${ITEMS[state.selected].name} — ${ITEMS[state.selected].hint}`, 480, STRIP_Y + 44);
  } else if (state.inventory.length > 0) {
    ctx.fillStyle = '#8a7aa8';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('Click an object to hold it, then click something in the scene to use it.', 480, STRIP_Y + 44);
  } else {
    ctx.fillStyle = '#8a7aa8';
    ctx.font = 'italic 13px Georgia, serif';
    ctx.fillText('Your pockets are empty. Click the glowing things in the scene.', 480, STRIP_Y + 44);
  }
  // room name + goal reminder, top right of the strip
  ctx.fillStyle = '#8a7aa8';
  ctx.font = 'bold 11px Georgia, serif';
  ctx.textAlign = 'right';
  const roomName = state.room === 'cottage' ? 'The Keeper’s Cottage' : 'The Lighthouse Cliff';
  ctx.fillText(roomName, W - 24, STRIP_Y + 13);
  ctx.fillStyle = state.flags.lampLit ? '#ffd98a' : '#b8574a';
  ctx.fillText(state.flags.lampLit ? '★ The light is lit!' : 'Goal: light the lighthouse lamp', W - 24, STRIP_Y + 30);
  ctx.textAlign = 'left';
}
