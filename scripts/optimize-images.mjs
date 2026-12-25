// Resizes the source photos and screenshots into public/img as WebP.
// Usage: node scripts/optimize-images.mjs <photos-dir> <screenshots-dir>
// The originals are not part of the repository.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [photosDir, shotsDir] = process.argv.slice(2);
if (!photosDir || !shotsDir) {
  console.error("Usage: node scripts/optimize-images.mjs <photos-dir> <screenshots-dir>");
  process.exit(1);
}

const out = path.resolve("public/img");
const p = (name) => path.join(photosDir, `WhatsApp Image 2026-12-25 at ${name}.jpeg`);

// width is the largest size the layout shows (in CSS px) times 1.5, capped by the source.
const photos = [
  { src: p("9.56.20 AM (1)"), out: "ainight-trophy", width: 720 },
  { src: p("9.56.20 AM (2)"), out: "ainight-stage", width: 720 },
  { src: p("9.56.20 AM"), out: "orange-team", width: 960 },
  { src: p("9.56.21 AM (1)"), out: "codeitup-team", width: 720 },
  { src: p("9.56.21 AM (2)"), out: "codeitup-prize", width: 720 },
  // Cropped to remove a person cut off at the left edge.
  { src: p("9.56.21 AM (3)"), out: "ainight-coding", width: 900, extract: { left: 260, top: 0, width: 940, height: 800 } },
  { src: p("9.56.21 AM"), out: "ainight-venue", width: 720 },
  { src: p("9.56.22 AM (1)"), out: "ainight-pair", width: 960 },
  { src: p("9.56.22 AM (2)"), out: "portrait", width: 720 },
  { src: p("9.56.22 AM"), out: "hackathon-table", width: 720 },
  { src: p("9.56.23 AM"), out: "ieeextreme", width: 720 },
];

const shots = ["trustwatt", "cx-pulse", "had-connect", "smarttender"].map((name) => ({
  src: path.join(shotsDir, `${name}.jpg`),
  out: `projects/${name}`,
  width: 1000,
}));

await mkdir(path.join(out, "projects"), { recursive: true });

for (const item of [...photos, ...shots]) {
  let img = sharp(item.src).rotate();
  if (item.extract) img = img.extract(item.extract);
  const file = path.join(out, `${item.out}.webp`);
  const info = await img
    .resize({ width: item.width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(file);
  console.log(`${item.out}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
