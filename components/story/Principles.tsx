import { en } from "@/content/i18n/en";
import { featured } from "@/content/projects";
import { GlassAnchor } from "@/components/glass/GlassAnchor";

const t = en.how;
const title = (slug: string) => featured.find((p) => p.slug === slug)?.title ?? slug;

// The box opens: four lights, one rule each, each with the projects where it can be checked.
export function Principles() {
  return (
    <section id="how" aria-labelledby="how-title" className="wrap section">
      <div className="how-head">
        <div>
          <h2 id="how-title" data-reveal className="h2">
            {t.title}
          </h2>
          <p className="lede">{t.line}</p>
        </div>
        <GlassAnchor mode="how" className="how-cube" />
      </div>
      <ol className="swipe rules">
        {t.rules.map((r) => (
          <li key={r.title} data-state={r.state} className="rule">
            <span aria-hidden="true" className="rule-light" />
            <h3 className="rule-title">{r.title}</h3>
            <p className="rule-text">{r.text}</p>
            <p className="rule-seen">
              {t.seen}{" "}
              {r.seen.map((slug, i) => (
                <span key={slug}>
                  {i > 0 && ` ${t.and} `}
                  <a href={`/work/${slug}`}>{title(slug)}</a>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
