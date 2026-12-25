"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The source list stays folded until someone asks for it, or follows a source marker to it.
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
      <summary>
        {label} ({count})
      </summary>
      {children}
    </details>
  );
}
