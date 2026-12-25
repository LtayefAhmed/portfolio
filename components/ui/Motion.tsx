"use client";

import { useEffect } from "react";

const DURATION = 900;
const ease = (t: number) => 1 - Math.pow(2, -10 * t);

// Counts a number up from zero, keeping its prefix, suffix and decimals. Screen readers get the final
// value only.
function countUp(el: HTMLElement) {
  const text = el.textContent ?? "";
  const m = text.match(/^([^\d]*)(\d[\d,]*(?:\.\d+)?)(.*)$/);
  if (!m) return;
  const [, before, num, after] = m;
  const target = Number(num.replace(/,/g, ""));
  if (!Number.isFinite(target) || target === 0) return;
  const decimals = num.includes(".") ? num.split(".")[1].length : 0;
  const grouped = num.includes(",");
  const format = (v: number) => {
    const s = v.toFixed(decimals);
    return grouped ? Number(s).toLocaleString("en-US", { minimumFractionDigits: decimals }) : s;
  };

  el.textContent = "";
  const sr = document.createElement("span");
  sr.className = "sr-only";
  sr.textContent = text;
  const shown = document.createElement("span");
  shown.setAttribute("aria-hidden", "true");
  shown.className = "tabular-nums";
  el.append(sr, shown);

  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / DURATION);
    shown.textContent = `${before}${format(target * ease(t))}${after}`;
    if (t < 1) requestAnimationFrame(step);
    else shown.textContent = text;
  };
  requestAnimationFrame(step);
}

// Small scroll-linked moments, all skipped with reduced motion:
// section titles wipe in, source markers pulse once, measured numbers count up.
export function Motion() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    root.classList.add("motion");

    const io = new IntersectionObserver(
      (entries) => {
        let chip = 0;
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          io.unobserve(el);
          if (el.hasAttribute("data-reveal")) el.dataset.shown = "true";
          else if (el.classList.contains("source-chip")) {
            el.style.animationDelay = `${chip++ * 80}ms`;
            el.dataset.pulse = "true";
          } else if (el.classList.contains("count")) countUp(el);
        }
      },
      { rootMargin: "0px 0px -12% 0px" },
    );
    document.querySelectorAll("[data-reveal], .source-chip, .count").forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      root.classList.remove("motion");
    };
  }, []);

  return null;
}
