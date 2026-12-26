import type { Dict } from "@/content/i18n/en";
import { featured } from "@/content/projects";
import { GlassAnchor } from "@/components/glass/GlassAnchor";

const title = (slug: string) => featured.find((p) => p.slug === slug)?.title ?? slug;

// The box opens: the cube in the middle, its four rules as lit facets around it.
export function Principles({ d }: { d: Dict }) {
  const t = d.how;
  return (
    <section id="how" aria-labelledby="how-title" className="band" data-glow="verified">
      <div className="wrap section">
        <div className="center-head">
          <h2 id="how-title" data-reveal className="h2">
            {t.title}
          </h2>
          <p className="lede">{t.line}</p>
        </div>
        <div className="opened">
          <GlassAnchor mode="how" className="opened-cube" />
          <ol className="facets">
            {t.rules.map((r, i) => (
              <li key={r.title} data-state={r.state} data-side={i % 2 ? "right" : "left"} className="facet" style={{ "--i": i } as React.CSSProperties}>
                <span aria-hidden="true" className="facet-light" />
                <h3 className="facet-title">{r.title}</h3>
                <p className="facet-seen">
                  {t.seen}{" "}
                  {r.seen.map((slug, k) => (
                    <span key={slug}>
                      {k > 0 && ` ${t.and} `}
                      <a href={`/work/${slug}`}>{title(slug)}</a>
                    </span>
                  ))}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
