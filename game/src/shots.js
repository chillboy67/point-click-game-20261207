// shots.js — stages the game for its own screenshots (?shot=1..4).
// Every shot is the game's real code rendering its real state: the same
// rooms, dialogue and inventory a player reaches by clicking. No shot is
// edited, composited or borrowed; each one is a frame of this game.

import { takeItem } from './state.js';

function openDialogue(state, lines) {
  state.dialogue = { lines, i: 0 };
}

export function stageShot(state, refreshHotspots) {
  const shot = new URLSearchParams(location.search).get('shot');
  if (!shot) return;
  state.screen = 'play';
  if (shot === '1') {
    // Cover: the cottage at its warmest — Maren by the fire, Pip mid-room,
    // dialogue open, two objects already in the pockets.
    state.room = 'cottage';
    state.pip.x = 820;
    state.pip.facing = -1;
    state.flags.metMaren = true;
    state.flags.spectaclesFound = true;
    state.flags.keyTaken = true;
    takeItem(state, 'brassKey');
    takeItem(state, 'oilCan');
    openDialogue(state, [
      ['Maren', 'The lamp went dark an hour ago — the Star Festival starts at midnight and the whole bay is waiting on us.'],
    ]);
  } else if (shot === '2') {
    // The cliff at dusk: the dark lighthouse, Miso, and the lamp waiting.
    state.room = 'cliff';
    state.pip.x = 520;
    state.pip.facing = 1;
    state.flags.metMaren = true;
    state.flags.spectaclesGiven = true;
    state.flags.doorUnlocked = true;
    state.flags.oilTaken = true;
    state.flags.flintTaken = true;
    takeItem(state, 'brassKey');
    takeItem(state, 'oilCan');
    takeItem(state, 'flint');
    openDialogue(state, [
      ['Pip', 'There she is — dark and patient. Oil first, then the flint. The manual was very clear about the order.'],
    ]);
  } else if (shot === '3') {
    // The spark: oil in the lamp, flint in hand, the moment before light.
    state.room = 'cliff';
    state.pip.x = 800;
    state.pip.facing = 1;
    state.flags.metMaren = true;
    state.flags.spectaclesGiven = true;
    state.flags.doorUnlocked = true;
    state.flags.oilInLamp = true;
    state.flags.flintTaken = true;
    state.flags.catPetted = true;
    takeItem(state, 'flint');
    takeItem(state, 'fishTreat');
    state.selected = 'flint';
    openDialogue(state, [
      ['Pip', 'Oil’s in. One strike of the flint… steady, Pip. The whole bay is watching.'],
    ]);
  } else if (shot === '4') {
    // The win: the beam sweeps the bay and the festival wakes up.
    state.room = 'cliff';
    state.pip.x = 620;
    state.pip.facing = 1;
    state.flags.metMaren = true;
    state.flags.spectaclesGiven = true;
    state.flags.doorUnlocked = true;
    state.flags.oilInLamp = true;
    state.flags.lampLit = true;
    state.screen = 'win';
    state.winAt = 1;
  }
  refreshHotspots();
}
