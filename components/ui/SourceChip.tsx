import { getSource, type SourceId } from "@/content/sources";

// A numbered marker after a claim. It links to the reference list in the footer and shows the
// source's label on hover or keyboard focus.
export function SourceChip({ id }: { id: SourceId }) {
  const source = getSource(id);
  return (
    <a
      href={`#src-${source.n}`}
      className="source-chip"
      data-label={source.label}
      aria-label={`Source ${source.n}: ${source.label}`}
    >
      {source.n}
    </a>
  );
}
