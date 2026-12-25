import Image from "next/image";
import { education, experience } from "@/content/career";
import { SourceChip } from "@/components/ui/SourceChip";

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap py-24 md:py-32">
      <h2 id="experience-title" data-reveal className="text-3xl md:text-4xl">
        Experience
      </h2>

      <ol className="mt-14">
        {experience.map((r) => (
          <li key={r.org} className="grid gap-x-8 gap-y-4 border-t border-line py-10 md:grid-cols-12">
            <div className="md:col-span-4">
              <h3 className="text-xl">{r.org}</h3>
              <p className="mt-1 font-display text-muted">{r.role}</p>
              <p className="mt-1 font-display text-sm text-muted">
                {[r.place, r.dates].filter(Boolean).join(", ")}
                <SourceChip id={r.source} />
              </p>
            </div>
            <div className="md:col-span-7 md:col-start-6">
              {r.image && (
                <div className="relative mb-6 aspect-[2/1] overflow-hidden border border-line md:hidden">
                  <Image src={r.image.src} alt={r.image.alt} fill sizes="100vw" className="object-cover object-top" />
                </div>
              )}
              {r.intro && <p className="text-lg">{r.intro}</p>}
              <ul className="mt-4 space-y-3">
                {r.points.map((point) => (
                  <li key={point} className="relative pl-5 text-muted before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2.5 before:bg-line">
                    {point}
                  </li>
                ))}
              </ul>
              <p className="mt-5 font-display text-sm text-muted">{r.stack.join(", ")}</p>
            </div>
          </li>
        ))}
      </ol>

      <h3 className="mt-16 text-xl">Education</h3>
      <ul className="mt-6 grid gap-6 md:grid-cols-2">
        {education.map((e) => (
          <li key={e.school} className="border-t border-line pt-5">
            <p className="font-display font-semibold">{e.school}</p>
            <p className="mt-1 text-muted">{e.degree}</p>
            <p className="mt-1 font-display text-sm text-muted">{e.dates}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
