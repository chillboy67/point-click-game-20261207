// audio.js — every sound in the game is synthesized live with WebAudio:
// soft clicks, a pickup chime, a door clunk and a little win fanfare.
// No audio files, so the game loads nothing over the network.

let ctx = null;

function ac() {
  if (!ctx) {
    try {
      ctx = new (window.AudioContext || window.webkitAudioContext)();
    } catch {
      return null;
    }
  }
  if (ctx && ctx.state === 'suspended') void ctx.resume();
  return ctx;
}

function tone(freq, start, dur, type = 'sine', vol = 0.12) {
  const c = ac();
  if (!c) return;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.value = freq;
  g.gain.setValueAtTime(0, start);
  g.gain.linearRampToValueAtTime(vol, start + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, start + dur);
  o.connect(g).connect(c.destination);
  o.start(start);
  o.stop(start + dur + 0.05);
}

export function playClick() {
  const c = ac();
  if (!c) return;
  tone(620, c.currentTime, 0.06, 'triangle', 0.06);
}

export function playPickup() {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime;
  tone(880, t0, 0.12, 'sine', 0.1);
  tone(1318, t0 + 0.09, 0.18, 'sine', 0.1);
}

export function playDoor() {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime;
  tone(140, t0, 0.22, 'sawtooth', 0.07);
  tone(90, t0 + 0.1, 0.25, 'sawtooth', 0.08);
}

export function playSpark() {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime;
  tone(2400, t0, 0.05, 'square', 0.04);
  tone(1800, t0 + 0.05, 0.05, 'square', 0.04);
  tone(3200, t0 + 0.1, 0.09, 'square', 0.05);
}

export function playWin() {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime;
  const notes = [523, 659, 784, 1046, 784, 1046, 1318];
  notes.forEach((n, i) => tone(n, t0 + i * 0.13, 0.3, 'triangle', 0.11));
}

export function playMeow() {
  const c = ac();
  if (!c) return;
  const t0 = c.currentTime;
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(520, t0);
  o.frequency.linearRampToValueAtTime(780, t0 + 0.14);
  o.frequency.linearRampToValueAtTime(440, t0 + 0.32);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.linearRampToValueAtTime(0.09, t0 + 0.05);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.36);
  o.connect(g).connect(c.destination);
  o.start(t0);
  o.stop(t0 + 0.4);
}
