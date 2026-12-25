import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/content/projects";
import { SourceChip } from "@/components/ui/SourceChip";
import { StateMark } from "@/components/ui/StateTag";
import { DemoVideo } from "./DemoVideo";

// One of the three lead projects: a large screen of the product with its principle and one measured fact.
export function FeatureCard({ project: p, wide = false }: { project: Project; wide?: boolean }) {
  const fact = p.facts.find((f) => f.value !== "1st");
  return (
    <article className={`feature group relative flex flex-col ${wide ? "md:col-span-2" : ""}`}>
      <div className={`relative overflow-hidden border border-line bg-surface ${wide ? "aspect-video md:aspect-[2/1]" : "aspect-[2/1]"}`}>
        <div className="feature-media absolute inset-0">
          {p.video ? (
            <DemoVideo webm={p.video.webm} mp4={p.video.mp4} poster={p.video.poster} label={p.video.label} />
          ) : (
            p.image && (
              <Image
                src={p.image.src}
                alt={p.image.alt}
                fill
                sizes={wide ? "(min-width: 1320px) 1272px, 100vw" : "(min-width: 1320px) 624px, (min-width: 768px) 48vw, 100vw"}
                className="object-cover object-top"
              />
            )
          )}
        </div>
      </div>
      <div className={`mt-6 grid gap-x-8 gap-y-3 ${wide ? "md:grid-cols-12" : ""}`}>
        <div className={wide ? "md:col-span-4" : ""}>
          <h3 className="text-2xl md:text-3xl">
            <Link href={`/work/${p.slug}`} className="no-underline after:absolute after:inset-0">
              {p.title}
            </Link>
          </h3>
          <p className="mt-1 font-display text-sm text-muted">
            {p.context}
            {p.result && <span className="block text-text">{p.result}</span>}
          </p>
        </div>
        <div className={wide ? "md:col-span-7 md:col-start-6" : ""}>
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
      </div>
    </article>
  );
}
