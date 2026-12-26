import { Hero } from "@/components/hero/Hero";
import { Principles } from "@/components/story/Principles";
import { Work } from "@/components/work/Work";
import { Skills } from "@/components/skills/Skills";
import { Journey } from "@/components/journey/Journey";
import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { getDict } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  const d = getDict(lang);
  return (
    <main id="main" lang={d.lang}>
      <Hero d={d} />
      <Principles d={d} />
      <Work d={d} />
      <Skills d={d} />
      <Journey d={d} />
      <About d={d} />
      <Contact d={d} />
    </main>
  );
}
