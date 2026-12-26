"use client";

import { useEffect } from "react";
import { canAnimate } from "@/lib/fx";

// Smooth wheel scrolling on desktop only. Touch scrolling and reduced motion keep the native behaviour.
export function SmoothScroll() {
  useEffect(() => {
    if (!canAnimate()) return;
    let lenis: { destroy: () => void } | undefined;
    let cancelled = false;
    import("lenis").then(({ default: Lenis }) => {
      if (cancelled) return;
      lenis = new Lenis({ autoRaf: true, anchors: { offset: -84 }, lerp: 0.12 });
      window.__lenis = lenis as unknown as Window["__lenis"];
    });
    return () => {
      cancelled = true;
      lenis?.destroy();
      delete window.__lenis;
    };
  }, []);
  return null;
}
