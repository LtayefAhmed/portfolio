import Image from "next/image";
import { about, certifications, skills } from "@/content/about";
import { SourceChip } from "@/components/ui/SourceChip";
import { GuideSlot } from "@/components/guide/GuideSlot";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="wrap py-24 md:py-32">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="relative aspect-[3/4] max-w-sm overflow-hidden border border-line">
            <Image
              src="/img/portrait.webp"
              alt="Ahmed Ltayef in a black leather jacket, wearing an IEEE ENICarthage participant badge"
              fill
              sizes="(min-width: 768px) 30vw, 90vw"
              className="object-cover"
            />
          </div>
          <GuideSlot name="about" className="mt-12 hidden w-[240px] md:block" />
        </div>
        <div className="md:col-span-7 md:col-start-6">
          <h2 id="about-title" data-reveal className="text-3xl md:text-4xl">
            About
          </h2>
          {about.paragraphs.map((p) => (
            <p key={p} className="measure mt-5 text-lg">
              {p}
            </p>
          ))}
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-1 font-display text-sm text-muted">
            {about.languages.map((l) => (
              <li key={l.name}>
                <span className="text-text">{l.name}</span> {l.level}
              </li>
            ))}
          </ul>

          <h3 className="mt-14 text-xl">Lab</h3>
          <dl className="mt-6 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {skills.map((s) => (
              <div key={s.group}>
                <dt className="font-display text-sm text-muted">{s.group}</dt>
                <dd className="mt-1">{s.items.join(", ")}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-14 text-xl">
            Certifications
            <SourceChip id="certs" />
          </h3>
          <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.name}>
                {c.name}
                <span className="block font-display text-sm text-muted">
                  {c.issuer}
                  {c.year && `, ${c.year}`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
