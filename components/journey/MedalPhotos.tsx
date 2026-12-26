"use client";

import Image from "next/image";
import { useCallback, useState } from "react";
import { Lightbox, type LightboxLabels, type Photo } from "@/components/gallery/Lightbox";
import { sound } from "@/lib/sound";

// Every photo on a Journey card. The event's other photos fan out over the main one on hover, or
// with the "+N" button; clicking any of them opens it large in the lightbox. Any card added to
// Journey later gets the same behaviour by passing its photos here.
export function CardPhotos({
  main,
  more = [],
  className = "medal-photo",
  sizes = "(min-width: 768px) 300px, 70vw",
  fanLabel,
  open: openLabel,
  labels,
}: {
  main: Photo;
  more?: Photo[];
  className?: string;
  sizes?: string;
  fanLabel?: string;
  open: string;
  labels: LightboxLabels;
}) {
  const [fan, setFan] = useState(false);
  const [shown, setShown] = useState<number | null>(null);
  const all = [main, ...more];
  const close = useCallback(() => setShown(null), []);
  return (
    <div
      className={className}
      data-open={fan || undefined}
      data-fan={more.length || undefined}
      onPointerEnter={(e) => e.pointerType === "mouse" && more.length > 0 && sound.play("shuffle")}
    >
      <button type="button" className="photo-open" aria-label={`${openLabel}: ${main.alt}`} onClick={() => setShown(0)}>
        <Image src={main.src} alt="" fill sizes={sizes} className="medal-main object-cover" />
      </button>
      {more.length > 0 && (
        <>
          <ul className="fan">
            {more.map((p, i) => (
              <li key={p.src} className="fan-item" style={{ "--i": i, "--n": more.length } as React.CSSProperties}>
                <button type="button" className="photo-open" tabIndex={fan ? 0 : -1} aria-label={`${openLabel}: ${p.alt}`} onClick={() => setShown(i + 1)}>
                  <Image src={p.src} alt="" fill sizes="160px" className="object-cover" loading="lazy" />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="fan-btn" aria-expanded={fan} aria-label={fanLabel} onClick={() => {
            sound.play("shuffle");
            setFan((o) => !o);
          }}>
            <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true">
              <rect x="1.5" y="4" width="9" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M5 2h8.5v10" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            +{more.length}
          </button>
        </>
      )}
      <Lightbox photos={all} index={shown} onIndex={setShown} onClose={close} labels={labels} />
    </div>
  );
}
