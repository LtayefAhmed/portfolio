"use client";

import { useEffect, useRef } from "react";
import { en } from "@/content/i18n/en";

// A small glass diamond that fills as you read and flips you back to the top.
export function BackToTop() {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      el.style.setProperty("--p", p.toFixed(3));
      el.dataset.shown = window.scrollY > window.innerHeight * 0.8 ? "true" : "false";
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      ref={ref}
      type="button"
      data-shown="false"
      aria-label={en.nav.top}
      className="to-top"
      onClick={() => {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        ref.current?.classList.add("flip");
        window.setTimeout(() => ref.current?.classList.remove("flip"), 600);
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      }}
    >
      <span aria-hidden="true" className="to-top-cube">
        <span className="to-top-fill" />
      </span>
    </button>
  );
}
