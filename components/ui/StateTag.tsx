import type { State } from "@/content/projects";

export const stateLabel: Record<State, string> = {
  verified: "Checked against a source",
  uncertain: "Says when it is unsure",
  human: "Hands over to a person",
  record: "Keeps a record",
};

const colour: Record<State, string> = {
  verified: "bg-verified",
  uncertain: "bg-uncertain",
  human: "bg-human",
  record: "bg-muted",
};

export function StateMark({ state, className = "" }: { state: State; className?: string }) {
  return <span aria-hidden="true" className={`inline-block h-2.5 w-2.5 shrink-0 ${colour[state]} ${className}`} />;
}

export function StateTag({ state }: { state: State }) {
  return (
    <span className="inline-flex items-center gap-2 font-display text-sm text-muted">
      <StateMark state={state} />
      {stateLabel[state]}
    </span>
  );
}
