import Image from "next/image";
import { about, certifications } from "@/content/about";
import type { Dict } from "@/content/i18n/en";
import { SourceChip } from "@/components/ui/SourceChip";


// One chip per issuer; the course names are in the tooltip and for screen readers.
const issuers = [...certifications.reduce((m, c) => m.set(c.issuer, [...(m.get(c.issuer) ?? []), c.name]), new Map<string, string[]>())];

export function About({ d }: { d: Dict }) {
  const t = d.about;
  return (
    <section id="about" aria-labelledby="about-title" className="band band-raised" data-glow="rim">
      <div className="wrap section about">
      <picture className="about-me">
        <source type="image/avif" srcSet="/img/pose-about-900.avif 265w, /img/pose-about-1600.avif 471w" sizes="(min-width: 768px) 180px, 124px" />
        <img src="/img/pose-about-900.webp" srcSet="/img/pose-about-900.webp 265w, /img/pose-about-1600.webp 471w" sizes="(min-width: 768px) 180px, 124px" width={471} height={1600} alt={t.photoAlt} loading="lazy" decoding="async" />
      </picture>
      <div className="about-copy">
        <h2 id="about-title" data-reveal className="h2">
          {t.title}
        </h2>
        {t.lines.map((l) => (
          <p key={l} className="lede">
            {l}
          </p>
        ))}
        <h3 className="mini">{t.languages}</h3>
        <ul className="chips chips-lg">
          {about.languages.map((l) => (
            <li key={l.name}>
              {l.name} <span className="text-muted">{l.level}</span>
            </li>
          ))}
        </ul>
        <h3 className="mini">
          {t.certifications}
          <SourceChip id="certs" />
        </h3>
        <ul className="chips">
          {issuers.map(([issuer, list]) => (
            <li key={issuer} title={list.join("; ")}>
              {issuer}
              {list.length > 1 && <span className="text-muted"> ×{list.length}</span>}
              <span className="sr-only">: {list.join("; ")}</span>
            </li>
          ))}
        </ul>
      </div>
      <figure className="about-snap">
        <div className="about-snap-img">
          <Image src="/img/ieeextreme.webp" alt={t.snap.alt} fill sizes="(min-width: 768px) 230px, 60vw" className="object-cover" />
        </div>
        <figcaption>{t.snap.caption}</figcaption>
      </figure>
      </div>
    </section>
  );
}
