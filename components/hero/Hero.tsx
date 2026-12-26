import { site } from "@/lib/site";
import type { Dict } from "@/content/i18n/en";
import { GlassAnchor } from "@/components/glass/GlassAnchor";
import { HeroParallax } from "./HeroParallax";
import { NameMask } from "./NameMask";


// Back to front: the light, the two lines of the name, the glass cube (drawn by the shared canvas over
// the letters), the photo, then the text. The big name is decoration; the readable name is the h1.
export function Hero({ d }: { d: Dict }) {
  const t = d.hero;
  return (
    <section id="hero" data-glass-hero aria-labelledby="hero-name" className="hero">
      <div aria-hidden="true" className="hero-light hero-light-me" data-light="0.13,0.85" />
      <div aria-hidden="true" className="hero-light hero-light-cube" data-light="0.22,0.9" />
      <div aria-hidden="true" className="hero-name">
        <div data-name-line className="hero-l1">
          <span>AHMED</span>
        </div>
        <div data-name-line className="hero-l2">
          <span>LTAYEF</span>
        </div>
      </div>
      <GlassAnchor mode="hero" className="hero-cube" />
      <picture>
        <source type="image/avif" srcSet="/img/pose-hero-900.avif 341w, /img/pose-hero-1600.avif 607w" sizes="(min-width: 768px) calc(38svh - 48px), 140px" />
        <img
          src="/img/pose-hero-1600.webp"
          srcSet="/img/pose-hero-900.webp 341w, /img/pose-hero-1600.webp 607w"
          sizes="(min-width: 768px) calc(38svh - 48px), 140px"
          width={607}
          height={1600}
          alt={t.photoAlt}
          fetchPriority="high"
          className="hero-me"
        />
      </picture>
      <div className="hero-copy">
        <div className="hero-intro">
          <p className="status">
            <span aria-hidden="true" />
            {t.status}
          </p>
          <h1 id="hero-name" className="hero-who">
            {site.name}
          </h1>
          <p className="hero-tag">{t.tagline}</p>
        </div>
        <div className="hero-act">
          <p className="hero-role">{t.role}</p>
          <div className="hero-ctas">
          <a href="#work" className="btn btn-solid">
            {t.work}
          </a>
          <a href={d.lang === "fr" ? site.cv.fr : site.cv.en} download className="btn btn-line">
            {t.cv}
          </a>
          </div>
        </div>
      </div>
      <a href="#how" className="hero-cue">
        <span aria-hidden="true" />
        {t.cue}
      </a>
      <HeroParallax />
      <NameMask />
    </section>
  );
}
