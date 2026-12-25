import { GuideFallback } from "./GuideFallback";

// A place on the page where the reviewer appears. On desktop the 3D scene moves into the slot that is on screen.
export function GuideSlot({ name, className = "" }: { name: "hero" | "how" | "about"; className?: string }) {
  return (
    <div data-guide-slot={name} className={`guide-slot relative aspect-square ${className}`}>
      <GuideFallback />
    </div>
  );
}
