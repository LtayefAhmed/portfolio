import { about } from "@/content/about";
import { site } from "@/lib/site";
import { CopyEmail } from "./CopyEmail";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="wrap py-24 md:py-32">
      <h2 id="contact-title" data-reveal className="font-display text-[clamp(2.6rem,7vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.03em]">
        Open to a PFE,
        <br />
        February 2027
      </h2>
      <p className="measure mt-8 text-lg text-muted">{about.pfe}</p>
      <p className="mt-10 flex flex-wrap items-baseline gap-x-6 gap-y-2">
        <a
          href={`mailto:${site.email}`}
          className="font-display text-[clamp(1.4rem,3.4vw,2.6rem)] font-semibold break-all decoration-2"
        >
          {site.email}
        </a>
        <CopyEmail email={site.email} />
      </p>
      <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-2 font-display text-lg">
        <li>
          <a href={site.linkedin}>LinkedIn</a>
        </li>
        <li>
          <a href={site.github}>GitHub</a>
        </li>
        <li>
          <a href={site.cv.en} download>
            CV in English (PDF)
          </a>
        </li>
        <li>
          <a href={site.cv.fr} download hrefLang="fr">
            CV in French (PDF)
          </a>
        </li>
      </ul>
    </section>
  );
}
