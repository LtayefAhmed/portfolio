// Letters near the pointer get heavier and narrower. The overshoot in the CSS transition gives
// the elastic feel; the axes come from the display font (wght 200–800, wdth 75–100).
const BASE = { wght: 700, wdth: 100 };
const PEAK = { wght: 800, wdth: 78 };
const RADIUS = 240;

export function attach(name: HTMLElement): () => void {
  const letters = Array.from(name.querySelectorAll<HTMLElement>(".ltr"));
  let frame = 0;
  let pointerX = 0;
  let pointerY = 0;

  const apply = () => {
    frame = 0;
    for (const letter of letters) {
      const r = letter.getBoundingClientRect();
      const dx = pointerX - (r.left + r.width / 2);
      const dy = pointerY - (r.top + r.height / 2);
      const influence = Math.max(0, 1 - Math.hypot(dx, dy * 0.6) / RADIUS);
      const wght = BASE.wght + (PEAK.wght - BASE.wght) * influence;
      const wdth = BASE.wdth + (PEAK.wdth - BASE.wdth) * influence;
      letter.style.fontVariationSettings = `"wght" ${wght.toFixed(0)}, "wdth" ${wdth.toFixed(1)}`;
    }
  };

  const onMove = (e: PointerEvent) => {
    pointerX = e.clientX;
    pointerY = e.clientY;
    if (!frame) frame = requestAnimationFrame(apply);
  };

  const onLeave = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    for (const letter of letters) letter.style.fontVariationSettings = "";
  };

  name.addEventListener("pointermove", onMove);
  name.addEventListener("pointerleave", onLeave);
  return () => {
    name.removeEventListener("pointermove", onMove);
    name.removeEventListener("pointerleave", onLeave);
    onLeave();
  };
}
