import Image from "next/image";
import { awards, experience, firstHackathon } from "@/content/career";
import { MedalPhotos } from "./MedalPhotos";
import type { Dict } from "@/content/i18n/en";
import { SourceChip } from "@/components/ui/SourceChip";
import { Carousel } from "@/components/work/Carousel";
import { RailSection } from "@/components/ui/RailSection";

// Internships and the four ranked results on one horizontal strip.
export function Journey({ d }: { d: Dict }) {
  const t = d.journey;
  return (
    <RailSection
      id="journey"
      aria-labelledby="journey-title"
      className="band section rail"
      data-glow="human"
    >
      <div className="rail-sticky">
        <div className="wrap">
          <h2 id="journey-title" data-reveal className="h2">
            {t.title}
          </h2>
          <p className="lede">
            {t.line}
            <SourceChip id="trading-date" />
          </p>
        </div>
        <Carousel
          count={t.roles.length + 1 + awards.length}
          label={t.trackLabel}
          labels={{ prev: t.prev, next: t.next, of: d.work.of }}
          trackClassName="strip wrap-pad"
        >
          {t.roles.map((r, i) => {
            const img = experience[i]?.image;
            return (
              <li key={r.org} className="role">
                {img && (
              <div className="role-shot">
                <Image src={img.src} alt={r.shotAlt} fill sizes="300px" className="object-cover" />
              </div>
            )}
            <p className="role-dates">{r.dates}</p>
                <h3 className="role-org">{r.org}</h3>
                <p className="role-role">{r.role}</p>
                <p className="role-text">
                  {r.text}
                  <SourceChip id="cv" />
                </p>
              </li>
            );
          })}
          <li className="medal medal-start">
            <div className="medal-photo">
              <Image src={firstHackathon.photo} alt={t.start.alt} fill sizes="(min-width: 768px) 300px, 70vw" className="object-cover" />
            </div>
            <p className="medal-rank">
              <span>{t.start.label}</span>
            </p>
            <h3 className="medal-event">{t.start.event}</h3>
            <p className="medal-project">
              {t.start.date}
              <SourceChip id={firstHackathon.source} />
            </p>
            <p className="medal-text">{t.start.text}</p>
          </li>
          {awards.map((a, i) => {
            const l = t.awards[i];
            const more = (a.more ?? []).map((src, k) => ({ src, alt: l.more[k] ?? "" }));
            return (
              <li key={a.event} className="medal">
                {a.photo && (
                  <MedalPhotos
                    main={{ src: a.photo.src, alt: l.alt }}
                    more={more}
                    label={t.moreLabel.replace("{n}", String(more.length)).replace("{event}", l.event)}
                  />
                )}
                <p className="medal-rank">
                  <span>{l.rank}</span>
                </p>
                <h3 className="medal-event">{l.event}</h3>
                <p className="medal-project">
                  {a.project} · {l.date}
                  <SourceChip id={a.source} />
                </p>
              </li>
            );
          })}
        </Carousel>
      </div>
    </RailSection>
  );
}
