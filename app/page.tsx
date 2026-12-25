import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { site } from "@/lib/site";

export default function Home() {
  return (
    <main id="main" className="wrap py-24">
      <div className="flex items-center justify-between">
        <p className="font-display text-muted">{site.name}</p>
        <ThemeToggle />
      </div>
      <h1 className="mt-24 font-display text-[clamp(4rem,13vw,13rem)] leading-[0.9] tracking-tight">
        Ahmed Ltayef
      </h1>
      <p className="mt-8 font-display text-2xl">{site.tagline}</p>
      <p className="measure mt-4 text-muted">{site.description}</p>
      <ul className="mt-12 flex gap-6 font-display text-sm">
        <li className="text-verified">Verified</li>
        <li className="text-uncertain">Uncertain</li>
        <li className="text-human">Handed to a person</li>
      </ul>
      <p className="mt-8 font-mono text-sm text-muted">content/sources.ts</p>
    </main>
  );
}
