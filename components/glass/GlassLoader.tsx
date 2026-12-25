"use client";

import { useEffect, useRef } from "react";
import { canAnimate } from "@/lib/fx";

// Loads three.js and the glass cube only on desktop, with motion allowed, once the page is idle, so it
// never competes with the first paint. Elsewhere each anchor shows a still of the cube.
export function GlassLoader() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canAnimate() || !document.querySelector("[data-glass]")) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    const go = () =>
      import("./scene").then((m) => {
        if (!cancelled && ref.current) stop = m.start(ref.current);
      });
    const ric = typeof window.requestIdleCallback === "function";
    const idle = ric ? window.requestIdleCallback(go, { timeout: 2500 }) : setTimeout(go, 1200);
    return () => {
      cancelled = true;
      if (ric) window.cancelIdleCallback(idle as number);
      else clearTimeout(idle);
      stop?.();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="glass-canvas" />;
}
