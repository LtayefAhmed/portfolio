"use client";

import { useEffect, useRef, type ComponentProps } from "react";

declare global {
  interface Window {
    __lenis?: { scrollTo: (target: number, opts?: { duration?: number; immediate?: boolean }) => void; stop: () => void; start: () => void };
  }
}

// A section whose card track moves sideways while the page scrolls down. The part marked
// .rail-sticky stays pinned; the section grows by exactly the track's overflow, so one pixel of
// vertical scroll moves the cards one pixel. Only with a mouse on a wide screen, without reduced
// motion, and only if the pinned part fits on the screen; otherwise the track scrolls natively.
export function RailSection({ children, ...props }: ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const sec = ref.current;
    const sticky = sec?.querySelector<HTMLElement>(".rail-sticky");
    const track = sec?.querySelector<HTMLElement>("[data-rail-track]");
    if (!sec || !sticky || !track) return;
    const mq = window.matchMedia("(min-width: 900px) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let on = false, max = 0, raf = 0;

    const update = () => {
      if (!on) return;
      const p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / max));
      track.scrollLeft = p * max;
    };
    const measure = () => {
      on = false;
      delete sec.dataset.rail;
      delete track.dataset.rail;
      sec.style.height = "";
      if (!mq.matches) return;
      max = track.scrollWidth - track.clientWidth;
      if (max < 40 || sticky.offsetHeight > window.innerHeight) return;
      on = true;
      sec.dataset.rail = "on";
      track.dataset.rail = "on";
      sec.style.height = `${window.innerHeight + max}px`;
      update();
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(track);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    mq.addEventListener("change", measure);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      mq.removeEventListener("change", measure);
      sec.style.height = "";
    };
  }, []);

  return (
    <section ref={ref} {...props}>
      {children}
    </section>
  );
}

// In rail mode, moving the track means scrolling the page to the matching point.
export function railScrollTo(track: HTMLElement, left: number): boolean {
  if (track.dataset.rail !== "on") return false;
  const sec = track.closest("section");
  if (!sec) return false;
  const y = sec.getBoundingClientRect().top + window.scrollY + left;
  if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.9 });
  else window.scrollTo({ top: y, behavior: "smooth" });
  return true;
}
