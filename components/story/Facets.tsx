"use client";

import { useEffect, useRef, useState } from "react";
import { facet, type FacetState } from "@/components/glass/facet";

type Rule = { state: FacetState; title: string; example: string; seen: { slug: string; title: string }[] };
type Beam = { x1: number; y1: number; x2: number; y2: number; w: number; h: number; state: FacetState; n: number };

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

// The four rules around the opened cube. Hovering, focusing or tapping a card tilts it toward the
// pointer, lifts it, shows a real example and sends a beam of its colour to the cube, which turns to
// face it. With reduced motion: no tilt and no beam, only the glow and the example.
export function Facets({ rules, seen, and }: { rules: Rule[]; seen: string; and: string }) {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState<number | null>(null);
  const [beam, setBeam] = useState<Beam | null>(null);
  const still = useRef(true);
  const touch = useRef(false);
  const beams = useRef(0);

  useEffect(() => {
    still.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }, []);

  // Where the active card sits from the cube, for the cube and for the beam. Measured again while
  // the card grows to show its example.
  useEffect(() => {
    const ol = list.current;
    const box = ol?.parentElement;
    const cube = box?.querySelector<HTMLElement>("[data-glass]");
    if (active === null || !ol || !box || !cube) {
      facet.on = null;
      setBeam(null);
      return;
    }
    const card = ol.children[active] as HTMLElement;
    const state = rules[active].state;
    const n = ++beams.current;
    const measure = () => {
      const b = box.getBoundingClientRect(), c = cube.getBoundingClientRect(), r = card.getBoundingClientRect();
      const ox = c.left + c.width / 2, oy = c.top + c.height / 2;
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      facet.on = { state, dx: clamp((cx - ox) / (c.width * 0.75)), dy: clamp((cy - oy) / (c.width * 0.75)) };
      if (still.current) return;
      // From the card's edge that faces the cube to the glass around the cube's centre.
      // Stacked cards (phones): a card with another card above it sends its beam up the gap
      // between the columns, from its inner corner.
      const beside = r.right < c.left + c.width * 0.2 || r.left > c.right - c.width * 0.2;
      const below = [...ol.children].some((o) => {
        const q = o.getBoundingClientRect();
        return o !== card && q.bottom <= r.top + 1 && q.right > r.left && q.left < r.right;
      });
      const x1 = beside || below ? (cx < ox ? r.right : r.left) : cx;
      const y1 = beside ? cy : below ? r.top + 12 : cy > oy ? r.top : r.bottom;
      const len = Math.hypot(ox - x1, oy - y1) || 1;
      const stop = Math.min(c.width * 0.2, len * 0.5);
      const x2 = ox - ((ox - x1) / len) * stop, y2 = oy - ((oy - y1) / len) * stop;
      setBeam({ x1: x1 - b.left, y1: y1 - b.top, x2: x2 - b.left, y2: y2 - b.top, w: b.width, h: b.height, state, n });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(card);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [active, rules]);

  useEffect(() => () => void (facet.on = null), []);

  // A tap elsewhere puts the cards back.
  useEffect(() => {
    if (active === null) return;
    const away = (e: PointerEvent) => {
      if (!list.current?.contains(e.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [active]);

  const tilt = (el: HTMLElement, e: React.PointerEvent) => {
    if (still.current || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--ry", `${((0.5 - x) * 12).toFixed(2)}deg`);
    el.style.setProperty("--rx", `${((y - 0.5) * 12).toFixed(2)}deg`);
  };
  const untilt = (el: HTMLElement) => {
    el.style.removeProperty("--ry");
    el.style.removeProperty("--rx");
  };

  return (
    <>
      {beam && (
        <svg key={beam.n} aria-hidden="true" className="facet-beam" data-state={beam.state} width={beam.w} height={beam.h} viewBox={`0 0 ${beam.w} ${beam.h}`}>
          <line className="beam-glow" x1={beam.x1} y1={beam.y1} x2={beam.x2} y2={beam.y2} pathLength={1} />
          <line className="beam-core" x1={beam.x1} y1={beam.y1} x2={beam.x2} y2={beam.y2} pathLength={1} />
          <circle className="beam-end" cx={beam.x2} cy={beam.y2} r={3.5} />
        </svg>
      )}
      <ol ref={list} className="facets">
        {rules.map((r, i) => (
          <li
            key={r.title}
            data-state={r.state}
            data-side={i % 2 ? "right" : "left"}
            data-on={active === i ? "" : undefined}
            className="facet"
            style={{ "--i": i } as React.CSSProperties}
            onPointerDown={(e) => (touch.current = e.pointerType !== "mouse")}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
            onPointerMove={(e) => tilt(e.currentTarget, e)}
            onPointerLeave={(e) => {
              untilt(e.currentTarget);
              if (e.pointerType === "mouse") setActive((a) => (a === i ? null : a));
            }}
            onClick={(e) => {
              // A tap on the card (not on one of its links) shows or hides it, like a hover.
              if (!touch.current || (e.target as HTMLElement).closest("a")) return;
              setActive((a) => (a === i ? null : i));
            }}
            onFocus={() => setActive(i)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setActive((a) => (a === i ? null : a));
            }}
          >
            <span aria-hidden="true" className="facet-light" />
            <h3 className="facet-title">{r.title}</h3>
            <div className="facet-more">
              <p>{r.example}</p>
            </div>
            <p className="facet-seen">
              {seen}{" "}
              {r.seen.map((s, k) => (
                <span key={s.slug}>
                  {k > 0 && ` ${and} `}
                  <a href={`/work/${s.slug}`}>{s.title}</a>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}
