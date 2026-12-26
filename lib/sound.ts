import { glassBreak } from "./glass";

// Small interface sounds, synthesised with Web Audio: no files to download. Sound is off until the
// visitor turns it on with the speaker button in the nav; the choice is kept in localStorage. While
// it is off, no audio is set up at all. Nothing heavy runs inside a click: the audio engine starts
// just after the click's response is painted, and the glass sound is computed in a worker.
type Name = "shatter" | "whoosh" | "pop" | "close" | "tick" | "shuffle" | "stamp" | "toggle";

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let noise: AudioBuffer | null = null;
let glass: [Float32Array<ArrayBuffer>, Float32Array<ArrayBuffer>] | null = null;
let glassBusy = false;
let shatterAt = 0;
const GLASS_RATE = 44100;
const listeners = new Set<(on: boolean) => void>();

function enabled() {
  try {
    return localStorage.getItem("sound") === "on";
  } catch {
    return false;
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

// Runs f once the current interaction's response has been painted.
const afterPaint = (f: () => void) => requestAnimationFrame(() => setTimeout(f, 0));

function loadGlass() {
  if (glass || glassBusy || typeof window === "undefined") return;
  glassBusy = true;
  const done = (g: [Float32Array<ArrayBuffer>, Float32Array<ArrayBuffer>]) => {
    glass = g;
    glassBusy = false;
    // The glass was clicked before its sound was ready: play it if it can still match the break.
    if (shatterAt && performance.now() - shatterAt < 400) start("shatter");
    shatterAt = 0;
  };
  const here = () => setTimeout(() => done(glassBreak(GLASS_RATE)), 0);
  try {
    const w = new Worker(new URL("./glass.worker.ts", import.meta.url), { type: "module" });
    w.onmessage = (e: MessageEvent<[Float32Array<ArrayBuffer>, Float32Array<ArrayBuffer>]>) => {
      w.terminate();
      done(e.data);
    };
    w.onerror = () => {
      w.terminate();
      here();
    };
    w.postMessage(GLASS_RATE);
  } catch {
    here();
  }
}

function start(name: Name) {
  if (!ctx) return;
  if (ctx.state === "running") voices[name]();
  // Right after the first click the audio may still be waking up: play as soon as it is.
  else ctx.resume().then(() => voices[name](), () => {});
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
    if (!ctx) return;
    if (!glass) {
      shatterAt = performance.now();
      loadGlass();
      return;
    }
    const buf = ctx.createBuffer(2, glass[0].length, GLASS_RATE);
    buf.copyToChannel(glass[0], 0);
    buf.copyToChannel(glass[1], 1);
    const src = ctx.createBufferSource();
    src.buffer = buf;
    const g = ctx.createGain();
    g.gain.value = 0.8;
    src.connect(g).connect(ctx.destination);
    src.start();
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
  // While the glass waits: compute its sound in a worker and set up the (silent) audio when idle.
  prepare() {
    if (!enabled()) return;
    loadGlass();
    const idle = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 300));
    idle(() => setup());
  },
  unlock() {
    if (ctx) {
      if (ctx.state === "suspended") ctx.resume().catch(() => {});
      return;
    }
    afterPaint(() => {
      setup();
      if (ctx?.state === "suspended") ctx.resume().catch(() => {});
    });
  },
  play(name: Name) {
    if (!enabled()) return;
    if (ctx) start(name);
    else
      afterPaint(() => {
        setup();
        start(name);
      });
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

// When sound is on, the first click or key anywhere wakes the audio up (browsers require one).
if (typeof window !== "undefined") {
  const wake = () => {
    if (!enabled()) return;
    sound.unlock();
    window.removeEventListener("pointerdown", wake, true);
    window.removeEventListener("keydown", wake, true);
  };
  window.addEventListener("pointerdown", wake, true);
  window.addEventListener("keydown", wake, true);
}
