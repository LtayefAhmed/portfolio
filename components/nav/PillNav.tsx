"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { site } from "@/lib/site";
import type { Dict } from "@/content/i18n/en";


// A glass pill with the sections. The lit diamond (the "lamp") slides under the section in view.
// On phones the pill moves to the bottom of the screen, where a thumb reaches it.
export function PillNav({ d }: { d: Dict }) {
  const t = d.nav;
  const base = d.lang === "fr" ? "/fr" : "/";
  const [active, setActive] = useState<string>("hero");
  const pill = useRef<HTMLElement>(null);
  const lamp = useRef<HTMLSpanElement>(null);

  const sectionIds = t.items.map((i) => i.id).join(" ");

  useEffect(() => {
    const ids = ["hero", ...sectionIds.split(" ")];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [sectionIds]);

  useLayoutEffect(() => {
    const place = () => {
      const a = pill.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      const l = lamp.current;
      if (!a || !l) return;
      l.style.transform = `translateX(${a.offsetLeft}px)`;
      l.style.width = `${a.offsetWidth}px`;
      a.scrollIntoView?.({ block: "nearest", inline: "nearest" });
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  return (
    <header className="pill-nav">
      <nav ref={pill} aria-label={t.label} className="pill">
        <span ref={lamp} aria-hidden="true" className="pill-lamp" />
        <a href={`${base}#hero`} data-id="hero" aria-label={t.home} aria-current={active === "hero" ? "true" : undefined} className="pill-home">
          <span aria-hidden="true" className="glyph" />
        </a>
        {t.items.map((i) => (
          <a key={i.id} href={`${base}#${i.id}`} data-id={i.id} aria-current={active === i.id ? "true" : undefined}>
            {i.label}
          </a>
        ))}
      </nav>
      <div className="pill-side">
        <a href={t.switch.href} hrefLang={t.switch.lang} lang={t.switch.lang} aria-label={t.switch.label} className="pill-round pill-lang">
          {t.switch.short}
        </a>
        <SoundToggle on={t.sound.on} off={t.sound.off} />
        <ThemeToggle light={t.theme.light} dark={t.theme.dark} />
        <a href={d.lang === "fr" ? site.cv.fr : site.cv.en} download className="pill-cv" aria-label={t.cvLabel}>
          {t.cv}
        </a>
      </div>
    </header>
  );
}
