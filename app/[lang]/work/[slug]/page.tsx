import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { featured } from "@/content/projects";
import { SourceChip } from "@/components/ui/SourceChip";
import { StateTag } from "@/components/ui/StateTag";
import { Diagram } from "@/components/work/Diagram";
import { XRayFrame } from "@/components/work/XRayFrame";
import { diagrams } from "@/content/diagrams";

export const dynamicParams = false;

// Case studies are in English only: /work/<slug>, served from the "en" segment.
export function generateStaticParams() {
  return featured.map((p) => ({ lang: "en", slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = featured.find((p) => p.slug === slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.pitch,
    alternates: { canonical: `/work/${slug}` },
    openGraph: { title: project.title, description: project.pitch, url: `/work/${slug}` },
  };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { slug } = await params;
  const index = featured.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();
  const p = featured[index];
  const next = featured[(index + 1) % featured.length];

  return (
    <main id="main" className="wrap pt-28 pb-24 md:pt-32">
      <p className="font-display text-sm">
        <Link href="/#work" prefetch={false} className="text-muted">
          Back to all work
        </Link>
      </p>

      <header className="mt-10 grid gap-8 md:grid-cols-12">
        <div className="md:col-span-7">
          <h1 className="font-display text-[clamp(2.8rem,8vw,7rem)] leading-[0.92] font-bold tracking-[-0.03em]">
            {p.title}
          </h1>
          <p className="mt-6 font-display text-muted">
            {p.context}
            {p.result && <span className="text-text">. {p.result}</span>}
          </p>
        </div>
        <p className="text-xl leading-snug md:col-span-5 md:pt-4">{p.pitch}</p>
      </header>

      {p.image ? (
        <XRayFrame
          label={p.title}
          inside={<Diagram spec={diagrams[p.slug]} idPrefix={`d-${p.slug}`} />}
          surface={
            <Image
              src={p.image.src}
              alt={p.image.alt}
              width={p.image.width}
              height={p.image.height}
              sizes="(min-width: 1320px) 1272px, 100vw"
              className="h-full w-full object-cover"
              priority
            />
          }
        />
      ) : (
        <figure className="mt-14 border border-line">
          <Diagram spec={diagrams[p.slug]} idPrefix={`d-${p.slug}`} />
        </figure>
      )}

      <div className="mt-14 grid gap-12 md:grid-cols-12">
        <section aria-labelledby="how-title" className="md:col-span-7">
          <h2 id="how-title" className="text-2xl">
            How it works
          </h2>
          <ul className="mt-6 space-y-4">
            {p.points.map((point) => (
              <li key={point} className="relative pl-5 text-lg before:absolute before:top-[0.75em] before:left-0 before:h-px before:w-2.5 before:bg-line">
                {point}
              </li>
            ))}
          </ul>
          {p.note && <p className="mt-6 text-muted">{p.note}</p>}
        </section>

        <aside className="space-y-10 md:col-span-4 md:col-start-9">
          <div>
            <StateTag state={p.principle.state} />
            <p className="mt-3 text-lg">
              {p.principle.text}
              <SourceChip id={p.principle.source} />
            </p>
          </div>

          {p.facts.length > 0 && (
            <dl className="space-y-6">
              {p.facts.map((f) => (
                <div key={f.label} className="border-t border-line pt-4">
                  <dt className="sr-only">{f.label}</dt>
                  <dd>
                    <span className="count font-display text-4xl font-bold tracking-tight">{f.value}</span>
                    <SourceChip id={f.source} />
                    <span className="mt-1 block font-display text-sm text-muted">{f.label}</span>
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {p.team && <p className="font-display text-sm text-muted">{p.team}</p>}

          <div>
            <h2 className="font-display text-sm text-muted">Built with</h2>
            <p className="mt-2">{p.stack.join(", ")}</p>
          </div>

          <ul className="space-y-2 font-display">
            {p.links.map((l) => (
              <li key={l.href}>
                <a href={l.href}>{l.label}</a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <p className="mt-24 border-t border-line pt-8 font-display">
        <span className="text-sm text-muted">Next project</span>
        <Link href={`/work/${next.slug}`} className="mt-2 block text-3xl font-bold no-underline hover:underline">
          {next.title}
        </Link>
      </p>
    </main>
  );
}
