"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type KeyboardEvent, type ReactNode } from "react";
import { canAnimate } from "@/lib/fx";

const noop = () => () => {};

// On desktop the result cards turn on a drum, one card at a time, with buttons and arrow keys.
// On phones and with reduced motion they stay a plain list.
export function Rolodex({ labels, children }: { labels: string[]; children: ReactNode }) {
  const on = useSyncExternalStore(noop, canAnimate, () => false);
  const [active, setActive] = useState(0);
  const list = useRef<HTMLUListElement>(null);
  const n = labels.length;

  useEffect(() => {
    const items = Array.from(list.current?.children ?? []) as HTMLElement[];
    items.forEach((li, i) => {
      if (on) {
        const o = i - active;
        const leaving = o < 0;
        // Cards behind the front one tilt back a little each. A card that has been passed flips down
        // and away below the stack, and only fades once it is out of the way. A card coming back rises
        // from behind the lower edge already opaque, so two cards never show through each other.
        li.style.setProperty("--o", String(o));
        li.style.setProperty("--a", `${leaving ? -78 : o * 10}deg`);
        li.style.setProperty("--op", leaving ? "0" : "1");
        li.style.setProperty("--op-delay", leaving ? "220ms" : "0ms");
        li.style.setProperty("--op-dur", leaving ? "200ms" : "0ms");
        li.style.zIndex = String(20 - Math.abs(o) * 2 + (leaving ? 1 : 0));
        li.inert = i !== active;
        li.setAttribute("aria-roledescription", "slide");
        li.setAttribute("aria-label", `${i + 1} of ${n}`);
      } else {
        ["--o", "--a", "--op", "--op-delay", "--op-dur", "z-index"].forEach((prop) => li.style.removeProperty(prop));
        li.inert = false;
        li.removeAttribute("aria-roledescription");
        li.removeAttribute("aria-label");
      }
    });
  }, [on, active, n]);

  const go = (i: number) => setActive(Math.max(0, Math.min(n - 1, i)));

  const onKey = (e: KeyboardEvent) => {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowDown: active + 1,
      ArrowLeft: active - 1,
      ArrowUp: active - 1,
      Home: 0,
      End: n - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    go(keys[e.key]);
  };

  return (
    <div
      className={on ? "rolodex" : undefined}
      role={on ? "region" : undefined}
      aria-roledescription={on ? "carousel" : undefined}
      aria-label={on ? "Results" : undefined}
      onKeyDown={on ? onKey : undefined}
    >
      <ul ref={list} className="rolodex-list mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {children}
      </ul>
      {on && (
        <div className="mt-8 flex items-center justify-center gap-6 font-display">
          <button type="button" className="rolodex-btn" onClick={() => go(active - 1)} disabled={active === 0}>
            Previous result
          </button>
          <p aria-live="polite" className="min-w-[16rem] text-center text-sm text-muted">
            {active + 1} of {n}: {labels[active]}
          </p>
          <button type="button" className="rolodex-btn" onClick={() => go(active + 1)} disabled={active === n - 1}>
            Next result
          </button>
        </div>
      )}
    </div>
  );
}
