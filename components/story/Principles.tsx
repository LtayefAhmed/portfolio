import type { State } from "@/content/projects";
import { StateMark } from "@/components/ui/StateTag";
import { GuideSlot } from "@/components/guide/GuideSlot";

const principles: { state: State; title: string; text: string; seen: { label: string; href: string }[] }[] = [
  {
    state: "verified",
    title: "Cite the source",
    text: "A match, a fact or a number comes with the evidence behind it. If no tool produced a number, the number does not appear.",
    seen: [
      { label: "SmartTender AI", href: "/work/smarttender" },
      { label: "CX PULSE", href: "/work/cx-pulse" },
    ],
  },
  {
    state: "uncertain",
    title: "Say when unsure",
    text: "Confidence is calibrated and shown. A forecast shows its error, and a weak signal is reported as weak.",
    seen: [
      { label: "TrustWatt", href: "/work/trustwatt" },
      { label: "CX PULSE", href: "/work/cx-pulse" },
    ],
  },
  {
    state: "human",
    title: "Ask before acting",
    text: "Actions that matter wait for a person: a database change, a suspicion of fraud, an ambulance that nobody has acknowledged.",
    seen: [
      { label: "Sandy Lab", href: "/work/sandy-lab" },
      { label: "HAD Connect", href: "/work/had-connect" },
    ],
  },
  {
    state: "record",
    title: "Keep a record",
    text: "Decisions and agent actions are logged so that someone can check them later, not only trust them now.",
    seen: [
      { label: "TrustWatt", href: "/work/trustwatt" },
      { label: "Sandy Lab", href: "/work/sandy-lab" },
    ],
  },
];

export function Principles() {
  return (
    <section id="how" aria-labelledby="how-title" className="wrap py-24 md:py-32">
      <div className="flex items-end justify-between gap-8">
        <div>
          <h2 id="how-title" data-reveal className="max-w-3xl text-3xl md:text-4xl">
            How I build
          </h2>
          <p className="measure mt-4 text-lg text-muted">
            Four rules I hold every project to. Each one is something a reviewer can check in the code.
          </p>
        </div>
        <GuideSlot name="how" className="-mb-6 hidden w-[176px] shrink-0 sm:block md:w-[240px]" />
      </div>
      <ol
        data-principles
        className="swipe -mx-4 mt-10 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-4 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-2 sm:gap-x-8 sm:gap-y-12 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4"
      >
        {principles.map((p) => (
          <li key={p.title} data-state={p.state} className="principle w-[82%] shrink-0 snap-start border-t border-line pt-6 sm:w-auto">
            <StateMark state={p.state} />
            <h3 className="mt-5 text-xl">{p.title}</h3>
            <p className="mt-3 text-muted">{p.text}</p>
            <p className="mt-4 font-display text-sm">
              Seen in{" "}
              {p.seen.map((s, i) => (
                <span key={s.href}>
                  {i > 0 && " and "}
                  <a href={s.href}>{s.label}</a>
                </span>
              ))}
            </p>
          </li>
        ))}
      </ol>
      <p className="mt-2 font-display text-sm text-muted sm:hidden" aria-hidden="true">
        Swipe for the four rules
      </p>
    </section>
  );
}
