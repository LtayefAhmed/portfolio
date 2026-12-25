// On each full load of the home page, a stack of photos is dealt into a fan over the name, holds long enough
// to be seen, then folds into the name. It does not replay on client-side navigation back to the page, it
// starts after the page is painted, and any click, key or scroll skips it.
const PHOTOS = [
  "/img/ainight-coding.webp",
  "/img/codeitup-team.webp",
  "/img/tsyp-team.webp",
  "/img/orange-table.webp",
  "/img/ieeextreme.webp",
  "/img/ainight-stage.webp",
];
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const IN_OUT = "cubic-bezier(0.65, 0, 0.35, 1)";
const CARD = { width: 210, height: 280 };
const DEAL_GAP = 120; // ms between two cards being dealt
const DEAL = 650; // ms for one card to reach its place in the fan
const FOLD_AT = 2200; // ms from the start when every card folds into the name
const FOLD = 650; // ms for the fold
const LOAD_LIMIT = 2500; // ms to wait for the photos before skipping the intro

let played = false;

export function play(hero: HTMLElement, name: HTMLElement): () => void {
  if (played || window.scrollY > 40) return () => {};
  played = true;

  const layer = document.createElement("div");
  layer.setAttribute("aria-hidden", "true");
  layer.className = "pointer-events-none absolute inset-x-0 top-0 z-10";
  const nameRect = name.getBoundingClientRect();
  const heroRect = hero.getBoundingClientRect();
  const centerX = nameRect.left - heroRect.left + nameRect.width / 2;
  const centerY = nameRect.top - heroRect.top + nameRect.height / 2;
  // The fan uses most of the hero width without running off the screen.
  const step = Math.min(220, (heroRect.width - CARD.width - 80) / (PHOTOS.length - 1));

  const imgs = PHOTOS.map((src) => {
    const img = new Image();
    img.src = src;
    img.alt = "";
    img.decoding = "async";
    img.className = "absolute border border-line object-cover shadow-2xl";
    img.style.width = `${CARD.width}px`;
    img.style.height = `${CARD.height}px`;
    img.style.left = `${centerX - CARD.width / 2}px`;
    img.style.top = `${centerY - CARD.height / 2}px`;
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
    window.removeEventListener("pointerdown", finish);
    window.removeEventListener("keydown", finish);
    window.removeEventListener("wheel", finish);
  };

  window.addEventListener("pointerdown", finish, { once: true });
  window.addEventListener("keydown", finish, { once: true });
  window.addEventListener("wheel", finish, { once: true, passive: true });

  const ready = Promise.all(imgs.map((img) => img.decode()));
  const timeout = new Promise((_, reject) => setTimeout(reject, LOAD_LIMIT));

  Promise.race([ready, timeout])
    .then(() => {
      if (done || window.scrollY > 40) return finish();
      hero.appendChild(layer);
      const n = imgs.length;
      const total = FOLD_AT + FOLD;

      animations = imgs.map((img, i) => {
        const spread = i - (n - 1) / 2;
        const x = spread * step;
        const y = Math.abs(spread) * 14;
        const rot = spread * 4;
        const delay = i * DEAL_GAP;
        const duration = total - delay;
        const placed = DEAL / duration;
        const fold = (FOLD_AT - delay) / duration;
        return img.animate(
          [
            { opacity: 0, transform: `translate(${-x * 0.2}px, 120px) scale(0.85) rotate(${-rot * 3}deg)`, offset: 0, easing: EASE },
            { opacity: 1, transform: `translate(${x}px, ${y}px) scale(1) rotate(${rot}deg)`, offset: placed },
            { opacity: 1, transform: `translate(${x * 0.96}px, ${y}px) scale(1) rotate(${rot}deg)`, offset: fold, easing: IN_OUT },
            { opacity: 0, transform: "translate(0, 0) scale(0.2) rotate(0deg)", offset: 1 },
          ],
          { duration, delay, fill: "forwards" },
        );
      });
      animations.push(
        name.animate(
          [
            { opacity: 0.18 },
            { opacity: 0.18, offset: FOLD_AT / total },
            { opacity: 1, offset: 1 },
          ],
          { duration: total, easing: IN_OUT },
        ),
      );
      Promise.all(animations.map((a) => a.finished)).then(finish, finish);
    })
    .catch(finish);

  return finish;
}
