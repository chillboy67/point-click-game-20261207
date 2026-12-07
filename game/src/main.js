// main.js — boots the game: the loop, the walking, the clicks.
// Click a floor spot and Pip walks there; click a glowing thing and Pip
// walks over and uses it; click a pocket object to hold it for use.

import { FLOOR_Y, H, ITEMS, W, freshState, hasItem } from './state.js';
import { getHotspots } from './puzzles.js';
import { render } from './render.js';
import { itemAt } from './inventory.js';
import { playClick, playDoor, playMeow, playPickup, playSpark, playWin } from './audio.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const statusEl = document.getElementById('status');

const state = freshState();
let hotspots = getHotspots(state);
let hover = null;
const mouse = { x: 0, y: 0, inside: false };
let pending = null; // hotspot Pip is walking toward
let lastTick = performance.now();
let winPlayed = false;

// The canvas is 1280x720 inside; scale mouse coordinates into game space.
function toGame(e) {
  const r = canvas.getBoundingClientRect();
  return {
    x: ((e.clientX - r.left) / r.width) * W,
    y: ((e.clientY - r.top) / r.height) * H,
  };
}

function fitCanvas() {
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  canvas.style.width = `${Math.floor(W * scale)}px`;
  canvas.style.height = `${Math.floor(H * scale)}px`;
}
window.addEventListener('resize', fitCanvas);
fitCanvas();

function hotspotAt(x, y) {
  if (state.screen !== 'play') return null;
  for (const h of hotspots) {
    if (!h.visible()) continue;
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

function refreshHotspots() {
  hotspots = getHotspots(state);
}

function announce(text) {
  statusEl.textContent = text;
}

function arrive(h) {
  // Pip reached the hotspot: do its thing, with a sound to match.
  const before = state.inventory.length;
  const wasLit = state.flags.lampLit;
  const wasDoor = state.flags.doorUnlocked;
  const wasCat = state.flags.catPetted;
  h.onArrive(state);
  refreshHotspots();
  if (state.inventory.length > before) playPickup();
  else if (state.flags.lampLit && !wasLit) playSpark();
  else if (state.flags.doorUnlocked && !wasDoor) playDoor();
  else if (state.flags.catPetted && !wasCat) playMeow();
  else playClick();
  if (state.dialogue) announce(`${state.dialogue.lines[0][0]}: ${state.dialogue.lines[0][1]}`);
}

function walkTo(x, then) {
  const pip = state.pip;
  pip.targetX = Math.max(40, Math.min(W - 40, x));
  pip.facing = pip.targetX >= pip.x ? 1 : -1;
  pip.walking = true;
  pending = then || null;
}

function onClick(e) {
  const { x, y } = toGame(e);
  if (state.screen === 'title') {
    state.screen = 'play';
    playClick();
    return;
  }
  if (state.screen === 'win') {
    Object.assign(state, freshState());
    state.screen = 'play';
    winPlayed = false;
    refreshHotspots();
    playClick();
    return;
  }
  // A dialogue is open: any click advances it (or closes it).
  if (state.dialogue) {
    playClick();
    state.dialogue.i += 1;
    if (state.dialogue.i >= state.dialogue.lines.length) {
      const wasWinLine = state.flags.lampLit && !winPlayed;
      state.dialogue = null;
      if (wasWinLine) {
        state.screen = 'win';
        winPlayed = true;
        playWin();
      }
    }
    return;
  }
  // The inventory strip: arm an object, or put it away.
  if (y >= FLOOR_Y) {
    const id = itemAt(state, x, y);
    if (id) {
      state.selected = state.selected === id ? null : id;
      playClick();
      announce(state.selected ? `Holding ${ITEMS[id].name}.` : `${ITEMS[id].name} put away.`);
    }
    return;
  }
  // A hotspot: walk over, then use it.
  const h = hotspotAt(x, y);
  if (h) {
    walkTo(h.standX, h);
    return;
  }
  // Plain floor: just walk there.
  if (y < FLOOR_Y - 10) {
    state.selected = null;
    walkTo(x, null);
    playClick();
  }
}

canvas.addEventListener('click', onClick);
canvas.addEventListener('contextmenu', (e) => {
  e.preventDefault();
  state.selected = null;
});
canvas.addEventListener('mousemove', (e) => {
  const p = toGame(e);
  mouse.x = p.x;
  mouse.y = p.y;
  mouse.inside = true;
  hover = state.dialogue ? null : hotspotAt(p.x, p.y);
});
canvas.addEventListener('mouseleave', () => {
  mouse.inside = false;
  hover = null;
});
canvas.style.cursor = 'none';

// Keyboard: arrows walk, Escape puts the held object away.
window.addEventListener('keydown', (e) => {
  if (state.screen !== 'play' || state.dialogue) return;
  if (e.key === 'Escape') state.selected = null;
  if (e.key === 'ArrowLeft') walkTo(state.pip.x - 90, null);
  if (e.key === 'ArrowRight') walkTo(state.pip.x + 90, null);
});

function tick(now) {
  const dt = Math.min(0.05, (now - lastTick) / 1000);
  lastTick = now;
  state.time += dt;
  const pip = state.pip;
  if (pip.walking && pip.targetX !== null) {
    const dx = pip.targetX - pip.x;
    const step = 260 * dt;
    pip.bob += dt * 11;
    if (Math.abs(dx) <= step) {
      pip.x = pip.targetX;
      pip.targetX = null;
      pip.walking = false;
      if (pending) {
        const h = pending;
        pending = null;
        arrive(h);
      }
    } else {
      pip.x += Math.sign(dx) * step;
      pip.facing = Math.sign(dx);
    }
  }
  render(ctx, state, hotspots, hover, mouse);
  requestAnimationFrame(tick);
}

// Screenshot staging (?shot=1..4) is the game's own code setting its own
// state — the same code the player drives by clicking.
stageShot(state, refreshHotspots);
requestAnimationFrame(tick);

// A small hook for the maker's own play-tests (never used by the game).
window.__pipGame = { state, getHotspots, refreshHotspots };
