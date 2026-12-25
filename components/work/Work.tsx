import Image from "next/image";
import Link from "next/link";
import { diagrams } from "@/content/diagrams";
import { Diagram } from "@/components/work/Diagram";
import { HoverPreview } from "@/components/work/HoverPreview";
import { featured, more } from "@/content/projects";
import { SourceChip } from "@/components/ui/SourceChip";
import { StateMark } from "@/components/ui/StateTag";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="wrap py-24 md:py-32">
      <h2 id="work-title" className="text-3xl md:text-4xl">
        Selected work
      </h2>
      <p className="measure mt-4 text-lg text-muted">
        Hackathon projects, course projects and an internship. Open one to see how it works.
      </p>

      <ul id="work-list" className="mt-14 border-b border-line">
        {featured.map((p) => {
          const fact = p.facts.find((f) => f.value !== "1st");
          return (
            <li key={p.slug} data-slug={p.slug} className="group relative grid gap-x-8 gap-y-3 border-t border-line py-8 md:grid-cols-12">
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
                    <span className="text-text">{fact.value}</span> {fact.label}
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
        items={featured.map((p) => ({
          slug: p.slug,
          node: p.image ? (
            <Image src={p.image.src} alt="" fill sizes="400px" className="object-cover" />
          ) : (
            <Diagram spec={diagrams[p.slug]} idPrefix={`pv-${p.slug}`} />
          ),
        }))}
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
