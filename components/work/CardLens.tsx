"use client";

import { useRef, useState, type ReactNode } from "react";

// The screen sits on top of its architecture diagram. With a mouse a lens shows the diagram under the
// pointer; anywhere, the button swaps the whole view.
export function CardLens({ surface, inside, hint, hintTouch, close }: { surface: ReactNode; inside: ReactNode; hint: string; hintTouch: string; close: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || open) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - r.left}px`);
    el.style.setProperty("--my", `${e.clientY - r.top}px`);
    el.dataset.lens = "on";
  };

  return (
    <div
      ref={ref}
      data-lens="off"
      data-open={open}
      onPointerMove={move}
      onPointerLeave={() => ref.current && (ref.current.dataset.lens = "off")}
      className="xray card-media"
    >
      <div className="xray-inside card-inside">{inside}</div>
      <div className="xray-surface absolute inset-0">{surface}</div>
      <button type="button" aria-pressed={open} onClick={() => setOpen((v) => !v)} className="lens-chip">
        <span aria-hidden="true" className="lens-dot" />
        <span className="hidden [@media(pointer:fine)]:inline">{open ? close : hint}</span>
        <span className="[@media(pointer:fine)]:hidden">{open ? close : hintTouch}</span>
      </button>
    </div>
  );
}
