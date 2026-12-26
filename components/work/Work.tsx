import Image from "next/image";
import { IntentLink } from "@/components/ui/IntentLink";
import { diagrams } from "@/content/diagrams";
import { featured, more } from "@/content/projects";
import type { Dict } from "@/content/i18n/en";
import { SourceChip } from "@/components/ui/SourceChip";
import { StateMark } from "@/components/ui/StateTag";
import { Diagram } from "./Diagram";
import { DemoVideo } from "./DemoVideo";
import { CardLens } from "./CardLens";
import { Carousel } from "./Carousel";
import { RailSection } from "@/components/ui/RailSection";

// Six cards, each opening with the question the project answers. The longer story is on /work/[slug].
export function Work({ d }: { d: Dict }) {
  const t = d.work;
  return (
    <>
      <RailSection
        id="work"
        aria-labelledby="work-title"
        className="band band-raised section rail"
        data-glow="rim"
      >
        <div className="rail-sticky">
          <div className="wrap">
            <h2 id="work-title" data-reveal className="h2">
              {t.title}
            </h2>
            <p className="lede">{t.line}</p>
          </div>
          <Carousel
            count={t.cards.length}
            label={t.trackLabel}
            labels={{ prev: t.prev, next: t.next, of: t.of }}
          >
            {t.cards.map((c, i) => {
              const p = featured.find((x) => x.slug === c.slug)!;
              const repo = p.links.find((l) => l.href.includes("github.com"));
              const demo = p.links.find((l) => /demo/i.test(l.label));
              const surface = p.video ? (
                <DemoVideo
                  webm={p.video.webm}
                  mp4={p.video.mp4}
                  poster={p.video.poster}
                  label={p.video.label}
                />
              ) : p.image ? (
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  fill
                  sizes="(min-width: 768px) 640px, 88vw"
                  className="object-cover object-top"
                />
              ) : (
                <div className="card-plain">
                  <Diagram spec={diagrams[p.slug]} idPrefix={`s-${p.slug}`} />
                </div>
              );
              return (
                <li
                  key={c.slug}
                  className="card"
                  data-state={p.principle.state}
                  aria-roledescription="slide"
                  aria-label={`${i + 1} ${t.of} ${t.cards.length}: ${p.title}`}
                >
                  {p.image || p.video ? (
                    <CardLens
                      surface={surface}
                      inside={
                        <Diagram
                          spec={diagrams[p.slug]}
                          idPrefix={`c-${p.slug}`}
                        />
                      }
                      hint={t.lensHint}
                      hintTouch={t.lensHintTouch}
                      close={t.lensClose}
                    />
                  ) : (
                    <div className="card-media">{surface}</div>
                  )}
                  <div className="card-body">
                    <p className="card-q">{c.question}</p>
                    <h3 className="card-title">{p.title}</h3>
                    {c.badge && (
                      <p className="badge">
                        {c.badge.rank && (
                          <span className="badge-rank">{c.badge.rank}</span>
                        )}
                        {c.badge.text}
                        <SourceChip id={c.badge.source} />
                      </p>
                    )}
                    <p className="card-line">
                      <StateMark
                        state={p.principle.state}
                        className="mt-[7px]"
                      />
                      <span>{c.line}</span>
                    </p>
                    <ul className="chips" aria-label="Stack">
                      {c.stack.map((s) => (
                        <li key={s}>{s}</li>
                      ))}
                    </ul>
                    <p className="card-links">
                      <IntentLink
                        href={`/work/${p.slug}`}
                        className="btn btn-solid btn-sm"
                      >
                        {t.caseStudy}
                      </IntentLink>
                      {repo && (
                        <a href={repo.href} className="btn btn-line btn-sm">
                          GitHub
                        </a>
                      )}
                      {demo && (
                        <a href={demo.href} className="btn btn-line btn-sm">
                          {demo.label}
                        </a>
                      )}
                    </p>
                  </div>
                </li>
              );
            })}
          </Carousel>
        </div>
      </RailSection>
      <div className="band-raised more-band">
        <div className="wrap">
          <h3 className="more-title">{t.more}</h3>
          <ul className="more">
            {more.map((m) => (
              <li key={m.title}>
                {m.href ? <a href={m.href}>{m.title}</a> : <span>{m.title}</span>}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
