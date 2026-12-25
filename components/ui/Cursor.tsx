"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { canAnimate } from "@/lib/fx";

const noop = () => () => {};
const INTERACTIVE = "a, button, [role='button'], summary, label";
// Places that already answer the pointer in their own way.
const OWN_POINTER = "#hero-name, .xray, #work-list, input, textarea, select";

// Desktop only: a ring trails the system pointer and widens over links and buttons.
// The system pointer stays visible.
export function Cursor() {
  const enabled = useSyncExternalStore(noop, canAnimate, () => false);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    const el = ring.current;
    if (!el) return;
    const target = { x: -100, y: -100 };
    const pos = { x: -100, y: -100 };
    let frame = 0;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.22;
      pos.y += (target.y - pos.y) * 0.22;
      el.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.3 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      target.x = e.clientX;
      target.y = e.clientY;
      if (el.dataset.shown !== "true") {
        pos.x = target.x;
        pos.y = target.y;
        el.dataset.shown = "true";
      }
      const t = e.target as Element | null;
      el.dataset.hover = String(!!t?.closest(INTERACTIVE));
      el.dataset.hidden = String(!!t?.closest(OWN_POINTER));
      if (!frame) frame = requestAnimationFrame(tick);
    };
    const onLeave = () => {
      el.dataset.shown = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div ref={ring} className="cursor-ring" aria-hidden="true">
      <span />
    </div>
  );
}
