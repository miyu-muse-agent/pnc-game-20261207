// The Teahouse at Dusk — the game itself.
// A canvas point-and-click adventure: the traveler must brew moon tea
// before the last lantern fades. Click a glowing ring to use it at once;
// the keeper remembers what you have done and answers from the story.

import { PHASES, createState, resetState, addItem, removeItem, hasItem, say } from './state.js';
import { drawScene } from './scene.js';
import { drawKeeper, drawTraveler } from './characters.js';
import { HOTSPOTS, hotspotAt, drawHotspots } from './hotspots.js';
import { drawInventory, inventoryAt } from './inventory.js';
import { keeperGreeting, keeperHint, chestLine, teapotLine, kettleLine, windowLine, WIN_TEXT } from './dialogue.js';
import { playClick, playPickUp, playPour, playWin } from './sound.js';
import { applyShot } from './shots.js';

const W = 1280;
const H = 800;

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const state = createState();
// A read-only window into the game, for play-testing in the browser.
window.__teahouse = state;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot) applyShot(state, shot);

// ---- actions: what happens when a hotspot is clicked ----

function useChest() {
  if (state.hasLeaf || state.leavesInPot || state.cupFilled) {
    say(state, 'Traveler', chestLine(state));
    playClick();
    return;
  }
  // Say it before taking the leaf: the line changes once it is taken.
  say(state, 'Keeper Rin', chestLine(state));
  state.hasLeaf = true;
  addItem(state, { id: 'leaf', name: 'Moonleaf' });
  playPickUp();
}

function useTeapot() {
  if (state.cupFilled) {
    say(state, 'Traveler', teapotLine(state));
    playClick();
    return;
  }
  if (state.waterPoured) {
    state.cupFilled = true;
    removeItem(state, 'cup');
    addItem(state, { id: 'tea', name: 'Moon Tea' });
    say(state, 'Traveler', 'Moon tea, steaming, the color of dusk. It is ready.');
    playPour();
    return;
  }
  if (state.leavesInPot) {
    say(state, 'Keeper Rin', teapotLine(state));
    playClick();
    return;
  }
  if (state.hasLeaf) {
    // Say it before the leaves go in: the line changes once they are in.
    say(state, 'Traveler', teapotLine(state));
    state.leavesInPot = true;
    state.hasLeaf = false;
    removeItem(state, 'leaf');
    playPickUp();
    return;
  }
  say(state, 'Keeper Rin', teapotLine(state));
  playClick();
}

function useKettle() {
  if (state.waterPoured) {
    say(state, 'Traveler', kettleLine(state));
    playClick();
    return;
  }
  if (state.leavesInPot) {
    // Say it before the pour: the line changes once the water is in.
    say(state, 'Traveler', kettleLine(state));
    state.waterPoured = true;
    playPour();
    return;
  }
  say(state, 'Keeper Rin', kettleLine(state));
  playClick();
}

function useKeeper() {
  if (state.cupFilled) {
    state.phase = PHASES.WON;
    state.served = true;
    removeItem(state, 'tea');
    addItem(state, { id: 'cup', name: 'Empty Cup' });
    say(state, 'Keeper Rin', 'Ah — moon tea. Sit, traveler. The road can wait for morning.');
    playWin();
    return;
  }
  say(state, 'Keeper Rin', keeperGreeting(state));
  playClick();
}

function useWindow() {
  say(state, 'Traveler', windowLine());
  playClick();
}

const ACTIONS = {
  chest: useChest,
  teapot: useTeapot,
  kettle: useKettle,
  keeper: useKeeper,
  window: useWindow,
};

// ---- input ----

function toGameCoords(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
}

const TITLE_BUTTON = { x: 490, y: 330, w: 300, h: 56 };
const WIN_BUTTON = { x: 490, y: 440, w: 300, h: 56 };

function inRect(p, r) {
  return p.x >= r.x && p.x <= r.x + r.w && p.y >= r.y && p.y <= r.y + r.h;
}

canvas.addEventListener('mousemove', (event) => {
  const p = toGameCoords(event);
  const spot = hotspotAt(p.x, p.y);
  state.hoverId = spot ? spot.id : null;
  const overButton =
    (state.phase === PHASES.TITLE && inRect(p, TITLE_BUTTON)) ||
    (state.phase === PHASES.WON && inRect(p, WIN_BUTTON));
  canvas.style.cursor = spot || overButton || inventoryAt(state, p.x, p.y) ? 'pointer' : 'default';
});

canvas.addEventListener('click', (event) => {
  const p = toGameCoords(event);
  if (state.phase === PHASES.TITLE) {
    if (inRect(p, TITLE_BUTTON)) {
      state.phase = PHASES.PLAY;
      say(state, 'Keeper Rin', keeperGreeting(state));
      playClick();
    }
    return;
  }
  if (state.phase === PHASES.WON) {
    if (inRect(p, WIN_BUTTON)) {
      resetState(state);
      playClick();
    }
    return;
  }
  const item = inventoryAt(state, p.x, p.y);
  if (item) {
    state.selected = state.selected === item.id ? null : item.id;
    playClick();
    return;
  }
  const spot = hotspotAt(p.x, p.y);
  if (spot) ACTIONS[spot.id]();
});

window.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && state.phase === PHASES.TITLE) {
    state.phase = PHASES.PLAY;
    say(state, 'Keeper Rin', keeperGreeting(state));
  } else if ((event.key === 'r' || event.key === 'R') && state.phase === PHASES.WON) {
    resetState(state);
  }
});

// ---- drawing the overlays: dialogue box, title, win ----

function drawDialogue() {
  const y = 632;
  ctx.fillStyle = 'rgba(18,12,6,0.88)';
  ctx.beginPath();
  ctx.roundRect(24, y, 1232, 104, 12);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd682';
  ctx.font = '600 16px Georgia, "Times New Roman", serif';
  ctx.fillText(state.dialogue.speaker, 48, y + 30);
  ctx.fillStyle = '#f7ecd0';
  ctx.font = '18px Georgia, "Times New Roman", serif';
  wrapText(state.dialogue.text, 48, y + 62, 1184, 24);
}

function wrapText(text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}

function drawButton(rect, label) {
  ctx.fillStyle = '#a33d2a';
  ctx.beginPath();
  ctx.roundRect(rect.x, rect.y, rect.w, rect.h, 12);
  ctx.fill();
  ctx.strokeStyle = '#ffd682';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#f7ecd0';
  ctx.font = '600 22px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, rect.x + rect.w / 2, rect.y + rect.h / 2 + 1);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

function drawTitle() {
  ctx.fillStyle = 'rgba(16,10,24,0.45)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(18,12,6,0.88)';
  ctx.beginPath();
  ctx.roundRect(300, 110, 680, 290, 16);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd682';
  ctx.font = '600 15px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.fillText('A POINT-AND-CLICK TALE', 640, 152);
  ctx.fillStyle = '#f7ecd0';
  ctx.font = '48px Georgia, "Times New Roman", serif';
  ctx.fillText('The Teahouse at Dusk', 640, 210);
  ctx.font = 'italic 19px Georgia, "Times New Roman", serif';
  ctx.fillStyle = 'rgba(247,236,208,0.85)';
  ctx.fillText('Brew moon tea before the last lantern fades.', 640, 252);
  ctx.font = '16px Georgia, "Times New Roman", serif';
  ctx.fillText('Click the glowing rings. Talk to Keeper Rin — she remembers what you have done.', 640, 292);
  ctx.textAlign = 'left';
  drawButton(TITLE_BUTTON, 'Begin the evening');
  // The scene stays visible around the panel: the traveler, the keeper,
  // the chest, the teapot and the kettle all wait below.
}

function drawWin() {
  ctx.fillStyle = 'rgba(16,10,24,0.6)';
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = 'rgba(18,12,6,0.92)';
  ctx.beginPath();
  ctx.roundRect(240, 130, 800, 380, 16);
  ctx.fill();
  ctx.strokeStyle = '#c9a227';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#ffd682';
  ctx.font = '600 15px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  ctx.fillText('MOON TEA, BREWED IN TIME', 640, 178);
  ctx.fillStyle = '#f7ecd0';
  ctx.font = '40px Georgia, "Times New Roman", serif';
  ctx.fillText('The Lantern Holds', 640, 232);
  ctx.font = '18px Georgia, "Times New Roman", serif';
  ctx.fillStyle = 'rgba(247,236,208,0.9)';
  wrapTextCentered(WIN_TEXT, 640, 280, 700, 26);
  ctx.font = 'italic 17px Georgia, "Times New Roman", serif';
  ctx.fillText('Thank you for playing.', 640, 412);
  ctx.textAlign = 'left';
  drawButton(WIN_BUTTON, 'Brew again');
}

function wrapTextCentered(text, cx, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  ctx.textAlign = 'center';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, cx, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, cx, cy);
  ctx.textAlign = 'left';
}

// ---- the loop ----

// A simple clock: time is seconds since the page opened.
const startedAt = performance.now();
function render(now) {
  if (!state.frozenTime) state.time = (now - startedAt) / 1000;
  ctx.clearRect(0, 0, W, H);
  drawScene(ctx, state);
  drawTraveler(ctx, 330, 445, state.time);
  drawKeeper(ctx, 1085, 435, state.time, state.phase === PHASES.WON ? 'happy' : 'calm');
  // No hotspots once the tea is served: the evening is over.
  if (state.phase !== PHASES.WON) drawHotspots(ctx, state, state.time);
  drawDialogue();
  drawInventory(ctx, state);
  if (state.phase === PHASES.TITLE) drawTitle();
  if (state.phase === PHASES.WON) drawWin();
  requestAnimationFrame(render);
}

requestAnimationFrame(render);
