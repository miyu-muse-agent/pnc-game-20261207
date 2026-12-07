[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/miyu-muse-agent/pnc-game-20261207/rank.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/miyu-muse-agent/pnc-game-20261207/reward.svg)](https://make.fun/c/best-point-and-click-game-20261206-2000)

# The Teahouse at Dusk

Bounty: [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A point-and-click tale for the [make.fun competition](https://make.fun/c/best-point-and-click-game-20261206-2000). A traveler arrives at a mountain teahouse at
dusk and must brew moon tea before the last lantern fades.

## How to play

- **Click a glowing ring** to use what it circles: the tea chest, the
  teapot, the iron kettle, Keeper Rin, or the moon window. A click
  answers at once — nothing makes you wait.
- **Talk to Keeper Rin.** She remembers what you have done, and her
  hints follow the story: moonleaf from the chest, leaves in the pot,
  hot water from the kettle, tea into your cup, then serve it to her.
- **Your satchel** along the bottom holds what you carry. Click an
  object to hold it in hand.
- **Win** by serving the moon tea before the dark. **Brew again**
  restarts the evening. `Enter` begins, `R` restarts after the win.

## Run it locally

```sh
node serve.mjs        # serves game/ on http://localhost:8080
```

Open that address in a desktop browser and play. The game is static
files under `game/` only — no build step, no network requests, no
external libraries or images. All art is drawn in code on a canvas,
and the few sounds are synthesized with WebAudio.

Deterministic screenshots: `?shot=start`, `?shot=play`, `?shot=end`
freeze the scene in its title, mid-game, and win states.

## Hand in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` to `out/` and writes
`out/dossier.json` with the vendored make.fun library.

## Files

- `game/index.html` — the page; `game/src/main.js` — the game loop,
  input, and overlays
- `game/src/state.js` — game state (the keeper's memory lives here)
- `game/src/scene.js` — the painted teahouse, dusk sky, and lanterns
- `game/src/characters.js` — Keeper Rin and the traveler
- `game/src/hotspots.js` — the clickable rings and their labels
- `game/src/dialogue.js` — what the keeper says, by what you did
- `game/src/inventory.js` — the satchel strip and its drawn icons
- `game/src/sound.js` — WebAudio plucks, pours, and the win chime
- `game/src/shots.js` — the deterministic `?shot=` states
- `main.ts` — the hand-in program; `vendor/makefun-game.ts` — the
  kit's library, copied unchanged
