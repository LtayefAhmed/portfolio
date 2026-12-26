import { sourceList } from "@/content/sources";
import type { Dict } from "@/content/i18n/en";
import { SourcesToggle } from "@/components/ui/SourcesToggle";
import { ParticleLogo } from "@/components/ui/ParticleLogo";

export function SiteFooter({ d }: { d: Dict }) {
  const t = d.footer;
  return (
    <footer className="wrap border-t border-line py-12">
      <SourcesToggle count={sourceList.length} label={t.sources}>
        <p className="mt-3 text-muted">{t.sourcesLine}</p>
        <ol className="mt-6 grid gap-x-10 gap-y-2 text-sm md:grid-cols-2">
          {sourceList.map((s, i) => (
            <li key={s.id} id={`src-${i + 1}`} className="grid scroll-mt-24 grid-cols-[2.5rem_1fr] target:text-verified">
              <span className="font-mono text-muted">{i + 1}</span>
              <a href={s.href}>{s.label}</a>
            </li>
          ))}
        </ol>
      </SourcesToggle>
      <ParticleLogo />
      <p className="mt-10 font-display text-sm text-muted">{t.rights}</p>
    </footer>
  );
}
