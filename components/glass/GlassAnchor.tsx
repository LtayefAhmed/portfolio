import Image from "next/image";

// A place on the page where the glass cube sits. With the 3D scene running, the cube flies here;
// without it (phones, reduced motion, no JavaScript) the still image is shown.
export function GlassAnchor({ mode, className = "" }: { mode: "hero" | "how" | "skills" | "contact"; className?: string }) {
  return (
    <div data-glass={mode} aria-hidden="true" className={`glass-anchor ${className}`}>
      <Image src="/img/glass-cube.webp" alt="" width={480} height={480} sizes="(min-width: 768px) 280px, 120px" className="glass-still" />
    </div>
  );
}
