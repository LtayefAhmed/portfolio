"use client";

import { useSyncExternalStore } from "react";
import { sound } from "@/lib/sound";

// Turns the interface sounds on or off. They are off until the visitor turns them on.
export function SoundToggle({ on: onLabel, off: offLabel }: { on: string; off: string }) {
  const on = useSyncExternalStore(sound.subscribe, sound.enabled, () => false);
  return (
    <button
      type="button"
      className="pill-round"
      aria-pressed={on}
      aria-label={on ? offLabel : onLabel}
      onClick={() => {
        if (!on) sound.unlock();
        sound.set(!on);
        if (!on) setTimeout(() => sound.play("toggle"), 30);
      }}
    >
      <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
        <path d="M3 8h3l4-3.5v11L6 12H3z" fill="currentColor" />
        {on ? (
          <path d="M13 7.2a4 4 0 0 1 0 5.6M15.3 5a7 7 0 0 1 0 10" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        ) : (
          <path d="M13.5 7.5l5 5M18.5 7.5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        )}
      </svg>
    </button>
  );
}
