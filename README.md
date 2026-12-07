# Pip & the Clockwork Lighthouse

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/chillboy67/point-click-game-20261207/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/chillboy67/point-click-game-20261207/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A complete, original point-and-click adventure that plays offline in a desktop browser. You are **Pip**, apprentice to Old Maren, keeper of the lighthouse — and the lamp has gone dark on the night of the Star Festival.

## The story

The whole bay is waiting on the light. Maren can't read the lamp manual any more (her spectacles are lost somewhere on the bookshelf), the lighthouse door is locked (the brass key is in the drawer), and the lamp itself needs oil *first* — then a spark from the flint. Miso the lighthouse cat has opinions about all of this, and a dried minnow to trade for them.

Two painted rooms, one long night:

- **The Keeper's Cottage** — firelight, a round window on the bay, Maren knitting in her rocking chair. She remembers everything you do: find her spectacles and her advice changes; light the lamp and her goodbye changes too.
- **The Lighthouse Cliff** — dusk over the sea, festival lanterns strung across the path, the striped tower waiting. Fill the lamp with oil, strike the flint, and the beam sweeps the bay while fireflies wake up.

## How to play

- **Click to walk.** Click a glowing thing and Pip walks over and uses it.
- **Click an object in your pockets** (the strip along the bottom) to hold it, then click something in the scene to use it there.
- **Talk to Maren** — she tells you what the lamp needs, and remembers what you've already done.
- **Right-click** (or Escape) puts a held object away. Arrow keys walk.
- Light the lamp to win. Pet the cat. (Feeding her is better.)

## Walkthrough (spoilers)

1. Search the **bookshelf** for Maren's spectacles; hold them and click **Maren**.
2. Open the **drawer** by the window for the brass key; hold it and click the **lighthouse door**.
3. On the cliff, take the **oil can** from the workbench and the **flint** from the toolbox.
4. Hold the oil can and click **the lamp**, then hold the flint and click the lamp again.
5. Optional: hold the fish treat from the cottage table and click **Miso** — a fed cat is a happy cat.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

No build step, no network requests: `game/` is plain static files — one canvas, a handful of ES modules, and every sound synthesized live with WebAudio. Screenshots live in `screenshots/` (taken from the running game; `?shot=1..4` stages each one).

## Files

- `game/index.html` — the page and its canvas
- `game/src/main.js` — boot, game loop, clicks and walking
- `game/src/state.js` — rooms, flags, inventory
- `game/src/scenes.js` — the two painted rooms
- `game/src/sprites.js` — Pip, Maren, Miso and the inventory icons
- `game/src/puzzles.js` — every hotspot and what it does
- `game/src/dialogue.js` — every spoken line, Maren's memory included
- `game/src/render.js` — one frame: scene, hotspots, dialogue, cursor
- `game/src/inventory.js` — the pockets strip
- `game/src/audio.js` — synthesized sound effects
- `game/src/shots.js` — screenshot staging (`?shot=1..4`)
- `main.ts` — the make.fun hand-in program (copies `game/` + `screenshots/`, writes `dossier.json`)
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged

---

<sub>Entered on [make.fun](https://make.fun/?ref=fh4v5mx9&utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
