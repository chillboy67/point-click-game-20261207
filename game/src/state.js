// state.js — the single source of truth for a playthrough of
// "Pip & the Clockwork Lighthouse": rooms, flags, inventory and dialogue.

export const W = 1280;
export const H = 720;
export const FLOOR_Y = 640; // top of the inventory strip; the scene lives above it.

// The whole adventure fits in one night. Flags are what Maren remembers.
export function freshState() {
  return {
    screen: 'title', // 'title' | 'play' | 'win'
    room: 'cottage', // 'cottage' | 'cliff'
    pip: { x: 640, y: 560, targetX: null, facing: 1, walking: false, bob: 0 },
    flags: {
      metMaren: false,      // Pip has spoken to Maren once
      spectaclesFound: false,
      spectaclesGiven: false, // Maren can read the lamp manual again
      keyTaken: false,
      doorUnlocked: false,
      oilTaken: false,
      oilInLamp: false,
      flintTaken: false,
      lampLit: false,
      catPetted: false,
      catFed: false,
      manualRead: false,
    },
    inventory: [], // item ids, in the order they were picked up
    selected: null, // id of the inventory item armed for use, or null
    dialogue: null, // { speaker, lines, i } — null when no dialogue is open
    toast: null, // short one-line narration shown above the inventory
    toastUntil: 0,
    time: 0, // seconds since the game started (drives fireflies, flames, sparkles)
    winAt: 0,
    muted: false,
  };
}

// Every object Pip can carry, with the name and hint the inventory shows.
export const ITEMS = {
  spectacles: { name: 'Spectacles', hint: 'Round brass spectacles. Maren keeps losing them.' },
  brassKey: { name: 'Brass Key', hint: 'Heavy and warm. It fits the lighthouse door.' },
  oilCan: { name: 'Oil Can', hint: 'Lamp oil, sloshing gently. The lamp drinks this.' },
  flint: { name: 'Flint', hint: 'A grey flint striker. Sparks live inside it.' },
  fishTreat: { name: 'Fish Treat', hint: 'A dried minnow, wrapped in paper. Miso loves these.' },
};

export function hasItem(state, id) {
  return state.inventory.includes(id);
}

export function takeItem(state, id) {
  if (!hasItem(state, id)) state.inventory.push(id);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((x) => x !== id);
  if (state.selected === id) state.selected = null;
}

// One-line narration for the toast strip ("The drawer is stuck." and friends).
export function say(state, text, seconds = 2.6) {
  state.toast = text;
  state.toastUntil = state.time + seconds;
}
