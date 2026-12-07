// The Teahouse at Dusk — small sounds, synthesized with WebAudio.
// No sound files: a soft pluck when something is picked up, a pour of
// water, and a warm chime when the tea is served. Silent until the
// player clicks, as browsers require.

let audio = null;

function context() {
  if (audio) return audio;
  try {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    audio = Ctor ? new Ctor() : null;
  } catch {
    audio = null;
  }
  return audio;
}

function tone(freq, at, dur, type, gain) {
  const ctx = context();
  if (!ctx) return;
  const osc = ctx.createOscillator();
  const amp = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0, ctx.currentTime + at);
  amp.gain.linearRampToValueAtTime(gain, ctx.currentTime + at + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + at + dur);
  osc.connect(amp);
  amp.connect(ctx.destination);
  osc.start(ctx.currentTime + at);
  osc.stop(ctx.currentTime + at + dur + 0.05);
}

export function playClick() {
  const ctx = context();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();
  tone(620, 0, 0.12, 'sine', 0.08);
}

export function playPickUp() {
  const ctx = context();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();
  tone(523, 0, 0.18, 'triangle', 0.1);
  tone(784, 0.08, 0.22, 'triangle', 0.1);
}

export function playPour() {
  const ctx = context();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();
  // A pour is filtered noise, falling in pitch.
  const len = Math.floor(ctx.sampleRate * 0.9);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len) * 0.5;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.setValueAtTime(1400, ctx.currentTime);
  filter.frequency.exponentialRampToValueAtTime(500, ctx.currentTime + 0.9);
  const amp = ctx.createGain();
  amp.gain.value = 0.12;
  src.connect(filter);
  filter.connect(amp);
  amp.connect(ctx.destination);
  src.start();
  tone(392, 0.7, 0.3, 'sine', 0.06);
}

export function playWin() {
  const ctx = context();
  if (!ctx) return;
  if (ctx.state === 'suspended') ctx.resume();
  const notes = [523, 659, 784, 1047];
  notes.forEach((n, i) => tone(n, i * 0.16, 0.6, 'sine', 0.09));
}
