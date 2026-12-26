"use client";

import { useEffect, useRef, useState } from "react";

const SIZE = 720;

// One rendered glass cube that travels between the stops on the page ([data-glass]), easing to
// whichever stop is most on screen and leaning slightly toward the pointer. WebKit cannot play WebM
// with transparency, so it gets the animated WebP instead.
export function CubeTraveler() {
  const box = useRef<HTMLDivElement>(null);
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
    if (!el) return;
    const stops = () => [...document.querySelectorAll<HTMLElement>("[data-glass]:not(html)")];
    let list = stops();
    const cur = { x: 0, y: 0, s: 0, ready: false };
    let active: HTMLElement | null = null;
    let mx = 0, my = 0, raf = 0, shown = false;
    const video = el.querySelector("video");

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mx = e.clientX / window.innerWidth - 0.5;
      my = e.clientY / window.innerHeight - 0.5;
    };
    const onResize = () => (list = stops());

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const W = window.innerWidth, H = window.innerHeight;
      let best: HTMLElement | null = null, area = 0;
      for (const s of list) {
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
        el.dataset.shown = String(visible);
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
        el.dataset.stop = best.dataset.glass;
        active = best;
      }
      const scale = cur.s / SIZE;
      el.style.transform = `translate3d(${cur.x - SIZE / 2}px, ${cur.y - SIZE / 2}px, 0) scale(${scale.toFixed(4)}) rotateX(${(-my * 10).toFixed(2)}deg) rotateY(${(mx * 14).toFixed(2)}deg)`;
    };

    // Copying the email "verifies" it: the halo turns mint for a moment.
    let verifyTimer = 0;
    const onVerify = () => {
      el.dataset.verify = "";
      clearTimeout(verifyTimer);
      verifyTimer = window.setTimeout(() => delete el.dataset.verify, 1600);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize);
    window.addEventListener("glass:verify", onVerify);
    document.documentElement.dataset.cube = "live";
    frame();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("glass:verify", onVerify);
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
    </div>
  );
}
