"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { railScrollTo } from "@/components/ui/RailSection";
import { sound } from "@/lib/sound";
import { afterPaint } from "@/lib/frame";

// A horizontal track of cards: native scroll with snap (so touch, trackpad and keyboard all work),
// plus buttons, arrow keys and mouse drag.
export function Carousel({
  children,
  count,
  labels,
  label,
  trackClassName = "carousel-track",
}: {
  children: ReactNode;
  count: number;
  labels: { prev: string; next: string; of: string };
  label: string;
  trackClassName?: string;
}) {
  const track = useRef<HTMLOListElement>(null);
  const [index, setIndex] = useState(0);

  const go = (step: number) => {
    const el = track.current;
    if (!el) return;
    sound.play("tick");
    const cards = [...el.children] as HTMLElement[];
    const base = cards[0].offsetLeft;
    const left = el.scrollLeft;
    let cur = 0, best = Infinity;
    cards.forEach((c, k) => {
      const d = Math.abs(c.offsetLeft - base - left);
      if (d < best) {
        best = d;
        cur = k;
      }
    });
    const next = Math.max(0, Math.min(cards.length - 1, cur + step));
    const target = Math.min(cards[next].offsetLeft - base, el.scrollWidth - el.clientWidth);
    // The next card is drawn as it slides in; starting the slide after the tap's own paint keeps
    // the arrow answering at once on a slow phone.
    afterPaint(() => {
      if (railScrollTo(el, target)) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollTo({ left: cards[next].offsetLeft - base, behavior: reduce ? "auto" : "smooth" });
    });
  };

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const onScroll = () => {
      const cards = [...el.children] as HTMLElement[];
      const left = el.scrollLeft + 1;
      let i = 0;
      cards.forEach((c, k) => {
        if (c.offsetLeft - cards[0].offsetLeft <= left) i = k;
      });
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) i = cards.length - 1;
      setIndex(i);
    };
    el.addEventListener("scroll", onScroll, { passive: true });

    // Drag to scroll with a mouse; touch already scrolls natively.
    let down = false, startX = 0, startLeft = 0, moved = false;
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || el.dataset.rail === "on" || (e.target as HTMLElement).closest("a,button")) return;
      down = true;
      moved = false;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      el.dataset.drag = "true";
    };
    const onMove = (e: PointerEvent) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (Math.abs(dx) > 4) moved = true;
      el.scrollLeft = startLeft - dx;
    };
    const onUp = () => {
      if (!down) return;
      down = false;
      delete el.dataset.drag;
      if (moved) go(0);
    };
    el.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    return () => {
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <div className="carousel">
      <ol
        ref={track}
        className={`swipe ${trackClassName}`}
        data-rail-track=""
        tabIndex={0}
        aria-label={label}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") {
            e.preventDefault();
            go(1);
          } else if (e.key === "ArrowLeft") {
            e.preventDefault();
            go(-1);
          }
        }}
      >
        {children}
      </ol>
      <div className="carousel-bar">
        <p className="carousel-count" aria-live="polite">
          {index + 1} {labels.of} {count}
        </p>
        <div className="carousel-dots" aria-hidden="true">
          {Array.from({ length: count }, (_, i) => (
            <span key={i} data-on={i === index} />
          ))}
        </div>
        <div className="carousel-buttons">
          <button type="button" onClick={() => go(-1)} disabled={index === 0} aria-label={labels.prev} className="pill-round">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M12 4l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
          <button type="button" onClick={() => go(1)} disabled={index === count - 1} aria-label={labels.next} className="pill-round">
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><path d="M8 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
          </button>
        </div>
      </div>
    </div>
  );
}
