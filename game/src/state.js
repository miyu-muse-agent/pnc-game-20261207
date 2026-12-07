// The Teahouse at Dusk — game state.
// One small object holds everything the scene, the keeper and the
// inventory need to know: which phase we are in, what the traveler
// carries, and what has already happened (the keeper remembers).

export const PHASES = { TITLE: 'title', PLAY: 'play', WON: 'won' };

export function createState() {
  return {
    phase: PHASES.TITLE,
    // The traveler arrives carrying an empty cup and a small lantern charm.
    inventory: [
      { id: 'cup', name: 'Empty Cup' },
      { id: 'charm', name: 'Lantern Charm' },
    ],
    selected: null, // id of the inventory item the player tapped, or null
    metKeeper: false,
    hasLeaf: false,
    leavesInPot: false,
    waterPoured: false,
    cupFilled: false,
    served: false,
    // What the keeper last said, shown in the dialogue box.
    dialogue: {
      speaker: 'Keeper Rin',
      text: 'The last lantern fades soon, traveler. Brew moon tea before the dark.',
    },
    hoverId: null,
    showLabels: false, // true in screenshot mode, so every hotspot wears its name
    time: 0, // seconds since the scene opened; frozen in screenshot mode
    frozenTime: false,
  };
}

export function resetState(state) {
  const fresh = createState();
  fresh.phase = PHASES.PLAY;
  fresh.dialogue = {
    speaker: 'Keeper Rin',
    text: 'The kettle sings, the chest holds moonleaf, the pot waits. Begin.',
  };
  Object.assign(state, fresh);
}

export function hasItem(state, id) {
  return state.inventory.some((item) => item.id === id);
}

export function addItem(state, item) {
  if (!hasItem(state, item.id)) state.inventory.push(item);
}

export function removeItem(state, id) {
  state.inventory = state.inventory.filter((item) => item.id !== id);
  if (state.selected === id) state.selected = null;
}

export function say(state, speaker, text) {
  state.dialogue = { speaker, text };
}
