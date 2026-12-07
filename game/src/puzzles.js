// puzzles.js — every hotspot in both rooms and what it does. Puzzles are
// solved from the story, not by combining everything with everything:
// spectacles for Maren, key for the door, oil then flint for the lamp.
// Each hotspot knows where Pip must stand before it acts.

import { hasItem, removeItem, say, takeItem } from './state.js';
import { catLines, manualLines, marenLines } from './dialogue.js';

function openDialogue(state, lines) {
  state.dialogue = { lines, i: 0 };
}

function rect(x, y, w, h) {
  return { x, y, w, h };
}

export function getHotspots(state) {
  const f = state.flags;
  if (state.room === 'cottage') {
    return [
      {
        id: 'maren', label: 'Old Maren', verb: 'Talk', ...rect(610, 420, 100, 115), standX: 720,
        visible: () => true,
        onArrive(s) {
          if (s.selected === 'spectacles') {
            removeItem(s, 'spectacles');
            s.flags.spectaclesGiven = true;
            s.flags.metMaren = true;
            openDialogue(s, [
              ['Maren', 'My spectacles! Oh, Pip, the world just came back into focus. Let me read that manual…'],
              ['Maren', '“Oil first, then the flint.” And the lighthouse door — the brass key is in the drawer by the table. Go on, the night is waiting!'],
            ]);
            return;
          }
          s.flags.metMaren = true;
          openDialogue(s, marenLines(s));
        },
      },
      {
        id: 'bookshelf', label: 'Bookshelf', verb: 'Search', ...rect(950, 180, 150, 340), standX: 900,
        visible: () => true,
        onArrive(s) {
          if (!s.flags.spectaclesFound) {
            s.flags.spectaclesFound = true;
            takeItem(s, 'spectacles');
            openDialogue(s, [['Pip', 'There they are — wedged between a tide atlas and a book called “One Hundred Uses for Rope”. Maren’s spectacles!']]);
          } else {
            say(s, 'Sea charts, tide tables, and a novel about a very brave herring.');
          }
        },
      },
      {
        id: 'drawer', label: 'Drawer', verb: 'Open', ...rect(80, 420, 110, 100), standX: 220,
        visible: () => true,
        onArrive(s) {
          if (!s.flags.keyTaken) {
            s.flags.keyTaken = true;
            takeItem(s, 'brassKey');
            openDialogue(s, [['Pip', 'The brass key! Heavy, warm, and smelling faintly of lamp oil. This opens the lighthouse door.']]);
          } else {
            say(s, 'Empty now, except for a single button and a smell of cedar.');
          }
        },
      },
      {
        id: 'table', label: 'Table', verb: 'Look', ...rect(330, 440, 150, 100), standX: 480,
        visible: () => true,
        onArrive(s) {
          if (!hasItem(s, 'fishTreat') && !s.flags.catFed) {
            takeItem(s, 'fishTreat');
            say(s, 'You pocket the dried minnow. Miso will be pleased.');
          } else {
            say(s, 'A candle, a chipped mug, and Maren’s knitting basket.');
          }
        },
      },
      {
        id: 'manual', label: 'Lamp Manual', verb: 'Read', ...rect(515, 260, 45, 30), standX: 620,
        visible: () => true,
        onArrive(s) {
          s.flags.manualRead = true;
          openDialogue(s, manualLines());
        },
      },
      {
        id: 'door', label: 'Lighthouse Door', verb: 'Open', ...rect(1120, 250, 130, 270), standX: 1080,
        visible: () => true,
        onArrive(s) {
          if (!s.flags.doorUnlocked) {
            if (s.selected === 'brassKey') {
              removeItem(s, 'brassKey');
              s.flags.doorUnlocked = true;
              say(s, 'The brass key turns with a satisfying clunk. The way to the cliff is open!');
            } else if (hasItem(s, 'brassKey')) {
              say(s, 'Locked. Select the brass key in your inventory, then click the door.');
            } else {
              say(s, 'Locked fast. The key must be somewhere in this room.');
            }
          } else {
            s.room = 'cliff';
            s.pip.x = 180;
            s.pip.targetX = null;
            say(s, 'Cold sea air, and the dark lighthouse above the bay.');
          }
        },
      },
      {
        id: 'fireplace', label: 'Fireplace', verb: 'Look', ...rect(520, 380, 140, 140), standX: 660,
        visible: () => true,
        onArrive(s) {
          say(s, 'The fire pops and sighs. It has kept this cottage warm for forty winters.');
        },
      },
      {
        id: 'window', label: 'Round Window', verb: 'Look', ...rect(100, 160, 160, 160), standX: 300,
        visible: () => true,
        onArrive(s) {
          say(s, 'The bay glitters below. Somewhere out there, the Star Festival lanterns are already lit.');
        },
      },
    ];
  }

  // --- the cliff ---
  return [
    {
      id: 'lamp', label: 'The Lamp', verb: 'Use', ...rect(846, 150, 68, 80), standX: 800,
      visible: () => true,
      onArrive(s) {
        if (s.flags.lampLit) {
          say(s, 'The beam sweeps the bay, steady and gold. Beautiful.');
          return;
        }
        if (!s.flags.oilInLamp) {
          if (s.selected === 'oilCan') {
            removeItem(s, 'oilCan');
            s.flags.oilTaken = true;
            s.flags.oilInLamp = true;
            say(s, 'Glug, glug… the lamp drinks the oil. Now it needs a spark.');
          } else if (hasItem(s, 'oilCan')) {
            say(s, 'The lamp is dry as a bone. Select the oil can, then click the lamp.');
          } else {
            say(s, 'The lamp housing is empty — no oil, no light. The oil can is on the workbench.');
          }
          return;
        }
        if (s.selected === 'flint') {
          removeItem(s, 'flint');
          s.flags.lampLit = true;
          s.winAt = s.time;
          openDialogue(s, [
            ['Pip', 'Oil… flint… SPARK!'],
            ['Pip', 'It caught! The beam is sweeping the bay — the Star Festival is saved!'],
          ]);
          return;
        }
        if (hasItem(s, 'flint')) say(s, 'The lamp is full of oil. Select the flint, then strike it here.');
        else say(s, 'The lamp is full of oil. It needs a spark — the flint is in the toolbox.');
      },
    },
    {
      id: 'oilcan', label: 'Oil Can', verb: 'Take', ...rect(145, 440, 40, 36), standX: 210,
      visible: () => !f.oilTaken,
      onArrive(s) {
        s.flags.oilTaken = true;
        takeItem(s, 'oilCan');
        say(s, 'You take the oil can. It sloshes, full and ready.');
      },
    },
    {
      id: 'toolbox', label: 'Toolbox', verb: 'Open', ...rect(225, 435, 66, 40), standX: 280,
      visible: () => true,
      onArrive(s) {
        if (!s.flags.flintTaken) {
          s.flags.flintTaken = true;
          takeItem(s, 'flint');
          say(s, 'Inside: a grey flint striker, still warm from the sun. Sparks live inside it.');
        } else {
          say(s, 'Just wrenches and a coil of wire now.');
        }
      },
    },
    {
      id: 'cat', label: 'Miso the Cat', verb: 'Pet', ...rect(300, 500, 90, 70), standX: 420,
      visible: () => true,
      onArrive(s) {
        if (s.selected === 'fishTreat') {
          removeItem(s, 'fishTreat');
          s.flags.catFed = true;
          s.flags.catPetted = true;
          openDialogue(s, [['Miso', 'Mrrp!! (Miso devours the minnow, then headbutts your hand in thanks. A friend for life.)']]);
          return;
        }
        s.flags.catPetted = true;
        openDialogue(s, catLines(s));
      },
    },
    {
      id: 'lighthouse', label: 'Lighthouse', verb: 'Look', ...rect(825, 240, 110, 320), standX: 760,
      visible: () => true,
      onArrive(s) {
        if (s.flags.lampLit) say(s, 'Forty years of storms, and she still stands. Tonight she shines again.');
        else say(s, 'The tower looms, dark and patient. Her lamp is the only thing missing.');
      },
    },
    {
      id: 'back', label: 'Back Inside', verb: 'Go', ...rect(20, 470, 110, 90), standX: 140,
      visible: () => true,
      onArrive(s) {
        s.room = 'cottage';
        s.pip.x = 1080;
        s.pip.targetX = null;
        say(s, 'Warmth, firelight, and the smell of Maren’s tea.');
      },
    },
  ];
}
