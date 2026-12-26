// Small interface sounds, synthesised with Web Audio: no files to download. Browsers only allow
// sound after the visitor's first click or key, so nothing plays before that. The pill nav has a
// mute switch; the choice is kept in localStorage.
type Name = "shatter" | "whoosh" | "pop" | "close" | "tick" | "shuffle" | "stamp" | "toggle";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;
const listeners = new Set<(on: boolean) => void>();

function enabled() {
  try {
    return localStorage.getItem("sound") !== "off";
  } catch {
    return true;
  }
}

function setup() {
  if (ctx || typeof window === "undefined") return;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.32;
  master.connect(ctx.destination);
  noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
}

function tone(freq: number, to: number, dur: number, gain: number, type: OscillatorType = "sine", at = 0) {
  if (!ctx || !master) return;
  const t = ctx.currentTime + at;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  o.frequency.exponentialRampToValueAtTime(Math.max(20, to), t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

function hiss(dur: number, gain: number, filter: BiquadFilterType, f0: number, f1: number, at = 0, q = 0.8) {
  if (!ctx || !master || !noise) return;
  const t = ctx.currentTime + at;
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const bf = ctx.createBiquadFilter();
  bf.type = filter;
  bf.Q.value = q;
  bf.frequency.setValueAtTime(f0, t);
  bf.frequency.exponentialRampToValueAtTime(f1, t + dur);
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + Math.min(0.02, dur / 4));
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  src.connect(bf).connect(g).connect(master);
  src.start(t, Math.random() * 0.5);
  src.stop(t + dur + 0.02);
}

const voices: Record<Name, () => void> = {
  shatter: () => {
    tone(110, 45, 0.22, 0.5);
    hiss(0.55, 0.55, "highpass", 1800, 5000);
    for (let i = 0; i < 9; i++) tone(2600 + Math.random() * 3400, 2400, 0.12 + Math.random() * 0.2, 0.08, "triangle", 0.04 + Math.random() * 0.42);
  },
  whoosh: () => hiss(0.55, 0.32, "bandpass", 300, 2600, 0, 1.2),
  pop: () => tone(520, 880, 0.09, 0.22),
  close: () => tone(760, 420, 0.09, 0.18),
  tick: () => tone(1900, 1500, 0.025, 0.08, "triangle"),
  shuffle: () => {
    for (let i = 0; i < 3; i++) hiss(0.05, 0.16, "bandpass", 2400 + i * 500, 3200, i * 0.045, 2);
  },
  stamp: () => {
    tone(150, 60, 0.16, 0.5);
    hiss(0.08, 0.25, "lowpass", 1200, 300);
  },
  toggle: () => {
    tone(1200, 1100, 0.03, 0.1, "triangle");
    tone(1600, 1500, 0.03, 0.08, "triangle", 0.05);
  },
};

export const sound = {
  unlock() {
    setup();
    if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
  },
  play(name: Name) {
    if (!enabled() || !ctx) return;
    if (ctx.state === "running") voices[name]();
    // Right after the first click the audio may still be waking up: play as soon as it is.
    else ctx.resume().then(() => voices[name](), () => {});
  },
  enabled,
  set(on: boolean) {
    try {
      localStorage.setItem("sound", on ? "on" : "off");
    } catch {}
    listeners.forEach((l) => l(on));
  },
  subscribe(l: (on: boolean) => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

// The first click or key anywhere wakes the audio up.
if (typeof window !== "undefined") {
  const wake = () => {
    sound.unlock();
    window.removeEventListener("pointerdown", wake, true);
    window.removeEventListener("keydown", wake, true);
  };
  window.addEventListener("pointerdown", wake, true);
  window.addEventListener("keydown", wake, true);
}
