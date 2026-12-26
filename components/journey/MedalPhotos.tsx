"use client";

import Image from "next/image";
import { useState } from "react";

type Photo = { src: string; alt: string };

// A result card's main photo. Its other photos from the same event fan out over it on hover,
// or when the "+N" button is pressed (touch and keyboard).
export function MedalPhotos({ main, more, label }: { main: Photo; more: Photo[]; label: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="medal-photo" data-open={open || undefined} data-fan={more.length || undefined}>
      <Image src={main.src} alt={main.alt} fill sizes="(min-width: 768px) 300px, 70vw" className="medal-main object-cover" />
      {more.length > 0 && (
        <>
          <ul className="fan" aria-hidden={!open}>
            {more.map((p, i) => (
              <li key={p.src} className="fan-item" style={{ "--i": i, "--n": more.length } as React.CSSProperties}>
                <Image src={p.src} alt={open ? p.alt : ""} fill sizes="140px" className="object-cover" loading="lazy" />
              </li>
            ))}
          </ul>
          <button type="button" className="fan-btn" aria-expanded={open} aria-label={label} onClick={() => setOpen((o) => !o)}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <rect x="1.5" y="4" width="9" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 2h8.5v10" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            +{more.length}
          </button>
        </>
      )}
    </div>
  );
}
