import Image from "next/image";
import { awards, journey } from "@/content/career";
import { SourceChip } from "@/components/ui/SourceChip";
import { Rolodex } from "./Rolodex";

export function Hackathons() {
  return (
    <section id="hackathons" aria-labelledby="hackathons-title" className="wrap py-24 md:py-32">
      <div className="grid gap-8 md:grid-cols-12">
        <div className="md:col-span-5">
          <h2 id="hackathons-title" data-reveal className="text-3xl md:text-4xl">
            Hackathons
          </h2>
          <p className="mt-4 text-lg text-muted">
            Proof that the same habits hold under a deadline. My first two hackathons came two weeks
            apart, with no ranking. Then the results started.
          </p>
          <figure className="mt-10 max-w-[300px]">
            <div className="relative aspect-[3/4] overflow-hidden border border-line bg-ink">
              <Image
                src="/img/hackathon-table.webp"
                alt="Ahmed and his teammates at their table during IHEC CodeLab, the trading assistant on screen"
                fill
                sizes="(min-width: 768px) 300px, 80vw"
                className="object-cover"
              />
            </div>
            <figcaption className="mt-3 font-display text-sm text-muted">
              Where it started: IHEC CodeLab, February 2026.
            </figcaption>
          </figure>
        </div>
        <ol className="md:col-span-6 md:col-start-7">
          {journey.map((step) => (
            <li key={step.text} className="grid grid-cols-[8.5rem_1fr] gap-4 border-t border-line py-4 first:border-t-0 first:pt-0">
              <span className="font-display text-sm text-muted">{step.date}</span>
              <span>
                {step.text}
                {step.source && <SourceChip id={step.source} />}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <Rolodex labels={awards.map((a) => `${a.rank}, ${a.event}`)}>
        {awards.map((a) => (
          <li key={a.event} className="result-card flex flex-col border border-line bg-surface">
            <div className="relative aspect-[4/5] overflow-hidden bg-ink">
              {a.photo ? (
                <Image src={a.photo.src} alt={a.photo.alt} fill sizes="(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw" className="object-cover" />
              ) : (
                <svg viewBox="0 0 300 375" className="h-full w-full" aria-hidden="true">
                  <text x="20" y="355" className="fill-line font-display" fontSize="150" fontWeight="700" letterSpacing="-6">
                    {a.rank}
                  </text>
                </svg>
              )}
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="font-display text-3xl font-bold">
                {a.rank}
                <SourceChip id={a.source} />
              </p>
              <h3 className="mt-2 text-lg">{a.event}</h3>
              <p className="mt-1 font-display text-sm text-muted">
                {a.date}, {a.project}
              </p>
              <p className="mt-3 text-sm text-muted">{a.detail}</p>
            </div>
          </li>
        ))}
      </Rolodex>
    </section>
  );
}
