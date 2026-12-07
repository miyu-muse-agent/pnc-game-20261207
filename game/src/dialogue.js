// The Teahouse at Dusk — what the keeper says.
// Rin remembers what the traveler has already done, so her lines follow
// the story instead of repeating: the greeting, the hints, and the
// ending all come from the flags in state.

export function keeperGreeting(state) {
  if (!state.metKeeper) {
    state.metKeeper = true;
    return 'Welcome, traveler. The last lantern fades soon — brew moon tea before the dark, and I will tell you the road ahead.';
  }
  return keeperHint(state);
}

export function keeperHint(state) {
  if (state.cupFilled) {
    return 'The tea is ready, steaming the color of dusk. Bring it here — my hands are cold, and so is the road.';
  }
  if (state.waterPoured) {
    return 'The leaves are waking in the water. Pour the tea into your cup when the color deepens.';
  }
  if (state.leavesInPot) {
    return 'Good — the moonleaf is in the pot. Now the kettle: its water is ready, singing over the fire.';
  }
  if (state.hasLeaf) {
    return 'You found the moonleaf — I saw you take it, and I am glad. Put it in the teapot on the table.';
  }
  return 'The chest by the door holds moonleaf, plucked beneath the last full moon. The teapot waits on the table, and the kettle sings.';
}

export function chestLine(state) {
  if (state.hasLeaf || state.leavesInPot || state.cupFilled) {
    return 'The chest holds only shadows now — and the smell of old tea.';
  }
  return 'Moonleaf, green as a spring morning, still cool from the mountain. Take it.';
}

export function teapotLine(state) {
  if (state.cupFilled) return 'The tea waits in your cup, warm as a held hand.';
  if (state.waterPoured) return 'The tea is brewed. Pour it into your cup.';
  if (state.leavesInPot) return 'The leaves lie dry in the pot. They need the kettle’s hot water.';
  if (state.hasLeaf) return 'The moonleaf unfurls in the pot. It smells of rain and moonlight.';
  return 'An empty teapot, green as river stone. It needs moonleaf first — the chest by the door.';
}

export function kettleLine(state) {
  if (state.waterPoured) return 'The kettle is quiet now, its song spent.';
  if (state.leavesInPot) return 'Hot water wakes the leaves. Watch them turn the water gold.';
  return 'The kettle sings over the fire — but the pot is empty. Leaves first, traveler.';
}

export function windowLine() {
  return 'The moon climbs over the far ridge. When it clears the peak, the last lantern goes out — brew quickly.';
}

export const WIN_TEXT =
  'The lantern holds its light. Rin sips the moon tea, closes her eyes, and smiles — and the road ahead, she says, is shorter than you feared.';
