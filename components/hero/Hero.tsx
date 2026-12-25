import { site } from "@/lib/site";
import { HeroFx } from "./HeroFx";

const words = ["Ahmed", "Ltayef"];

export function Hero() {
  return (
    <section id="hero" aria-labelledby="hero-name" className="wrap relative pt-16 pb-24 md:pt-24 md:pb-32">
      <h1
        id="hero-name"
        className="name font-display text-[clamp(3.6rem,13.6vw,12.4rem)] leading-[0.86] md:whitespace-nowrap font-bold tracking-[-0.035em]"
      >
        <span className="sr-only">{site.name}</span>
        <span aria-hidden="true" className="name-letters">
          {words.map((word, w) => (
            <span key={word} className="block md:inline">
              {w > 0 && <span className="hidden md:inline"> </span>}
              {[...word].map((ch, i) => (
                <span key={i} className="ltr">
                  {ch}
                </span>
              ))}
            </span>
          ))}
        </span>
      </h1>
      <div className="mt-10 grid gap-8 md:mt-14 md:grid-cols-12">
        <p className="font-display text-2xl leading-tight font-medium md:col-span-5 md:text-3xl">
          {site.tagline}
        </p>
        <div className="md:col-span-6 md:col-start-7">
          <p className="measure text-lg leading-relaxed text-muted">
            I build AI systems that cite their sources, know when they are unsure, and ask a person
            before they act. Computer engineering student at ENICarthage, Tunis.
          </p>
          <p className="mt-6 flex items-center gap-3 font-display">
            <span aria-hidden="true" className="h-2.5 w-2.5 rounded-full bg-verified" />
            Open to a PFE from February 2027
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 font-display text-sm">
            <li>
              <a href="#work">See the work</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </li>
            <li>
              <a href={site.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a href={site.github}>GitHub</a>
            </li>
          </ul>
        </div>
      </div>
      <HeroFx />
    </section>
  );
}
