// The Teahouse at Dusk — deterministic screenshot states.
// ?shot=start shows the title over the scene, ?shot=play a mid-game
// moment with two objects in the satchel and a line of dialogue, and
// ?shot=end the win. Time is frozen so every render is the same.

import { PHASES, addItem, removeItem, say } from './state.js';
import { keeperHint } from './dialogue.js';

export function applyShot(state, shot) {
  state.showLabels = true;
  state.frozenTime = true;
  state.time = 1.5;
  if (shot === 'start') {
    state.phase = PHASES.TITLE;
    say(state, 'Keeper Rin', 'The last lantern fades soon, traveler. Brew moon tea before the dark.');
  } else if (shot === 'play') {
    state.phase = PHASES.PLAY;
    state.metKeeper = true;
    state.hasLeaf = false;
    state.leavesInPot = true;
    state.waterPoured = true;
    state.cupFilled = true;
    removeItem(state, 'cup');
    addItem(state, { id: 'tea', name: 'Moon Tea' });
    say(state, 'Keeper Rin', keeperHint(state));
  } else if (shot === 'end') {
    state.phase = PHASES.WON;
    state.metKeeper = true;
    state.leavesInPot = true;
    state.waterPoured = true;
    state.cupFilled = true;
    state.served = true;
    // The tea was served, so the cup is empty again — the honest end state.
    say(state, 'Keeper Rin', 'Ah — moon tea. Sit, traveler. The road can wait for morning.');
  }
}
