import type { Dict } from "@/content/i18n/en";
import { featured } from "@/content/projects";
import { GlassAnchor } from "@/components/glass/GlassAnchor";
import { Facets } from "@/components/story/Facets";
import type { FacetState } from "@/components/glass/facet";

const title = (slug: string) => featured.find((p) => p.slug === slug)?.title ?? slug;

// The box opens: the cube in the middle, its four rules as lit facets around it.
export function Principles({ d }: { d: Dict }) {
  const t = d.how;
  const rules = t.rules.map((r) => ({
    state: r.state as FacetState,
    title: r.title,
    example: r.example,
    seen: r.seen.map((slug) => ({ slug, title: title(slug) })),
  }));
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
          <Facets rules={rules} seen={t.seen} and={t.and} />
        </div>
      </div>
    </section>
  );
}
