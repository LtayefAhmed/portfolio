"use client";

import { useEffect } from "react";
import { canAnimate } from "@/lib/fx";

// The photo and the name move by different small amounts with the pointer, so the hero has depth.
export function HeroParallax() {
  useEffect(() => {
    if (!canAnimate()) return;
    const hero = document.getElementById("hero");
    if (!hero) return;
    let raf = 0, x = 0, y = 0;
    const onMove = (e: PointerEvent) => {
      x = e.clientX / window.innerWidth - 0.5;
      y = e.clientY / window.innerHeight - 0.5;
      if (!raf)
        raf = requestAnimationFrame(() => {
          raf = 0;
          hero.style.setProperty("--px", x.toFixed(3));
          hero.style.setProperty("--py", y.toFixed(3));
        });
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}
