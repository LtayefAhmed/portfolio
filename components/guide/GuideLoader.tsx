"use client";

import { useEffect, useState, type ComponentType } from "react";
import { canAnimate } from "@/lib/fx";

// Loads the 3D scene only on desktop, and only once a guide slot scrolls into view,
// so three.js never ships with the first page load.
export function GuideLoader() {
  const [Scene, setScene] = useState<ComponentType | null>(null);

  useEffect(() => {
    if (!canAnimate()) return;
    const slots = document.querySelectorAll("[data-guide-slot]");
    if (!slots.length) return;
    let cancelled = false;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      io.disconnect();
      import("./GuideScene").then((m) => {
        if (!cancelled) setScene(() => m.default);
      });
    });
    slots.forEach((s) => io.observe(s));
    return () => {
      cancelled = true;
      io.disconnect();
    };
  }, []);

  return Scene ? <Scene /> : null;
}
