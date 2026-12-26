import { Suspense } from "react";
import { Hero } from "@/components/hero/Hero";
import { Principles } from "@/components/story/Principles";
import { Work } from "@/components/work/Work";
import { Skills } from "@/components/skills/Skills";
import { Journey } from "@/components/journey/Journey";
import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { getDict } from "@/lib/i18n";
import { Intro } from "@/components/intro/Intro";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const d = getDict(lang);
  return (
    // Each boundary starts up on its own, so the page never blocks a tap for long, and the part that
    // was tapped starts first.
    <main id="main" lang={d.lang}>
      <Suspense>
        <Intro hint={d.intro.hint} />
      </Suspense>
      <Suspense>
        <Hero d={d} />
      </Suspense>
      <Suspense>
        <Principles d={d} />
      </Suspense>
      <Suspense>
        <Work d={d} />
      </Suspense>
      <Suspense>
        <Skills d={d} />
      </Suspense>
      <Suspense>
        <Journey d={d} />
      </Suspense>
      <Suspense>
        <About d={d} />
      </Suspense>
      <Suspense>
        <Contact d={d} />
      </Suspense>
    </main>
  );
}
