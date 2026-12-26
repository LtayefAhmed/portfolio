"use client";

import { useSyncExternalStore } from "react";
import { sound } from "@/lib/sound";
import { afterPaint } from "@/lib/frame";

type Theme = "dark" | "light";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function getTheme(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

// Clean room (light) is the default; Night lab (dark) is the alternative.
export function ThemeToggle({ light, dark }: { light: string; dark: string }) {
  const theme = useSyncExternalStore<Theme>(subscribe, getTheme, () => "light");
  const next: Theme = theme === "dark" ? "light" : "dark";

  return (
    <button
      type="button"
      onClick={(e) => {
        // The icon turns at once; the page's colours change right after that paint, since
        // restyling the whole page takes a while on a slow phone.
        const b = e.currentTarget;
        b.dataset.turn = b.dataset.turn === "1" ? "0" : "1";
        sound.play("toggle");
        afterPaint(() => {
          document.documentElement.dataset.theme = next;
          try {
            localStorage.setItem("theme", next);
          } catch {}
        });
      }}
      aria-label={next === "light" ? light : dark}
      className="pill-round theme-toggle"
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <circle cx="10" cy="10" r="7" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M10 3a7 7 0 0 1 0 14z" fill="currentColor" />
      </svg>
    </button>
  );
}
