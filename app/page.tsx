import { Hero } from "@/components/hero/Hero";
import { Principles } from "@/components/story/Principles";
import { Work } from "@/components/work/Work";
import { Experience } from "@/components/experience/Experience";
import { Hackathons } from "@/components/results/Hackathons";
import { About } from "@/components/about/About";
import { Contact } from "@/components/contact/Contact";
import { GuideLoader } from "@/components/guide/GuideLoader";

export default function Home() {
  return (
    <main id="main">
      <Hero />
      <Principles />
      <Work />
      <Experience />
      <Hackathons />
      <About />
      <Contact />
      <GuideLoader />
    </main>
  );
}
