"use client";

import { useEffect } from "react";
import { afterPaint } from "@/lib/frame";

// The big name, filled with moving footage of the glass cube: the footage is drawn on a canvas and
// cut to the shape of the letters. The letters underneath stay in the page for layout, and come
// back if the video cannot play. With reduced motion the fill is one still frame.
export function NameMask() {
  useEffect(() => {
    const box = document.querySelector<HTMLElement>(".hero-name");
    const spans = box ? [...box.querySelectorAll<HTMLElement>("[data-name-line] > span")] : [];
    if (!box || !spans.length) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const canvas = document.createElement("canvas");
    canvas.className = "name-canvas";
    canvas.setAttribute("aria-hidden", "true");
    const ctx = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d");
    if (!ctx || !mctx) return;

    let dpr = 1, w = 0, h = 0, raf = 0, visible = true, alive = true, ready = false;
    let source: CanvasImageSource | null = null;
    let sw = 0, sh = 0;
    let ux = 0, uy = 0, uw = 0, uh = 0;

    const buildMask = () => {
      const r = box.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = Math.round(r.width * dpr);
      h = Math.round(r.height * dpr);
      canvas.width = mask.width = w;
      canvas.height = mask.height = h;
      mctx.clearRect(0, 0, w, h);
      mctx.fillStyle = "#fff";
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (const s of spans) {
        const cs = getComputedStyle(s);
        const sr = s.getBoundingClientRect();
        const size = parseFloat(cs.fontSize) * dpr;
        mctx.font = `${cs.fontWeight} ${size}px ${cs.fontFamily}`;
        if ("letterSpacing" in mctx) mctx.letterSpacing = `${parseFloat(cs.letterSpacing) * dpr}px`;
        mctx.textBaseline = "alphabetic";
        const m = mctx.measureText(s.textContent ?? "");
        const boxH = sr.height * dpr;
        const y = (sr.top - r.top) * dpr + (boxH - (m.fontBoundingBoxAscent + m.fontBoundingBoxDescent)) / 2 + m.fontBoundingBoxAscent;
        mctx.fillText(s.textContent ?? "", (sr.left - r.left) * dpr, y);
        x0 = Math.min(x0, (sr.left - r.left) * dpr);
        y0 = Math.min(y0, (sr.top - r.top) * dpr);
        x1 = Math.max(x1, (sr.right - r.left) * dpr);
        y1 = Math.max(y1, (sr.bottom - r.top) * dpr);
      }
      ux = x0; uy = y0; uw = x1 - x0; uh = y1 - y0;
    };

    const draw = () => {
      if (!source || !sw) return;
      // The footage covers just the area of the letters.
      const k = Math.max(uw / sw, uh / sh);
      const dw = sw * k, dh = sh * k;
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(source, ux + (uw - dw) / 2, uy + (uh - dh) / 2, dw, dh);
      // Darker letters on the light theme, lighter on the dark one, so the name stays readable.
      const dark = document.documentElement.dataset.theme === "dark";
      ctx.globalCompositeOperation = dark ? "screen" : "multiply";
      ctx.fillStyle = dark ? "rgba(150,165,185,0.32)" : "rgba(60,78,102,0.6)";
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(mask, 0, 0);
      if (!ready) {
        ready = true;
        box.dataset.mask = "on";
      }
    };

    const loop = () => {
      raf = 0;
      if (!alive || !visible || document.hidden) return;
      draw();
      raf = requestAnimationFrame(loop);
    };
    const kick = () => {
      if (!raf && !still) raf = requestAnimationFrame(loop);
    };

    let video: HTMLVideoElement | null = null;
    const start = () => {
      if (!alive) return;
      buildMask();
      box.appendChild(canvas);
      if (still) {
        const img = new Image();
        img.onload = () => {
          source = img; sw = img.naturalWidth; sh = img.naturalHeight; draw();
        };
        img.src = "/video/name-fill-poster.webp";
        return;
      }
      video = document.createElement("video");
      video.muted = true;
      video.loop = true;
      video.playsInline = true;
      video.preload = "auto";
      video.src = video.canPlayType('video/webm; codecs="vp9"') ? "/video/name-fill.webm" : "/video/name-fill.mp4";
      video.addEventListener("loadeddata", () => {
        source = video; sw = video!.videoWidth; sh = video!.videoHeight;
        video!.play().catch(() => {});
        kick();
      });
    };

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (video) {
        if (visible) video.play().catch(() => {});
        else video.pause();
      }
      if (visible) kick();
    });
    io.observe(box);

    let t = 0;
    const onResize = () => {
      clearTimeout(t);
      t = window.setTimeout(() => { buildMask(); draw(); }, 150);
    };
    const theme = new MutationObserver(() => afterPaint(draw));
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    const onVis = () => kick();

    // After the page has loaded, so the footage never competes with the hero photo.
    const go = () => document.fonts.ready.then(() => ("requestIdleCallback" in window ? requestIdleCallback(start, { timeout: 1500 }) : setTimeout(start, 300)));
    if (document.readyState === "complete") go();
    else window.addEventListener("load", go, { once: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVis);

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      io.disconnect();
      theme.disconnect();
      clearTimeout(t);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVis);
      video?.pause();
      if (video) video.src = "";
      canvas.remove();
      delete box.dataset.mask;
    };
  }, []);
  return null;
}
