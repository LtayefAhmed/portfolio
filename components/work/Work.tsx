import Image from "next/image";
import Link from "next/link";
import { diagrams } from "@/content/diagrams";
import { Diagram } from "@/components/work/Diagram";
import { FeatureCard } from "@/components/work/FeatureCard";
import { HoverPreview } from "@/components/work/HoverPreview";
import { featured, more } from "@/content/projects";
import { SourceChip } from "@/components/ui/SourceChip";
import { StateMark } from "@/components/ui/StateTag";

const LEAD = ["trustwatt", "smarttender", "cx-pulse"];

export function Work() {
  const lead = LEAD.map((slug) => featured.find((p) => p.slug === slug)!);
  const rest = featured.filter((p) => !LEAD.includes(p.slug));
  return (
    <section id="work" aria-labelledby="work-title" className="wrap py-24 md:py-32">
      <h2 id="work-title" data-reveal className="text-3xl md:text-4xl">
        Selected work
      </h2>
      <p className="measure mt-4 text-lg text-muted">
        Hackathon projects, course projects and an internship. Open one to see how it works.
      </p>

      <div className="mt-14 grid gap-x-6 gap-y-16 md:grid-cols-2">
        {lead.map((p, i) => (
          <FeatureCard key={p.slug} project={p} wide={i === 0} />
        ))}
      </div>

      <ul id="work-list" className="mt-20 border-b border-line">
        {rest.map((p) => {
          const fact = p.facts.find((f) => f.value !== "1st");
          return (
            <li key={p.slug} data-slug={p.slug} className="group relative grid gap-x-8 gap-y-3 border-t border-line py-8 md:grid-cols-12">
              <div className="relative mb-3 aspect-[2/1] overflow-hidden border border-line bg-ink md:hidden">
                {p.image ? (
                  <Image src={p.image.src} alt="" fill sizes="100vw" className="object-cover object-top" />
                ) : (
                  diagrams[p.slug] && <Diagram spec={diagrams[p.slug]} idPrefix={`th-${p.slug}`} />
                )}
              </div>
              <h3 className="text-2xl transition-transform duration-[240ms] ease-out-expo group-hover:translate-x-2 md:col-span-4 md:text-3xl">
                <Link href={`/work/${p.slug}`} className="no-underline after:absolute after:inset-0">
                  {p.title}
                </Link>
              </h3>
              <p className="font-display text-sm text-muted md:col-span-3 md:pt-2">
                {p.context}
                {p.result && <span className="block text-text">{p.result}</span>}
              </p>
              <div className="md:col-span-5 md:pt-1">
                <p className="flex gap-3">
                  <StateMark state={p.principle.state} className="mt-2" />
                  <span>{p.principle.text}</span>
                </p>
                {fact && (
                  <p className="mt-3 pl-[22px] font-display text-sm text-muted">
                    <span className="count text-text">{fact.value}</span> {fact.label}
                    <SourceChip id={fact.source} />
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ul>
      <HoverPreview
        listId="work-list"
        items={rest.map((p) => ({ slug: p.slug, image: p.image?.src }))}
      />

      <h3 className="mt-20 text-xl">More projects</h3>
      <ul className="mt-8 grid gap-x-8 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        {more.map((p) => (
          <li key={p.title}>
            <a href={p.href} className="font-display text-lg font-semibold">
              {p.title}
            </a>
            <p className="mt-1 font-display text-sm text-muted">{p.context}</p>
            <p className="mt-3">{p.text}</p>
            <p className="mt-3 font-display text-sm text-muted">{p.stack.join(", ")}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
