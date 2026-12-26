import Image from "next/image";
import { awards, experience } from "@/content/career";
import type { Dict } from "@/content/i18n/en";
import { SourceChip } from "@/components/ui/SourceChip";
import { ScanArt } from "./ScanArt";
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
          count={t.roles.length + awards.length}
          label={t.trackLabel}
          labels={{ prev: t.prev, next: t.next, of: d.work.of }}
          trackClassName="strip wrap-pad"
        >
          {t.roles.map((r, i) => {
            const img = experience[i]?.image;
            return (
              <li key={r.org} className="role">
                {img ? (
                  <div className="role-shot">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="300px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="role-shot">
                    <ScanArt />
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
          {awards.map((a) => (
            <li key={a.event} className="medal">
              {a.photo && (
                <div className="medal-photo">
                  <Image
                    src={a.photo.src}
                    alt={a.photo.alt}
                    fill
                    sizes="(min-width: 768px) 300px, 70vw"
                    className="object-cover"
                  />
                </div>
              )}
              <p className="medal-rank">
                <span>{a.rank}</span>
              </p>
              <h3 className="medal-event">{a.event}</h3>
              <p className="medal-project">
                {a.project} · {a.date}
                <SourceChip id={a.source} />
              </p>
            </li>
          ))}
        </Carousel>
      </div>
    </RailSection>
  );
}
