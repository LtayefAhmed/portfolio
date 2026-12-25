// As the hero scrolls away, the name breaks into particles that drift apart and fade.
type Particle = { x: number; y: number; vx: number; vy: number; c: number };

const STEP = 6;
const SIZE = 2;
const MARGIN = 220;

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function attach(hero: HTMLElement, name: HTMLElement): () => void {
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  canvas.className = "pointer-events-none absolute left-0 hidden";
  hero.appendChild(canvas);
  const ctx = canvas.getContext("2d")!;

  let particles: Particle[] = [];
  let colours: string[] = [];
  let built = false;
  let frame = 0;
  let originTop = 0;

  const build = () => {
    const heroRect = hero.getBoundingClientRect();
    const nameRect = name.getBoundingClientRect();
    const width = Math.ceil(heroRect.width);
    const height = Math.ceil(nameRect.height + MARGIN * 2);
    originTop = nameRect.top - heroRect.top - MARGIN;
    canvas.width = width;
    canvas.height = height;
    canvas.style.top = `${originTop}px`;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    // Draw each letter where the browser placed it, then sample the opaque pixels.
    const sample = document.createElement("canvas");
    sample.width = width;
    sample.height = height;
    const s = sample.getContext("2d", { willReadFrequently: true })!;
    s.fillStyle = "#000";
    for (const letter of name.querySelectorAll<HTMLElement>(".ltr")) {
      const style = getComputedStyle(letter);
      s.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const r = letter.getBoundingClientRect();
      const ascent = s.measureText(letter.textContent ?? "").fontBoundingBoxAscent;
      s.fillText(letter.textContent ?? "", r.left - heroRect.left, r.top - heroRect.top - originTop + ascent);
    }
    const data = s.getImageData(0, 0, width, height).data;
    const cx = width / 2;
    const cy = height / 2;
    particles = [];
    for (let y = 0; y < height; y += STEP) {
      for (let x = 0; x < width; x += STEP) {
        if (data[(y * width + x) * 4 + 3] < 128) continue;
        const angle = Math.atan2(y - cy, x - cx) + (Math.random() - 0.5) * 1.6;
        const dist = 80 + Math.random() * 360;
        const roll = Math.random();
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * dist,
          vy: Math.sin(angle) * dist * 0.7 - 120 * Math.random(),
          c: roll < 0.82 ? 0 : roll < 0.88 ? 1 : roll < 0.94 ? 2 : 3,
        });
      }
    }
    colours = [cssVar("--text"), cssVar("--verified"), cssVar("--uncertain"), cssVar("--human")];
    built = true;
  };

  const progress = () => {
    const end = name.offsetTop + name.offsetHeight + 120;
    return Math.min(1, Math.max(0, (window.scrollY - 10) / end));
  };

  const draw = () => {
    frame = 0;
    const p = progress();
    name.style.opacity = String(Math.max(0, 1 - p * 3));
    if (p <= 0 || p >= 1) {
      canvas.classList.add("hidden");
      return;
    }
    if (!built) build();
    canvas.classList.remove("hidden");
    const e = 1 - Math.pow(1 - p, 3);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = Math.min(1, p * 8) * (1 - p);
    for (let c = 0; c < colours.length; c++) {
      ctx.fillStyle = colours[c];
      for (const pt of particles) {
        if (pt.c !== c) continue;
        ctx.fillRect(pt.x + pt.vx * e, pt.y + pt.vy * e, SIZE, SIZE);
      }
    }
  };

  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(draw);
  };
  const invalidate = () => {
    built = false;
    schedule();
  };

  const themeObserver = new MutationObserver(invalidate);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", invalidate);
  schedule();

  return () => {
    cancelAnimationFrame(frame);
    themeObserver.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", invalidate);
    canvas.remove();
    name.style.opacity = "";
  };
}
