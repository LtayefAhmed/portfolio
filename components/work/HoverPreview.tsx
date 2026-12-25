"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ComponentType } from "react";
import Image from "next/image";
import { canAnimate } from "@/lib/fx";

const noop = () => () => {};

// Desktop only: while the pointer is over a project row, a preview of that project follows it.
// Projects without a screenshot show their diagram, which is fetched only when the preview is enabled.
export function HoverPreview({ listId, items }: { listId: string; items: { slug: string; image?: string }[] }) {
  const enabled = useSyncExternalStore(noop, canAnimate, () => false);
  const [active, setActive] = useState<string | null>(null);
  const [Diagram, setDiagram] = useState<ComponentType<{ slug: string }> | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!enabled) return;
    let cancelled = false;
    import("./PreviewDiagram").then((m) => {
      if (!cancelled) setDiagram(() => m.PreviewDiagram);
    });
    return () => {
      cancelled = true;
    };
  }, [enabled]);

  useEffect(() => {
    if (!enabled) return;
    const list = document.getElementById(listId);
    if (!list) return;
    const target = { x: 0, y: 0 };
    const pos = { x: 0, y: 0 };
    let frame = 0;
    let placed = false;

    const tick = () => {
      pos.x += (target.x - pos.x) * 0.18;
      pos.y += (target.y - pos.y) * 0.18;
      if (box.current) box.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      frame = Math.abs(target.x - pos.x) + Math.abs(target.y - pos.y) > 0.5 ? requestAnimationFrame(tick) : 0;
    };

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX + 28;
      target.y = e.clientY - 110;
      if (!placed) {
        pos.x = target.x;
        pos.y = target.y;
        placed = true;
      }
      if (!frame) frame = requestAnimationFrame(tick);
      const row = (e.target as HTMLElement).closest<HTMLElement>("[data-slug]");
      setActive(row?.dataset.slug ?? null);
    };
    const onLeave = () => {
      setActive(null);
      placed = false;
    };

    list.addEventListener("pointermove", onMove);
    list.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      list.removeEventListener("pointermove", onMove);
      list.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled, listId]);

  if (!enabled) return null;

  return (
    <div ref={box} aria-hidden="true" className="pointer-events-none fixed top-0 left-0 z-40">
      <div
        className={`relative aspect-[2/1] w-[400px] overflow-hidden border border-line bg-ink shadow-2xl transition-[opacity,scale] duration-[240ms] ease-out-expo ${
          active ? "scale-100 opacity-100" : "scale-90 opacity-0"
        }`}
      >
        {items.map((item) => (
          <div
            key={item.slug}
            className={`absolute inset-0 transition-opacity duration-[240ms] ${item.slug === active ? "opacity-100" : "opacity-0"}`}
          >
            {item.image ? (
              <Image src={item.image} alt="" fill sizes="400px" className="object-cover" />
            ) : (
              Diagram && <Diagram slug={item.slug} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
