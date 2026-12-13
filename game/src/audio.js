// ROLE: sound — a tiny WebAudio synth, no audio files and no network.
// Every action the player takes answers back: cards swish, the held hand
// buzzes as it stings, hits thud, coins ring, and the climb ends on a
// rising or falling phrase. The top bar carries a visible sound toggle
// on every screen, so the game never reads as a silent slideshow. The
// context resumes on the first click or key, per autoplay rules, and
// muting is remembered for the session.

let ctx = null;
let muted = false;

export function isMuted() { return muted; }
export function toggleMuted() { muted = !muted; return muted; }

function ensure() {
  if (muted) return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  } catch { return null; }
}

function tone(freq, dur, { type = 'sine', gain = 0.12, slide = 0, delay = 0 } = {}) {
  const ac = ensure();
  if (!ac) return;
  const t0 = ac.currentTime + delay;
  const osc = ac.createOscillator();
  const amp = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t0 + dur);
  amp.gain.setValueAtTime(gain, t0);
  amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(amp).connect(ac.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

// The sting itself: a sawtooth buzz that climbs as the swarm dives.
function buzz(count) {
  const ac = ensure();
  if (!ac) return;
  const n = Math.min(6, Math.max(1, count));
  for (let i = 0; i < n; i++) {
    tone(180 + i * 40, 0.16, { type: 'sawtooth', gain: 0.05, slide: 160, delay: i * 0.07 });
  }
}

export const sfx = {
  click() { tone(660, 0.06, { type: 'triangle', gain: 0.08 }); },
  card() { tone(420, 0.12, { type: 'triangle', gain: 0.1, slide: 260 }); },
  sting(count) { buzz(count); tone(90, 0.22, { gain: 0.16, slide: -40, delay: 0.1 }); },
  hit() { tone(120, 0.14, { gain: 0.15, slide: -60 }); },
  hurt() { tone(220, 0.2, { type: 'square', gain: 0.06, slide: -120 }); },
  coin() { tone(990, 0.09, { gain: 0.09 }); tone(1320, 0.14, { gain: 0.09, delay: 0.07 }); },
  draft() { tone(523, 0.12, { type: 'triangle', gain: 0.1 }); tone(784, 0.18, { type: 'triangle', gain: 0.1, delay: 0.09 }); },
  victory() { [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.24, { type: 'triangle', gain: 0.12, delay: i * 0.13 })); },
  defeat() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.3, { type: 'triangle', gain: 0.1, delay: i * 0.16 })); },
};
