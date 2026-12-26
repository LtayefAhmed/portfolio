// A place on the page where the glass cube stops. The travelling cube flies here; until it runs (and
// with reduced motion or without JavaScript) the poster frame is shown in place.
export function GlassAnchor({ mode, className = "" }: { mode: "hero" | "how" | "skills" | "contact"; className?: string }) {
  return (
    <div data-glass={mode} aria-hidden="true" className={`glass-anchor ${className}`}>
      <span className="cube-glow" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/video/cube-poster.webp" alt="" width={720} height={720} loading={mode === "hero" ? "eager" : "lazy"} decoding="async" className="glass-still" />
    </div>
  );
}
