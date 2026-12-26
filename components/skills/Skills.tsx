import { skills } from "@/content/about";
import { featured, more } from "@/content/projects";
import { experience } from "@/content/career";
import type { Dict } from "@/content/i18n/en";
import { Exploded, type Layer } from "./Exploded";
import { GlassAnchor } from "@/components/glass/GlassAnchor";

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

// Where each skill was used, read from the stacks of the projects and roles, never written by hand.
function usedIn(skill: string, internship: string) {
  const k = norm(skill);
  const hit = (stack: string[]) => stack.some((s) => norm(s) === k || (k.length > 3 && norm(s).startsWith(k)));
  return [
    ...featured.filter((p) => hit(p.stack)).map((p) => ({ label: p.title, href: `/work/${p.slug}` })),
    ...experience.filter((r) => hit(r.stack)).map((r) => ({ label: internship.replace("{org}", r.org), href: "#journey" })),
    ...more.filter((m) => hit(m.stack)).map((m) => ({ label: m.title, href: m.href ?? "#work" })),
  ];
}

export function Skills({ d }: { d: Dict }) {
  const t = d.skills;
  const layers: Layer[] = skills.map((g, i) => ({
    name: t.layers[i] ?? g.group,
    items: g.items.map((s) => ({ name: s, used: usedIn(s, t.internship) })),
  }));
  return (
    <section id="skills" aria-labelledby="skills-title" className="band" data-glow="uncertain">
      <div className="wrap section">
        <div className="how-head">
          <div>
            <h2 id="skills-title" data-reveal className="h2">
              {t.title}
            </h2>
            <p className="lede">{t.line}</p>
          </div>
          <GlassAnchor mode="skills" className="skills-cube" />
        </div>
        <Exploded layers={layers} labels={{ usedIn: t.usedIn, none: t.none, pick: t.pick }} />
      </div>
    </section>
  );
}
