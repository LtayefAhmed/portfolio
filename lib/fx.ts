// Effects run only with a fine pointer, a wide enough screen and no reduced-motion preference.
export function canAnimate(): boolean {
  if (typeof window === "undefined") return false;
  return (
    window.matchMedia("(pointer: fine) and (min-width: 768px)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
