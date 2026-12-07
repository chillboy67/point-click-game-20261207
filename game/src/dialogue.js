// dialogue.js — every spoken line in the game. Maren remembers what Pip
// has done: her greeting, her hints and her thanks all change with the
// flags in state.js. The cat remembers too, in its own small way.

export function marenLines(state) {
  const f = state.flags;
  if (!f.metMaren) {
    return [
      ['Maren', 'Pip! There you are. The lamp went dark an hour ago — the Star Festival starts at midnight and the whole bay is waiting on us.'],
      ['Pip', 'Dark? But I polished the lens only yesterday!'],
      ['Maren', 'The lamp needs oil and a spark, and my old eyes can’t read the manual any more. My spectacles are somewhere on that bookshelf, if you can find them.'],
      ['Pip', '(Find Maren’s spectacles, then ask her about the lamp.)'],
    ];
  }
  if (!f.spectaclesGiven) {
    return [
      ['Maren', 'My spectacles, dear. Round brass ones, on the bookshelf. Without them the manual is just grey smudges.'],
    ];
  }
  if (!f.doorUnlocked) {
    return [
      ['Maren', 'Ah — there’s my world again! The manual says: oil first, then the flint. The lighthouse door is locked, and the brass key is in the drawer by the window.'],
      ['Pip', 'Oil, then flint. Got it. I’ll be back with the light on.'],
      ['Maren', 'Mind the wind on the cliff, Pip. And say hello to Miso for me — that cat has been out there all evening.'],
    ];
  }
  if (!f.lampLit) {
    return [
      ['Maren', 'The oil can is on the workbench outside, and the flint is in the toolbox. Oil into the lamp first — then strike the flint.'],
    ];
  }
  return [
    ['Maren', 'Look at that beam, Pip! Forty years I’ve kept this light, and tonight it shines because of you.'],
    ['Pip', 'We did it, Maren. The whole bay can see it.'],
    ['Maren', 'The Star Festival is saved — and so is my apprentice’s reputation. Now go watch the lanterns. You’ve earned it.'],
  ];
}

export function catLines(state) {
  const f = state.flags;
  if (f.catFed) {
    return [['Miso', 'Mrrp! (Miso curls around your ankles, purring like a tiny engine. Best cat.)']];
  }
  if (f.catPetted) {
    return [['Miso', 'Mrrp? (Miso looks up hopefully. She is definitely hinting at the fish treat in the cottage drawer.)']];
  }
  return [['Miso', 'Mrrp. (The lighthouse cat watches you with enormous green eyes. She looks hungry.)']];
}

export function manualLines() {
  return [
    ['Lamp Manual', '“THE CLOCKWORK LAMP — KEEPER’S NOTES: 1. Fill the lamp with oil. 2. Strike the flint above the wick. 3. Never strike the flint before the oil, or you’ll singe your eyebrows off.”'],
  ];
}
