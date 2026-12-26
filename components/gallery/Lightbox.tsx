"use client";

import { useCallback, useEffect, useRef } from "react";
import { sound } from "@/lib/sound";
import { afterPaint } from "@/lib/frame";

export type Photo = { src: string; alt: string };
export type LightboxLabels = { close: string; prev: string; next: string; of: string };

// One photo at a time, large, over a blurred page. Arrows and the arrow keys step through the
// event's photos; Esc, the close button or a click outside the photo closes it. Opening or closing a
// modal restyles the whole page, which is slow on a slow phone: a veil (or a fade) answers the tap
// at once, and the dialog opens or closes right after that paint.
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
  const veil = useRef<HTMLDivElement>(null);
  const n = photos.length;
  const closeSoon = useCallback(() => {
    const dlg = ref.current;
    if (!dlg?.open || "closing" in dlg.dataset) return;
    dlg.dataset.closing = "";
    afterPaint(() => dlg.close());
  }, []);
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
      if (veil.current) veil.current.dataset.on = "";
      sound.play("pop");
      afterPaint(() => {
        if (dlg.open || !dlg.isConnected) return;
        dlg.showModal();
        window.__lenis?.stop();
        document.documentElement.dataset.lightbox = "open";
      });
    } else if (index === null && dlg.open) dlg.close();
  }, [index]);

  useEffect(() => {
    const dlg = ref.current;
    if (!dlg) return;
    const closed = () => {
      delete dlg.dataset.closing;
      if (veil.current) delete veil.current.dataset.on;
      sound.play("close");
      window.__lenis?.start();
      delete document.documentElement.dataset.lightbox;
      onClose();
    };
    // Esc: fade first, close after the paint (as the close button does).
    const cancel = (e: Event) => {
      e.preventDefault();
      closeSoon();
    };
    dlg.addEventListener("close", closed);
    dlg.addEventListener("cancel", cancel);
    return () => {
      dlg.removeEventListener("close", closed);
      dlg.removeEventListener("cancel", cancel);
    };
  }, [onClose, closeSoon]);

  const p = index !== null ? photos[index] : null;
  return (
    <>
      <div ref={veil} aria-hidden="true" className="lightbox-veil" />
      <dialog
        ref={ref}
        className="lightbox"
        aria-label={p?.alt}
        onClick={(e) => e.target === e.currentTarget && closeSoon()}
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
        <button type="button" className="lightbox-btn lightbox-close" aria-label={labels.close} onClick={closeSoon}>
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
    </>
  );
}
