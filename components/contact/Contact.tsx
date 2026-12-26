import { site } from "@/lib/site";
import type { Dict } from "@/content/i18n/en";
import { GlassAnchor } from "@/components/glass/GlassAnchor";
import { CopyEmail } from "./CopyEmail";


export function Contact({ d }: { d: Dict }) {
  const t = d.contact;
  return (
    <section id="contact" aria-labelledby="contact-title" className="band" data-glow="verified">
      <div className="wrap section contact">
      <div className="contact-copy">
        <h2 id="contact-title" data-reveal className="contact-title">
          {t.title}
        </h2>
        <p className="lede">{t.line}</p>
        <div className="mail">
          <a href={`mailto:${site.email}`} className="mail-link">
            {site.email}
          </a>
        </div>
        <div className="contact-actions">
          <CopyEmail email={site.email} label={t.copy} done={t.copied} stamp={t.stamp} />
          <a href={site.cv.en} download className="btn btn-solid">
            {t.cvEn}
          </a>
          <a href={site.cv.fr} download hrefLang="fr" className="btn btn-line">
            {t.cvFr}
          </a>
        </div>
        <ul className="contact-links">
          <li>
            <a href={site.linkedin}>LinkedIn</a>
          </li>
          <li>
            <a href={site.github}>GitHub</a>
          </li>
        </ul>
      </div>
      <div className="contact-art">
        <GlassAnchor mode="contact" className="contact-cube" />
        <picture className="contact-me">
          <source type="image/avif" srcSet="/img/pose-laptop-900.avif 332w, /img/pose-laptop-1600.avif 589w" sizes="(min-width: 768px) 222px, 156px" />
          <img src="/img/pose-laptop-900.webp" srcSet="/img/pose-laptop-900.webp 332w, /img/pose-laptop-1600.webp 589w" sizes="(min-width: 768px) 222px, 156px" width={589} height={1600} alt={t.photoAlt} loading="lazy" decoding="async" />
        </picture>
      </div>
      </div>
    </section>
  );
}
