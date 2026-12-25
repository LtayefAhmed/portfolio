// Resizes the source photos, cut-outs and screenshots into public/img as WebP (and AVIF for the cut-outs).
// Usage: node scripts/optimize-images.mjs <photos-dir> <screenshots-dir> [only-these-outputs,...]
// The originals are not part of the repository.
import { mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const [photosDir, shotsDir, onlyArg] = process.argv.slice(2);
const only = onlyArg ? new Set(onlyArg.split(",")) : null;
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
  { src: p("9.56.21 AM (1)"), out: "codeitup-team", width: 720 },
  { src: p("9.56.21 AM (2)"), out: "codeitup-prize", width: 720 },
  // Cropped to remove a person cut off at the left edge.
  { src: p("9.56.21 AM (3)"), out: "ainight-coding", width: 900, extract: { left: 260, top: 0, width: 940, height: 800 } },
  { src: p("9.56.21 AM"), out: "ainight-venue", width: 720 },
  { src: p("9.56.22 AM (1)"), out: "ainight-pair", width: 960 },
  { src: p("9.56.22 AM (2)"), out: "portrait", width: 720 },
  { src: p("9.56.22 AM"), out: "hackathon-table", width: 720 },
  { src: p("9.56.23 AM"), out: "ieeextreme", width: 720 },
  // 3:4 crop of the Orange hackathon table photo on Ahmed and the teammate beside him, for the phone photo fan.
  {
    src: path.join(photosDir, "954681768_4449537672024103_3514545501756876361_n.jpg"),
    out: "orange-pair",
    width: 720,
    extract: { left: 965, top: 469, width: 801, height: 1067 },
  },
];

// Photos for the 4:5 frame of the result cards, at 800x1000.
const framed = [
  // Portrait source: a plain 4:5 crop that keeps the sign, the team and the certificate.
  { src: path.join(photosDir, "IMG_4312.JPG"), out: "tsyp-team", extract: { left: 0, top: 150, width: 3024, height: 3780 } },
  // Landscape source with four people across the whole width: the full photo sits in the frame over a
  // blurred, darkened copy of itself, so nobody is cropped out.
  { src: path.join(photosDir, "954681768_4449537672024103_3514545501756876361_n.jpg"), out: "orange-table", contain: true, extract: { left: 34, top: 91, width: 1786, height: 1445 } },
];
const FRAME = { width: 800, height: 1000 };

const shots = ["trustwatt", "cx-pulse", "had-connect", "smarttender"].map((name) => ({
  src: path.join(shotsDir, `${name}.jpg`),
  out: `projects/${name}`,
  width: 1000,
}));

// Full-body cut-outs (transparent PNGs) for the hero, About and Contact, at two heights: 1600 px for
// desktop and 900 px for phones, in AVIF and WebP. Transparent padding is trimmed first.
const poses = ["hero", "about", "laptop"].map((name) => ({ src: path.join(photosDir, "hero", `pose-${name}.png`), out: `pose-${name}` }));
const POSE_HEIGHTS = [1600, 900];

await mkdir(path.join(out, "projects"), { recursive: true });

for (const item of poses) {
  if (only && !only.has(item.out)) continue;
  const trimmed = await sharp(item.src).trim({ threshold: 1 }).toBuffer();
  for (const h of POSE_HEIGHTS) {
    const base = sharp(trimmed).resize({ height: h, withoutEnlargement: true });
    const avif = await base.clone().avif({ quality: 58, effort: 6 }).toFile(path.join(out, `${item.out}-${h}.avif`));
    const webp = await base.clone().webp({ quality: 82, alphaQuality: 90, effort: 6 }).toFile(path.join(out, `${item.out}-${h}.webp`));
    console.log(`${item.out}-${h} ${avif.width}x${avif.height} avif ${(avif.size / 1024).toFixed(0)} KB, webp ${(webp.size / 1024).toFixed(0)} KB`);
  }
}

for (const item of framed) {
  if (only && !only.has(item.out)) continue;
  const file = path.join(out, `${item.out}.webp`);
  let img;
  if (item.contain) {
    const backdrop = await sharp(item.src).rotate().resize({ ...FRAME, fit: "cover" }).blur(28).modulate({ brightness: 0.5 }).toBuffer();
    const photo = await sharp(item.src).rotate().extract(item.extract).resize({ width: FRAME.width }).toBuffer();
    const { height } = await sharp(photo).metadata();
    img = sharp(backdrop).composite([{ input: photo, top: Math.round((FRAME.height - height) / 2), left: 0 }]);
  } else {
    img = sharp(item.src).rotate().extract(item.extract).resize(FRAME);
  }
  const info = await img.webp({ quality: 80, effort: 6 }).toFile(file);
  console.log(`${item.out}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}

for (const item of [...photos, ...shots]) {
  if (only && !only.has(item.out)) continue;
  let img = sharp(item.src).rotate();
  if (item.extract) img = img.extract(item.extract);
  const file = path.join(out, `${item.out}.webp`);
  const info = await img
    .resize({ width: item.width, withoutEnlargement: true })
    .webp({ quality: 78, effort: 6 })
    .toFile(file);
  console.log(`${item.out}.webp ${info.width}x${info.height} ${(info.size / 1024).toFixed(0)} KB`);
}
