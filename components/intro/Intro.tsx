"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { sound } from "@/lib/sound";

// The opening: the screen is a pane of glass that cracks from the centre and falls away in shards;
// behind it the photos land in a stack, then fly out across the screen and the page appears.
// It runs once per page load on the home page, only without reduced motion (the head script sets
// html[data-intro]). The glass waits for a click, a tap, Enter or Space, which breaks it with sound.
// After that, any click, key, wheel or touch skips straight to the page.
const PHOTOS = ["tsyp-team", "ainight-stage", "codeitup-team", "orange-caps", "hackathon-table", "ieeextreme", "ainight-trophy", "portrait"];

type Shard = { pts: [number, number][]; cx: number; cy: number; d: number; vx: number; vy: number; vr: number };

function rand(seed: number) {
  return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
}

function buildShards(w: number, h: number): Shard[] {
  const r = rand(7);
  const cx = w / 2, cy = h / 2;
  const R = Math.hypot(w, h);
  const rays = 15;
  const angles = Array.from({ length: rays }, (_, i) => ((i + 0.25 + r() * 0.5) / rays) * Math.PI * 2);
  const rings = [0, 0.07, 0.17, 0.32, 0.55, 1.1];
  const pt = (a: number, k: number): [number, number] => {
    const rad = rings[k] * R * (k === 0 ? 0 : 0.85 + r() * 0.3);
    return [cx + Math.cos(a) * rad, cy + Math.sin(a) * rad];
  };
  const grid = angles.map((a) => rings.map((_, k) => pt(a + (k ? (r() - 0.5) * 0.08 : 0), k)));
  const out: Shard[] = [];
  for (let i = 0; i < rays; i++) {
    const j = (i + 1) % rays;
    for (let k = 0; k < rings.length - 1; k++) {
      const pts: [number, number][] = k === 0 ? [grid[i][0], grid[i][1], grid[j][1]] : [grid[i][k], grid[i][k + 1], grid[j][k + 1], grid[j][k]];
      const sx = pts.reduce((s, p) => s + p[0], 0) / pts.length;
      const sy = pts.reduce((s, p) => s + p[1], 0) / pts.length;
      const dist = Math.hypot(sx - cx, sy - cy) / R;
      const ang = Math.atan2(sy - cy, sx - cx);
      const push = 0.25 + r() * 0.5;
      out.push({ pts, cx: sx, cy: sy, d: dist, vx: Math.cos(ang) * push, vy: Math.sin(ang) * push * 0.6 - 0.15, vr: (r() - 0.5) * 2.4 });
    }
  }
  return out;
}

// Read once, when the page first loads; a later visit to the home page within the site skips it.
let pending = typeof document !== "undefined" && "intro" in document.documentElement.dataset;
const noop = () => () => {};

declare global {
  interface Window {
    __introT?: number;
  }
}

export function Intro({ hint }: { hint: { click: string; tap: string } }) {
  const wanted = useSyncExternalStore(noop, () => pending, () => false);
  const [over, setOver] = useState(false);
  const on = wanted && !over;
  const root = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!on) return;
    const html = document.documentElement;
    const el = root.current, canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    // The head script lifts the cover after 9 s in case this never runs; it does, so keep the cover.
    clearTimeout(window.__introT);
    if (!el || !canvas || !ctx || !("intro" in html.dataset)) return;
    window.__lenis?.stop();
    const dark = html.dataset.theme === "dark";
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const w = window.innerWidth, h = window.innerHeight;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    ctx.scale(dpr, dpr);

    // The pane, drawn once.
    const pane = document.createElement("canvas");
    pane.width = w * dpr;
    pane.height = h * dpr;
    const p = pane.getContext("2d")!;
    p.scale(dpr, dpr);
    const bg = p.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, dark ? "#1a212c" : "#f4f7fa");
    bg.addColorStop(1, dark ? "#0d1118" : "#dfe6ec");
    p.fillStyle = bg;
    p.fillRect(0, 0, w, h);
    const glow = p.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, Math.max(w, h) * 0.6);
    glow.addColorStop(0, dark ? "rgba(159,216,255,0.16)" : "rgba(159,216,255,0.35)");
    glow.addColorStop(1, "rgba(159,216,255,0)");
    p.fillStyle = glow;
    p.fillRect(0, 0, w, h);
    p.save();
    p.globalAlpha = dark ? 0.07 : 0.45;
    p.fillStyle = "#fff";
    p.translate(w * 0.62, 0);
    p.rotate(0.5);
    p.fillRect(0, -h, w * 0.08, h * 3);
    p.fillRect(w * 0.12, -h, w * 0.025, h * 3);
    p.restore();
    const mono = new Image();
    let monoReady = false;
    mono.onload = () => {
      monoReady = true;
    };
    mono.src = "/icon.svg";

    const shards = buildShards(w, h);
    const cracks = shards.map((s) => s.pts);
    const ink = dark ? "rgba(236,239,244," : "rgba(20,28,40,";

    const imgs = [...el.querySelectorAll<HTMLElement>(".intro-photo")];
    const t0 = performance.now();
    let raf = 0, done = false, IMPACT = Infinity, flown = false;
    const CRACK = 260, FALL = 1000;
    const stackAt = () => IMPACT + CRACK + 120;
    const flyAt = () => stackAt() + imgs.length * 85 + 380;

    const finish = (fast: boolean) => {
      if (done) return;
      done = true;
      el.dataset.phase = fast ? "skip" : "out";
      setTimeout(() => {
        delete html.dataset.intro;
        window.__lenis?.start();
        pending = false;
        setOver(true);
      }, fast ? 280 : 720);
    };

    const frame = (now: number) => {
      const t = now - t0;
      ctx.clearRect(0, 0, w, h);
      if (t < IMPACT + CRACK) {
        ctx.drawImage(pane, 0, 0, w, h);
        if (monoReady) {
          const s = Math.min(w, h) * 0.11;
          const pulse = t < IMPACT ? 1 + 0.035 * Math.sin(t / 260) : 1;
          ctx.globalAlpha = 0.9;
          ctx.drawImage(mono, w / 2 - (s * pulse) / 2, h / 2 - (s * pulse) / 2, s * pulse, s * pulse);
          ctx.globalAlpha = 1;
        }
        if (t >= IMPACT) {
          const k = Math.min(1, (t - IMPACT) / CRACK);
          ctx.strokeStyle = ink + (0.55 * k + 0.25) + ")";
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          const R = Math.hypot(w, h) * k;
          for (const pts of cracks)
            for (let i = 0; i < pts.length; i++) {
              const a = pts[i], b = pts[(i + 1) % pts.length];
              if (Math.hypot(a[0] - w / 2, a[1] - h / 2) > R && Math.hypot(b[0] - w / 2, b[1] - h / 2) > R) continue;
              ctx.moveTo(a[0], a[1]);
              ctx.lineTo(b[0], b[1]);
            }
          ctx.stroke();
          if (t - IMPACT < 120) {
            ctx.fillStyle = `rgba(255,255,255,${0.5 * (1 - (t - IMPACT) / 120)})`;
            ctx.fillRect(0, 0, w, h);
          }
        }
      } else {
        const f = t - IMPACT - CRACK;
        let alive = false;
        for (const s of shards) {
          const lt = Math.max(0, f - s.d * 260) / FALL;
          if (lt >= 1) continue;
          alive = true;
          const e = lt * lt;
          const dx = s.vx * w * e * 0.9;
          const dy = s.vy * h * e + e * h * 1.25;
          ctx.save();
          ctx.globalAlpha = 1 - Math.max(0, lt - 0.6) / 0.4;
          ctx.translate(s.cx + dx, s.cy + dy);
          ctx.rotate(s.vr * e);
          const sc = 1 - 0.25 * e;
          ctx.scale(sc, sc);
          ctx.translate(-s.cx, -s.cy);
          ctx.beginPath();
          s.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
          ctx.closePath();
          ctx.save();
          ctx.clip();
          ctx.drawImage(pane, 0, 0, w, h);
          ctx.restore();
          ctx.strokeStyle = dark ? "rgba(200,225,255,0.5)" : "rgba(255,255,255,0.9)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
        }
        if (!alive && t > flyAt() + 900) {
          finish(false);
          return;
        }
      }
      if (t >= IMPACT && !flown && el.dataset.phase === "pane") el.dataset.phase = "break";
      if (t > stackAt() && el.dataset.phase === "break") el.dataset.phase = "stack";
      if (t > flyAt() && el.dataset.phase === "stack") {
        el.dataset.phase = "fly";
        flown = true;
        sound.play("whoosh");
        setTimeout(() => finish(false), 760);
      }
      raf = requestAnimationFrame(frame);
    };
    el.dataset.phase = "pane";
    raf = requestAnimationFrame(frame);
    // The glass only takes a tap once the page has finished starting up: on a slow phone the
    // framework's scripts take a second or two, and a tap made then would wait for them. Until
    // then the hint stays hidden; it fades in once no long task has run for 300 ms (the rest of the
    // page has started up), and after 3 s at most. Images may still be loading; that doesn't block
    // taps. Browsers that don't report long tasks wait a fixed 600 ms.
    let ready = false;
    const becomeReady = () => {
      if (ready || done) return;
      ready = true;
      el.dataset.ready = "";
      // Compute the breaking sound while the glass waits, so it starts the moment it is clicked.
      sound.prepare();
    };
    let quietFrom = performance.now(), readyTimer = 0;
    const longTasks = PerformanceObserver.supportedEntryTypes?.includes("longtask")
      ? new PerformanceObserver((list) => {
          for (const e of list.getEntries()) quietFrom = Math.max(quietFrom, e.startTime + e.duration);
        })
      : null;
    longTasks?.observe({ type: "longtask", buffered: true });
    const started = performance.now();
    const check = () => {
      const now = performance.now();
      if (!longTasks ? now - started >= 600 : now - quietFrom >= 300 || now - started >= 3000) {
        longTasks?.disconnect();
        becomeReady();
      } else readyTimer = window.setTimeout(check, 100);
    };
    readyTimer = window.setTimeout(check, 100);

    const onSkip = (e: Event) => {
      if (!ready) return;
      const t = performance.now() - t0;
      const tap = e.type === "pointerdown" || (e instanceof KeyboardEvent && (e.key === "Enter" || e.key === " "));
      if (t < IMPACT && tap) {
        IMPACT = t;
        sound.play("shatter");
        return;
      }
      if (t < IMPACT + CRACK + 200) return;
      finish(true);
    };
    const opts = { passive: true } as AddEventListenerOptions;
    window.addEventListener("pointerdown", onSkip, opts);
    window.addEventListener("wheel", onSkip, opts);
    window.addEventListener("touchmove", onSkip, opts);
    window.addEventListener("keydown", onSkip);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointerdown", onSkip);
      window.removeEventListener("wheel", onSkip);
      window.removeEventListener("touchmove", onSkip);
      window.removeEventListener("keydown", onSkip);
      clearTimeout(readyTimer);
      longTasks?.disconnect();
      delete html.dataset.intro;
      window.__lenis?.start();
      pending = false;
    };
  }, [on]);

  return (
    <div ref={root} className="intro-root" aria-hidden="true" data-phase="wait">
      {on && (
        <>
          <div className="intro-stage">
            {PHOTOS.map((n, i) => (
              <div
                key={n}
                className="intro-photo"
                style={{ "--i": i, "--n": PHOTOS.length, "--rot": `${((i * 37) % 17) - 8}deg`, "--ang": `${(i / PHOTOS.length) * 360 + ((i * 53) % 30)}deg` } as React.CSSProperties}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/img/intro/${n}.webp`} alt="" decoding="async" />
              </div>
            ))}
          </div>
          <canvas ref={canvasRef} className="intro-canvas" />
          <span className="intro-hint">{window.matchMedia("(pointer: coarse)").matches ? hint.tap : hint.click}</span>
        </>
      )}
      {/* Shown from the first paint (it is in the server HTML) until the glass takes taps, then
          cross-faded into the hint. Pure CSS, so it keeps moving while the scripts start up. */}
      <span className="intro-wait">
        <i style={{ "--d": 0 } as React.CSSProperties} />
        <i style={{ "--d": 1 } as React.CSSProperties} />
        <i style={{ "--d": 2 } as React.CSSProperties} />
      </span>
    </div>
  );
}
