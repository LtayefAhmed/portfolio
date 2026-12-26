"use client";

import { startTransition, useEffect, useRef, useState } from "react";
import { sound } from "@/lib/sound";

export type Layer = { name: string; items: { name: string; used: { label: string; href: string }[] }[] };

const tone = ["verified", "uncertain", "human", "record"] as const;

// The glass box pulled apart into four slabs. Pick a slab to lift it out, then a skill to see the
// projects that use it.
export function Exploded({ layers, labels }: { layers: Layer[]; labels: { usedIn: string; none: string; pick: string } }) {
  // Each layer opens on its most-used skill, so the panel always shows where something was used.
  const top = (i: number) => [...layers[i].items].sort((a, b) => b.used.length - a.used.length)[0]?.name ?? null;
  const [open, setOpen] = useState(0);
  const [skill, setSkill] = useState<string | null>(() => top(0));
  const layer = layers[open];
  const slabs = useRef<HTMLDivElement>(null);
  // The lift shown while the new layer's list renders is dropped once it has.
  useEffect(() => {
    slabs.current?.querySelectorAll<HTMLElement>("[data-lifting]").forEach((b) => delete b.dataset.lifting);
  }, [open]);
  const picked = layer.items.find((i) => i.name === skill);

  return (
    <div className="exploded">
      <div ref={slabs} className="slabs" role="tablist" aria-label="Layers">
        {layers.map((l, i) => (
          <button
            key={l.name}
            type="button"
            role="tab"
            id={`layer-${i}`}
            aria-selected={open === i}
            aria-controls="layer-panel"
            data-tone={tone[i]}
            style={{ "--i": i } as React.CSSProperties}
            className="slab"
            onClick={(e) => {
              sound.play("tick");
              // The slab lifts in this frame; the panel's list for the new layer follows.
              if (i !== open) e.currentTarget.dataset.lifting = "";
              startTransition(() => {
                setOpen(i);
                setSkill(top(i));
              });
            }}
          >
            <span className="slab-face" aria-hidden="true" />
            <span className="slab-name">{l.name}</span>
            <span className="slab-count">{l.items.length}</span>
          </button>
        ))}
      </div>
      <div id="layer-panel" role="tabpanel" aria-labelledby={`layer-${open}`} className="layer-panel" data-tone={tone[open]}>
        <h3 className="layer-title">{layer.name}</h3>
        <ul className="skill-list">
          {layer.items.map((s) => (
            <li key={s.name}>
              <button type="button" aria-pressed={skill === s.name} onClick={() => {
                sound.play("tick");
                setSkill(skill === s.name ? null : s.name);
              }} data-used={s.used.length > 0}>
                {s.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="used" aria-live="polite">
          {picked ? (
            picked.used.length ? (
              <>
                <p className="used-label">
                  {labels.usedIn} {picked.name}
                </p>
                <ul className="used-list">
                  {picked.used.map((u) => (
                    <li key={u.label}>
                      <a href={u.href}>{u.label}</a>
                    </li>
                  ))}
                </ul>
              </>
            ) : (
              <p className="text-muted">{labels.none}</p>
            )
          ) : (
            <p className="text-muted">{labels.pick}</p>
          )}
        </div>
      </div>
    </div>
  );
}
