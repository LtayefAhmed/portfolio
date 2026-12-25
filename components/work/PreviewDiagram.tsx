import { diagrams } from "@/content/diagrams";
import { Diagram } from "./Diagram";

// Loaded on desktop only, for projects whose preview is their architecture diagram.
export function PreviewDiagram({ slug }: { slug: string }) {
  const spec = diagrams[slug];
  return spec ? <Diagram spec={spec} idPrefix={`pv-${slug}`} /> : null;
}
