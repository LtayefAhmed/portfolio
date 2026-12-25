import { sourceList } from "@/content/sources";

export function SiteFooter() {
  return (
    <footer className="wrap border-t border-line py-16">
      <div className="grid gap-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <h2 className="text-xl">Sources</h2>
          <p className="mt-3 text-muted">
            Every number, ranking and date on this site links to one of these.
          </p>
        </div>
        <ol className="space-y-2 text-sm md:col-span-8">
          {sourceList.map((s, i) => (
            <li key={s.id} id={`src-${i + 1}`} className="grid scroll-mt-24 grid-cols-[2.5rem_1fr] target:text-verified">
              <span className="font-mono text-muted">{i + 1}</span>
              <a href={s.href}>{s.label}</a>
            </li>
          ))}
        </ol>
      </div>
      <p className="mt-16 font-display text-sm text-muted">
        © 2026 Ahmed Ltayef. Code under the MIT licence.
      </p>
    </footer>
  );
}
