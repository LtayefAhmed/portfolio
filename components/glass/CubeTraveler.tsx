"use client";

import { useEffect, useRef, useState } from "react";
import { facet, type FacetState } from "./facet";
import { afterPaint } from "@/lib/frame";

const SIZE = 720;
const STATES: FacetState[] = ["verified", "uncertain", "human", "record"];
const LOOP = 7; // seconds: the rendered loop is a quarter turn of the cube

// One rendered glass cube that travels between the stops on the page ([data-glass]), easing to
// whichever stop is most on screen and leaning slightly toward the pointer. In "How I build" it
// turns toward the active card, and only the points of that card's colour stay lit inside it.
// It sleeps (no frames, video paused) while no stop is on screen. WebKit cannot play WebM with
// transparency, so it gets the animated WebP instead.
export function CubeTraveler() {
  const box = useRef<HTMLDivElement>(null);
  const motesRef = useRef<HTMLCanvasElement>(null);
  const [media, setMedia] = useState<"video" | "webp" | null>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ua = navigator.userAgent;
    const webkitOnly = /AppleWebKit/.test(ua) && !/Chrome|Chromium|Edg|Android/.test(ua) || /CriOS|FxiOS|EdgiOS/.test(ua);
    const start = () => setMedia(webkitOnly ? "webp" : "video");
    const ric = typeof window.requestIdleCallback === "function";
    const id = ric ? window.requestIdleCallback(start, { timeout: 2000 }) : setTimeout(start, 900);
    return () => {
      if (ric) window.cancelIdleCallback(id as number);
      else clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    if (!media) return;
    const el = box.current;
    const canvas = motesRef.current;
    const mctx = canvas?.getContext("2d");
    if (!el || !canvas || !mctx) return;
    const video = el.querySelector("video");
    const cur = { x: 0, y: 0, s: 0, yaw: 0, pitch: 0, ready: false };
    let active: HTMLElement | null = null;
    let mx = 0, my = 0, raf = 0, shown = false, glow = 0;

    // Only the stops on screen (or about to be) are measured; with none, the loop stops.
    const near = new Set<HTMLElement>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) near.add(e.target as HTMLElement);
          else near.delete(e.target as HTMLElement);
        }
        if (near.size && !raf) raf = requestAnimationFrame(frame);
      },
      { rootMargin: "0px" },
    );
    const watch = () => {
      io.disconnect();
      near.clear();
      document.querySelectorAll<HTMLElement>("[data-glass]:not(html)").forEach((s) => io.observe(s));
    };

    // Points of light in the four card colours, drifting inside the glass and turning with it.
    const R = 300;
    canvas.width = canvas.height = R;
    let sprites: HTMLCanvasElement[] = [];
    let additive = true; // dark theme: points add light; light theme: plain
    const paint = () => {
      const css = getComputedStyle(document.documentElement);
      const colour = (s: FacetState) => (s === "record" ? `rgb(${css.getPropertyValue("--rim").trim()})` : css.getPropertyValue(`--${s}`).trim());
      additive = document.documentElement.dataset.theme === "dark";
      sprites = STATES.map((s) => {
        const c = document.createElement("canvas");
        c.width = c.height = 48;
        const g = c.getContext("2d")!;
        // The canvas turns any CSS colour into #rrggbb; mix from there.
        g.fillStyle = "#000";
        g.fillStyle = colour(s);
        const hex = String(g.fillStyle);
        const [r, gr, bl] = /^#[0-9a-f]{6}$/i.test(hex) ? [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) : [200, 200, 200];
        const mix = (k: number) => `rgb(${Math.round(r + (255 - r) * k)}, ${Math.round(gr + (255 - gr) * k)}, ${Math.round(bl + (255 - bl) * k)})`;
        const grad = g.createRadialGradient(24, 24, 0, 24, 24, 24);
        grad.addColorStop(0, mix(0.3));
        grad.addColorStop(0.22, `rgb(${r}, ${gr}, ${bl})`);
        grad.addColorStop(0.5, `rgba(${r}, ${gr}, ${bl}, 0.35)`);
        grad.addColorStop(1, `rgba(${r}, ${gr}, ${bl}, 0)`);
        g.fillStyle = grad;
        g.fillRect(0, 0, 48, 48);
        return c;
      });
    };
    paint();
    const themeWatch = new MutationObserver(() => afterPaint(paint));
    themeWatch.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
    const motes = STATES.flatMap((s, g) =>
      Array.from({ length: 12 }, () => ({ g, x: rnd() * 2 - 1, y: rnd() * 2 - 1, z: rnd() * 2 - 1, p: rnd() * 6.283, f: 0.5 + rnd() * 0.6 })),
    );
    const level = STATES.map(() => 1);
    const drawMotes = (on: FacetState | null) => {
      mctx.clearRect(0, 0, R, R);
      if (glow < 0.01) return;
      const t = video ? video.currentTime : performance.now() / 1000;
      const a = (Math.PI / 2) * (t / LOOP);
      const ca = Math.cos(a), sa = Math.sin(a);
      const w = performance.now() / 1000;
      mctx.globalCompositeOperation = additive ? "screen" : "source-over";
      STATES.forEach((s, g) => (level[g] += ((on === s ? 1 : 0.1) - level[g]) * 0.15));
      for (const m of motes) {
        const x0 = m.x + Math.sin(w * m.f + m.p) * 0.12, y0 = m.y + Math.cos(w * m.f * 0.8 + m.p) * 0.12, z0 = m.z;
        const x = x0 * ca + z0 * sa, z = -x0 * sa + z0 * ca;
        const k = 1 / (1.6 - z * 0.35);
        const size = (on === STATES[m.g] ? 36 : 16) * k;
        mctx.globalAlpha = glow * level[m.g];
        mctx.drawImage(sprites[m.g], R / 2 + x * k * R * 0.36 - size / 2, R / 2 + y0 * k * R * 0.36 - size / 2, size, size);
      }
      mctx.globalAlpha = 1;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };

    function frame() {
      raf = 0;
      if (!near.size || document.hidden) {
        if (shown) {
          shown = false;
          el!.dataset.shown = "false";
          video?.pause();
        }
        cur.ready = false;
        return;
      }
      raf = requestAnimationFrame(frame);
      const W = window.innerWidth, H = window.innerHeight;
      let best: HTMLElement | null = null, area = 0;
      for (const s of near) {
        const r = s.getBoundingClientRect();
        const a = Math.max(0, Math.min(r.bottom, H) - Math.max(r.top, 0)) * Math.max(0, Math.min(r.right, W) - Math.max(r.left, 0));
        if (a > area) {
          area = a;
          best = s;
        }
      }
      const visible = !!best;
      if (visible !== shown) {
        shown = visible;
        el!.dataset.shown = String(visible);
        if (video) {
          if (visible) video.play().catch(() => {});
          else video.pause();
        }
      }
      if (!best) {
        cur.ready = false;
        return;
      }
      const r = best.getBoundingClientRect();
      const tx = r.left + r.width / 2, ty = r.top + r.height / 2, ts = Math.min(r.width, r.height);
      if (!cur.ready) Object.assign(cur, { x: tx, y: ty, s: ts, ready: true });
      // Stay locked to a stop while it scrolls; glide when the cube moves to a new one.
      const k = best === active ? 0.5 : 0.09;
      cur.x += (tx - cur.x) * k;
      cur.y += (ty - cur.y) * k;
      cur.s += (ts - cur.s) * (best === active ? 0.3 : 0.09);
      if (best !== active) {
        active?.removeAttribute("data-cube-here");
        best.setAttribute("data-cube-here", "");
        el!.dataset.stop = best.dataset.glass;
        active = best;
      }
      // In "How I build", face the active card; elsewhere lean toward the pointer.
      const f = best.dataset.glass === "how" ? facet.on : null;
      const yaw = f ? f.dx * 24 : mx * 14, pitch = f ? -f.dy * 14 : -my * 10;
      cur.yaw += (yaw - cur.yaw) * 0.12;
      cur.pitch += (pitch - cur.pitch) * 0.12;
      const state = f?.state ?? null;
      if ((el!.dataset.facet ?? null) !== state) {
        if (state) el!.dataset.facet = state;
        else delete el!.dataset.facet;
      }
      glow += ((state ? 1 : 0) - glow) * 0.14;
      drawMotes(state);
      const scale = cur.s / SIZE;
      el!.style.transform = `translate3d(${cur.x - SIZE / 2}px, ${cur.y - SIZE / 2}px, 0) scale(${scale.toFixed(4)}) perspective(1600px) rotateX(${cur.pitch.toFixed(2)}deg) rotateY(${cur.yaw.toFixed(2)}deg)`;
    }

    // Copying the email "verifies" it: the halo turns mint for a moment.
    let verifyTimer = 0;
    const onVerify = () => {
      el.dataset.verify = "";
      clearTimeout(verifyTimer);
      verifyTimer = window.setTimeout(() => delete el.dataset.verify, 1600);
    };
    const onVisible = () => {
      if (!document.hidden && near.size && !raf) raf = requestAnimationFrame(frame);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", watch);
    window.addEventListener("glass:verify", onVerify);
    document.addEventListener("visibilitychange", onVisible);
    document.documentElement.dataset.cube = "live";
    watch();
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      themeWatch.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", watch);
      window.removeEventListener("glass:verify", onVerify);
      document.removeEventListener("visibilitychange", onVisible);
      clearTimeout(verifyTimer);
      active?.removeAttribute("data-cube-here");
      delete document.documentElement.dataset.cube;
    };
  }, [media]);

  if (!media) return null;
  return (
    <div ref={box} aria-hidden="true" className="cube-traveler" data-shown="false">
      <span className="cube-glow" />
      {media === "video" ? (
        <video muted loop playsInline autoPlay preload="auto" poster="/video/cube-poster.webp" width={SIZE} height={SIZE}>
          <source src="/video/cube.webm" type="video/webm" />
          <source src="/video/cube.mp4" type="video/mp4" />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img src="/video/cube.webp" alt="" width={SIZE} height={SIZE} />
      )}
      <canvas ref={motesRef} className="cube-motes" />
    </div>
  );
}
