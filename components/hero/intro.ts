// First visit only: a short stack of photos fans out over the name, then collapses into it.
// It starts after the page is painted, never hides the heading for long, and any input skips it.
const PHOTOS = [
  "/img/ainight-coding.webp",
  "/img/codeitup-team.webp",
  "/img/orange-team.webp",
  "/img/ieeextreme.webp",
  "/img/ainight-stage.webp",
];
const KEY = "intro-seen";
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

export function play(hero: HTMLElement, name: HTMLElement): () => void {
  try {
    if (localStorage.getItem(KEY)) return () => {};
    localStorage.setItem(KEY, "1");
  } catch {
    return () => {};
  }
  if (window.scrollY > 40) return () => {};

  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.className = "pointer-events-none absolute inset-x-0 top-0 z-10";
  const nameRect = name.getBoundingClientRect();
  const heroRect = hero.getBoundingClientRect();
  const centerX = nameRect.left - heroRect.left + nameRect.width / 2;
  const centerY = nameRect.top - heroRect.top + nameRect.height / 2;

  const imgs = PHOTOS.map((src) => {
    const img = new Image();
    img.src = src;
    img.alt = "";
    img.className = "absolute h-[260px] w-[196px] border border-line object-cover shadow-2xl";
    img.style.left = `${centerX - 98}px`;
    img.style.top = `${centerY - 130}px`;
    img.style.opacity = "0";
    layer.appendChild(img);
    return img;
  });

  let animations: Animation[] = [];
  let done = false;

  const finish = () => {
    if (done) return;
    done = true;
    animations.forEach((a) => a.cancel());
    layer.remove();
    name.style.removeProperty("filter");
    window.removeEventListener("pointerdown", finish);
    window.removeEventListener("keydown", finish);
    window.removeEventListener("wheel", finish);
  };

  window.addEventListener("pointerdown", finish, { once: true });
  window.addEventListener("keydown", finish, { once: true });
  window.addEventListener("wheel", finish, { once: true, passive: true });

  // Only play if the photos are ready quickly; otherwise skip rather than delay anything.
  const ready = Promise.all(imgs.map((img) => img.decode()));
  const timeout = new Promise((_, reject) => setTimeout(reject, 700));

  Promise.race([ready, timeout])
    .then(() => {
      if (done) return;
      hero.appendChild(layer);
      const n = imgs.length;
      animations = imgs.map((img, i) => {
        const spread = i - (n - 1) / 2;
        const fanX = spread * 210;
        const fanRot = spread * 5;
        return img.animate(
          [
            { opacity: 0, transform: `translate(0, 40px) scale(0.7) rotate(${fanRot * 2}deg)`, offset: 0 },
            { opacity: 1, transform: `translate(${fanX}px, 0) scale(1) rotate(${fanRot}deg)`, offset: 0.4 },
            { opacity: 1, transform: `translate(${fanX * 0.9}px, 0) scale(1) rotate(${fanRot}deg)`, offset: 0.62 },
            { opacity: 0, transform: `translate(0, 0) scale(0.15) rotate(0deg)`, offset: 1 },
          ],
          { duration: 1500, delay: i * 30, easing: EASE, fill: "forwards" },
        );
      });
      animations.push(
        name.animate([{ filter: "opacity(0.25)" }, { filter: "opacity(0.25)", offset: 0.6 }, { filter: "opacity(1)" }], {
          duration: 1600,
          easing: EASE,
        }),
      );
      Promise.all(animations.map((a) => a.finished)).then(finish, finish);
    })
    .catch(finish);

  return finish;
}
