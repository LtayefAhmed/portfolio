"use client";

import { useEffect } from "react";
import { canAnimate } from "@/lib/fx";

// Loads the hero effects after the page is interactive, on desktop only.
// On touch devices or with reduced motion the hero stays a static heading.
export function HeroFx() {
  useEffect(() => {
    if (!canAnimate()) return;
    const hero = document.getElementById("hero");
    const name = document.getElementById("hero-name");
    if (!hero || !name) return;

    const cleanups: (() => void)[] = [];
    let cancelled = false;
    document.documentElement.classList.add("fx");

    Promise.all([import("./elastic"), import("./particles"), import("./intro")]).then(
      ([elastic, particles, intro]) => {
        if (cancelled) return;
        cleanups.push(elastic.attach(name));
        cleanups.push(particles.attach(hero, name));
        cleanups.push(intro.play(hero, name));
      },
    );

    return () => {
      cancelled = true;
      cleanups.forEach((fn) => fn());
      document.documentElement.classList.remove("fx");
    };
  }, []);

  return null;
}
