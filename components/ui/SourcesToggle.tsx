"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { afterPaint } from "@/lib/frame";

// The source list stays folded until someone asks for it, or follows a source marker to it. Opening
// it lays out twenty entries; the marker turns at once and the list opens right after that paint.
export function SourcesToggle({ count, label, children }: { count: number; label: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const open = () => {
      if (location.hash.startsWith("#src-") && ref.current) ref.current.open = true;
    };
    open();
    window.addEventListener("hashchange", open);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest?.('a[href^="#src-"]');
      if (a && ref.current) ref.current.open = true;
    };
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener("hashchange", open);
      document.removeEventListener("click", onClick, true);
    };
  }, []);
  return (
    <details ref={ref} className="sources">
      <summary
        onClick={(e) => {
          const d = ref.current;
          if (!d) return;
          e.preventDefault();
          const next = !d.open;
          d.dataset.turning = next ? "open" : "closed";
          afterPaint(() => {
            d.open = next;
            delete d.dataset.turning;
          });
        }}
      >
        {label} ({count})
      </summary>
      {children}
    </details>
  );
}
