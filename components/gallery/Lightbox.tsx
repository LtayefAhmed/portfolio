"use client";

import { useCallback, useEffect, useRef } from "react";
import { sound } from "@/lib/sound";

export type Photo = { src: string; alt: string };
export type LightboxLabels = { close: string; prev: string; next: string; of: string };

// One photo at a time, large, over a blurred page. Arrows and the arrow keys step through the
// event's photos; Esc, the close button or a click outside the photo closes it.
export function Lightbox({
  photos,
  index,
  onIndex,
  onClose,
  labels,
}: {
  photos: Photo[];
  index: number | null;
  onIndex: (i: number) => void;
  onClose: () => void;
  labels: LightboxLabels;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const n = photos.length;
  const step = useCallback(
    (d: number) => {
      if (index === null) return;
      sound.play("tick");
      onIndex((index + d + n) % n);
    },
    [index, n, onIndex],
  );

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    if (index !== null && !dlg.open) {
      dlg.showModal();
      sound.play("pop");
      window.__lenis?.stop();
      document.documentElement.dataset.lightbox = "open";
    } else if (index === null && dlg.open) dlg.close();
  }, [index]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const closed = () => {
      sound.play("close");
      window.__lenis?.start();
      delete document.documentElement.dataset.lightbox;
      onClose();
    };
    dlg.addEventListener("close", closed);
    return () => dlg.removeEventListener("close", closed);
  }, [onClose]);

  const p = index !== null ? photos[index] : null;
  return (
    <dialog
      ref={ref}
      className="lightbox"
      aria-label={p?.alt}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") step(1);
        if (e.key === "ArrowLeft") step(-1);
      }}
    >
      {p && (
        <figure className="lightbox-figure" key={p.src}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={p.src} alt={p.alt} className="lightbox-img" />
          <figcaption className="lightbox-caption">
            <span>{p.alt}</span>
            {n > 1 && (
              <span className="lightbox-count">
                {index! + 1} {labels.of} {n}
              </span>
            )}
          </figcaption>
        </figure>
      )}
      <button type="button" className="lightbox-btn lightbox-close" aria-label={labels.close} onClick={() => ref.current?.close()}>
        <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M3 3l10 10M13 3L3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
      </button>
      {n > 1 && (
        <>
          <button type="button" className="lightbox-btn lightbox-prev" aria-label={labels.prev} onClick={() => step(-1)}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M10 3L5 8l5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
          <button type="button" className="lightbox-btn lightbox-next" aria-label={labels.next} onClick={() => step(1)}>
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><path d="M6 3l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </button>
        </>
      )}
    </dialog>
  );
}
