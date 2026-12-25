import { Hero } from "@/components/hero/Hero";
import { Principles } from "@/components/story/Principles";
import { Work } from "@/components/work/Work";
import { Skills } from "@/components/skills/Skills";
import { Journey } from "@/components/journey/Journey";
import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Principles />
      <Work />
      <Skills />
      <Journey />
      <About />
      <Contact />
    </main>
  );
}
