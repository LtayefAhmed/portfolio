// The sound of a pane of glass breaking, computed sample by sample (no audio file): a sharp impact,
// a bright crash, then many small shards ringing at high, uneven pitches and tinkling down for about
// a second, a few larger pieces landing lower, and a short room echo. Seeded, so it is the same
// every time. Returns the left and right channels at the given sample rate.
export function glassBreak(sr: number): [Float32Array<ArrayBuffer>, Float32Array<ArrayBuffer>] {
  const len = Math.floor(sr * 1.7);
  const L = new Float32Array(len), R = new Float32Array(len);
  let seed = 11;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const noise = () => rnd() * 2 - 1;
  const TAU = Math.PI * 2;

  const add = (i: number, v: number, pan: number) => {
    if (i < 0 || i >= len) return;
    L[i] += v * Math.cos(pan * Math.PI * 0.5);
    R[i] += v * Math.sin(pan * Math.PI * 0.5);
  };

  // Impact: a very short, bright click and the low knock of the blow.
  let prev = 0;
  for (let i = 0; i < sr * 0.08; i++) {
    const t = i / sr;
    const n = noise();
    const hp = n - 0.85 * prev;
    prev = n;
    add(i, hp * Math.exp(-t / 0.004) * 0.9 + Math.sin(TAU * 95 * t) * Math.exp(-t / 0.035) * 0.45, 0.5);
  }

  // Crash: broadband, high-passed noise that falls off over a few hundred milliseconds, with a
  // grainy amplitude so it sounds like many cracks rather than a hiss.
  prev = 0;
  let prev2 = 0;
  for (let i = 0; i < sr * 0.45; i++) {
    const t = i / sr;
    const n = noise();
    const hp = n - 1.6 * prev + 0.64 * prev2;
    prev2 = prev;
    prev = n;
    const grain = 0.45 + 0.55 * Math.abs(Math.sin(TAU * 31 * t + Math.sin(TAU * 7 * t) * 3));
    const env = Math.min(1, t / 0.002) * Math.exp(-t / 0.07);
    add(i, hp * env * grain * 0.32, 0.5 + 0.25 * Math.sin(TAU * 3 * t));
  }

  // Shards: each one a few inharmonic high partials with a fast decay, plus a tiny tick.
  const shard = (start: number, f: number, tau: number, amp: number, pan: number) => {
    const i0 = Math.floor(start * sr);
    const n = Math.min(len - i0, Math.floor(tau * 6 * sr));
    const ratios = [1, 1.52 + rnd() * 0.3, 2.37 + rnd() * 0.5, 3.6 + rnd() * 0.6];
    const amps = [1, 0.6, 0.35, 0.18];
    const ph = ratios.map(() => rnd() * TAU);
    for (let k = 0; k < n; k++) {
      const t = k / sr;
      let v = 0;
      for (let m = 0; m < 4; m++) {
        const fm = f * ratios[m];
        if (fm > sr * 0.45) continue;
        v += amps[m] * Math.sin(TAU * fm * t + ph[m]) * Math.exp(-t / (tau / (1 + m * 0.6)));
      }
      if (k < sr * 0.0015) v += noise() * 0.8 * (1 - k / (sr * 0.0015));
      add(i0 + k, v * amp * Math.min(1, k / 12), pan);
    }
  };
  // The first burst: dense, right on the impact.
  for (let j = 0; j < 34; j++) shard(rnd() * 0.09, 2600 + rnd() * 6400, 0.008 + rnd() * 0.035, 0.07 + rnd() * 0.1, rnd());
  // Falling pieces: thinning out over a second, getting quieter.
  for (let j = 0; j < 46; j++) {
    const t = 0.08 + Math.pow(rnd(), 1.7) * 1.15;
    shard(t, 2200 + rnd() * 6800, 0.01 + rnd() * 0.05, (0.05 + rnd() * 0.1) * (1 - t * 0.55), rnd());
  }
  // A few larger pieces landing: lower and longer.
  for (let j = 0; j < 6; j++) shard(0.22 + rnd() * 0.75, 1100 + rnd() * 1300, 0.05 + rnd() * 0.07, 0.07 + rnd() * 0.05, rnd());

  // Room: a few early reflections, crossed between the channels.
  const taps = [
    [0.013, 0.22],
    [0.023, 0.17],
    [0.037, 0.12],
    [0.059, 0.08],
    [0.083, 0.05],
  ];
  const dryL = L.slice(), dryR = R.slice();
  for (const [d, g] of taps) {
    const o = Math.floor(d * sr);
    for (let i = o; i < len; i++) {
      L[i] += dryR[i - o] * g;
      R[i] += dryL[i - o] * g;
    }
  }

  // Normalise, and fade the very end so nothing clicks.
  let peak = 0;
  for (let i = 0; i < len; i++) peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
  const k = 0.95 / (peak || 1);
  const fade = Math.floor(sr * 0.08);
  for (let i = 0; i < len; i++) {
    const f = i > len - fade ? (len - i) / fade : 1;
    L[i] *= k * f;
    R[i] *= k * f;
  }
  return [L, R];
}
