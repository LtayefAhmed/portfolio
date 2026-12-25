"use client";

import { useRef, useState, type ReactNode } from "react";

// The screenshot sits on top of its architecture diagram. On desktop a lens follows the pointer
// and shows the diagram underneath. Everywhere, a button switches the whole view.
export function XRayFrame({ surface, inside, label }: { surface: ReactNode; inside: ReactNode; label: string }) {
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

  const leave = () => {
    if (ref.current) ref.current.dataset.lens = "off";
  };

  return (
    <figure className="mt-14">
      <div
        ref={ref}
        data-lens="off"
        data-open={open}
        onPointerMove={move}
        onPointerLeave={leave}
        className="xray relative overflow-hidden border border-line"
      >
        <div className="xray-inside">{inside}</div>
        <div className="xray-surface absolute inset-0">{surface}</div>
      </div>
      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-3 font-display text-sm text-muted">
        <span>{open ? `${label}, architecture` : `${label}. Move the pointer over the image to see its architecture.`}</span>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-pressed={open}
          className="border border-line px-3 py-1.5 text-text transition-colors duration-[120ms] hover:border-text"
        >
          {open ? "Show the screen" : "Show the architecture"}
        </button>
      </figcaption>
    </figure>
  );
}
