"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { SoundToggle } from "@/components/ui/SoundToggle";
import { site } from "@/lib/site";
import type { Dict } from "@/content/i18n/en";
import { afterPaint } from "@/lib/frame";

// A glass pill with the sections. The lit diamond (the "lamp") slides under the section in view.
// The home diamond doubles as "back to the top": it fills as you read. Below 900 px the sections,
// language, sound and theme move into a menu panel; the diamond, Menu and CV stay visible.
export function PillNav({ d }: { d: Dict }) {
  const t = d.nav;
  const base = d.lang === "fr" ? "/fr" : "/";
  const [active, setActive] = useState<string>("hero");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const pill = useRef<HTMLElement>(null);
  const lamp = useRef<HTMLSpanElement>(null);
  const home = useRef<HTMLAnchorElement>(null);
  const menuBtn = useRef<HTMLButtonElement>(null);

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

  // Reading progress, shown as the home diamond filling up.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      home.current?.style.setProperty("--p", (max > 0 ? Math.min(1, window.scrollY / max) : 0).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  useLayoutEffect(() => {
    const place = () => {
      const a = pill.current?.querySelector<HTMLElement>(`[data-id="${active}"]`);
      const l = lamp.current;
      if (!a || !l) return;
      l.style.transform = `translateX(${a.offsetLeft}px)`;
      l.style.width = `${a.offsetWidth}px`;
    };
    place();
    window.addEventListener("resize", place);
    return () => window.removeEventListener("resize", place);
  }, [active]);

  // The menu closes on Escape, on a click outside it, and when a section is chosen.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      menuBtn.current?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  // A jump to a section draws a whole new part of the page, which takes a while on a slow phone.
  // Without the smooth-scroll library (touch, reduced motion), the tap first closes the menu or
  // lights the link, and the scroll starts right after that paint. With it, it handles anchors.
  const jump = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setOpen(false);
    if (window.__lenis || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    const href = e.currentTarget.href;
    afterPaint(() => {
      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      target.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
      if (location.href !== href) history.pushState(null, "", href);
    });
  };

  const cv = d.lang === "fr" ? site.cv.fr : site.cv.en;
  const lang = (
    <a href={t.switch.href} hrefLang={t.switch.lang} lang={t.switch.lang} aria-label={t.switch.label} className="pill-round pill-lang">
      {t.switch.short}
    </a>
  );

  return (
    <header ref={header} className="pill-nav" data-open={open || undefined}>
      <nav ref={pill} aria-label={t.label} className="pill">
        <span ref={lamp} aria-hidden="true" className="pill-lamp" />
        <a ref={home} href={`${base}#hero`} data-id="hero" aria-label={t.home} aria-current={active === "hero" ? "true" : undefined} className="pill-home" onClick={(e) => jump(e, "hero")}>
          <span aria-hidden="true" className="glyph">
            <span className="glyph-fill" />
          </span>
        </a>
        {t.items.map((i) => (
          <a key={i.id} href={`${base}#${i.id}`} data-id={i.id} aria-current={active === i.id ? "true" : undefined} className="pill-link" onClick={(e) => jump(e, i.id)}>
            {i.label}
          </a>
        ))}
      </nav>
      <div className="pill-side">
        <div className="pill-tools">
          {lang}
          <SoundToggle on={t.sound.on} off={t.sound.off} />
          <ThemeToggle light={t.theme.light} dark={t.theme.dark} />
        </div>
        <button
          ref={menuBtn}
          type="button"
          className="pill-menu"
          aria-expanded={open}
          aria-controls="site-menu"
          aria-label={open ? t.menu.close : t.menu.open}
          onClick={() => setOpen((o) => !o)}
        >
          <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
            {open ? (
              <path d="M5 5l10 10M15 5L5 15" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            ) : (
              <path d="M3.5 6.5h13M3.5 13.5h13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            )}
          </svg>
          <span>{t.menu.label}</span>
        </button>
        <a href={cv} download className="pill-cv" aria-label={t.cvLabel}>
          {t.cv}
        </a>
      </div>
      {/* Always laid out, only shown or hidden: opening it then repaints the panel without laying
          out the page again, which on a slow phone took longer than the tap itself. */}
      <div id="site-menu" className="menu-panel" data-open={open || undefined} inert={!open} aria-hidden={!open}>
        <ul>
          {t.items.map((i) => (
            <li key={i.id}>
              <a href={`${base}#${i.id}`} aria-current={active === i.id ? "true" : undefined} onClick={(e) => jump(e, i.id)}>
                {i.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="menu-tools">
          {lang}
          <SoundToggle on={t.sound.on} off={t.sound.off} />
          <ThemeToggle light={t.theme.light} dark={t.theme.dark} />
        </div>
      </div>
    </header>
  );
}
