"use client";

import { useEffect, useRef } from "react";
import { afterPaint } from "@/lib/frame";

// The AL monogram, built out of a cloud of particles when it scrolls into view. Particles scatter
// away from the pointer (or a finger) and drift back. The dots are the three state colours (mint,
// amber, coral), blending from left to right. With reduced motion it is drawn once, formed.
const LETTERS = ["M11 47 L21.5 17 L32 47 M15.2 36 H27.8", "M38.5 17 V46 H51"];
const DIAMOND = "M51 13.5 L55.5 18 L51 22.5 L46.5 18 Z";
const STATES = ["--verified", "--uncertain", "--human"];

type P = { hx: number; hy: number; x: number; y: number; vx: number; vy: number; c: number; s: number; delay: number };

export function ParticleLogo() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visible = false, formedAt = 0;
    let parts: P[] = [];
    let colours: string[] = [];
    const readColours = () => {
      const cs = getComputedStyle(document.documentElement);
      colours = STATES.map((v) => cs.getPropertyValue(v).trim() || "#8fe3c0");
    };
    readColours();
    const pointer = { x: -1e4, y: -1e4 };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Draw the monogram off screen and sample it.
      const off = document.createElement("canvas");
      off.width = Math.ceil(w);
      off.height = Math.ceil(h);
      const o = off.getContext("2d", { willReadFrequently: true })!;
      const s = (h * 0.8) / 42;
      o.translate(w / 2 - 33 * s, h / 2 - 31.5 * s);
      o.scale(s, s);
      o.lineCap = o.lineJoin = "round";
      o.lineWidth = 6;
      o.strokeStyle = "#f00";
      LETTERS.forEach((d) => o.stroke(new Path2D(d)));
      o.fillStyle = "#0f0";
      o.fill(new Path2D(DIAMOND));
      const data = o.getImageData(0, 0, off.width, off.height).data;
      // Horizontal extent of the monogram, for the left-to-right colour blend.
      const x0 = w / 2 - 33 * s + 8 * s, x1 = w / 2 - 33 * s + 58 * s;
      const gap = Math.max(3, Math.round(h / 95));
      const next: P[] = [];
      let seed = 3;
      const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
      for (let y = 0; y < off.height; y += gap)
        for (let x = 0; x < off.width; x += gap) {
          const i = (y * off.width + x) * 4;
          if (data[i + 3] < 128) continue;
          const diamond = data[i + 1] > data[i];
          const band = Math.min(2, Math.max(0, Math.floor(((x - x0) / (x1 - x0) + (rnd() - 0.5) * 0.28) * 3)));
          const a = rnd() * Math.PI * 2, rad = (0.35 + rnd() * 0.9) * Math.max(w, h) * 0.55;
          next.push({
            hx: x + (rnd() - 0.5) * gap * 0.6,
            hy: y + (rnd() - 0.5) * gap * 0.6,
            x: w / 2 + Math.cos(a) * rad,
            y: h / 2 + Math.sin(a) * rad * 0.6,
            vx: 0,
            vy: 0,
            c: band,
            s: diamond ? gap * 0.48 : gap * (0.34 + rnd() * 0.2),
            delay: rnd() * 500,
          });
        }
      parts = next;
      if (still) parts.forEach((p) => ((p.x = p.hx), (p.y = p.hy)));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let c = 0; c < 3; c++) {
        ctx.fillStyle = colours[c];
        for (const p of parts) if (p.c === c) ctx.fillRect(p.x - p.s / 2, p.y - p.s / 2, p.s, p.s);
      }
    };

    const step = (now: number) => {
      raf = 0;
      moving = false;
      if (!visible) return;
      if (!formedAt) formedAt = now;
      const t = now - formedAt;
      const R = Math.max(70, h * 0.28);
      for (const p of parts) {
        if (t < p.delay) continue;
        const k = 0.045;
        p.vx += (p.hx - p.x) * k;
        p.vy += (p.hy - p.y) * k;
        const dx = p.x - pointer.x, dy = p.y - pointer.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < R * R) {
          const d = Math.sqrt(d2) || 1;
          const f = (1 - d / R) * 9;
          p.vx += (dx / d) * f;
          p.vy += (dy / d) * f;
        }
        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;
        moving = moving || Math.abs(p.vx) + Math.abs(p.vy) > 0.02 || Math.abs(p.hx - p.x) + Math.abs(p.hy - p.y) > 0.3;
      }
      draw();
      // Once every dot is home and no pointer is near, stop until the pointer comes back.
      if (moving || t < 600 || pointer.x > -1e3) raf = requestAnimationFrame(step);
    };
    let moving = false;
    const kick = () => {
      if (visible && !still && !raf) raf = requestAnimationFrame(step);
    };

    build();
    if (still) draw();
    const io = new IntersectionObserver(
      ([e]) => {
        visible = e.isIntersecting;
        kick();
      },
      { threshold: 0.3 },
    );
    io.observe(canvas);

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      kick();
    };
    const leave = () => {
      pointer.x = pointer.y = -1e4;
    };
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerdown", move);
    canvas.addEventListener("pointerleave", leave);
    canvas.addEventListener("pointerup", (e) => e.pointerType !== "mouse" && leave());

    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        build();
        draw();
      }, 200);
    };
    window.addEventListener("resize", onResize);
    const theme = new MutationObserver(() =>
      afterPaint(() => {
        readColours();
        draw();
      }),
    );
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      theme.disconnect();
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerdown", move);
      canvas.removeEventListener("pointerleave", leave);
    };
  }, []);

  return <canvas ref={ref} className="particle-logo" aria-hidden="true" />;
}
