import { readdir, mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const sourceRoot = path.join(root, "source-images");
const outputRoot = path.join(root, "public", "images");
const widths = [640, 1024, 1600];
const supported = new Set([".jpg", ".jpeg", ".png", ".webp", ".tiff"]);

async function exists(dir) {
  try {
    await stat(dir);
    return true;
  } catch {
    return false;
  }
}

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await walk(full)));
    } else if (supported.has(path.extname(entry.name).toLowerCase())) {
      files.push(full);
    }
  }
  return files;
}

async function optimizeBrandBlueprint() {
  const src = path.join(
    root,
    "client-assets",
    "logo",
    "spaceline-blueprint-linework.png"
  );
  const out = path.join(
    root,
    "public",
    "brand",
    "spaceline-blueprint-linework.webp"
  );
  if (!(await exists(src))) return;
  await mkdir(path.dirname(out), { recursive: true });
  await sharp(src)
    .resize({ width: 1400, withoutEnlargement: true })
    .webp({ quality: 50, alphaQuality: 70, effort: 6 })
    .toFile(out);
  const info = await stat(out);
  console.log(
    `Blueprint WebP ready: public/brand/spaceline-blueprint-linework.webp (${(
      info.size / 1024
    ).toFixed(1)} KB)`
  );
}

async function generateOgImage() {
  const logoSrc = path.join(
    root,
    "client-assets",
    "logo",
    "spaceline-logo-charcoal.png"
  );
  const blueprintSrc = path.join(
    root,
    "client-assets",
    "logo",
    "spaceline-blueprint-linework.png"
  );
  const out = path.join(root, "public", "brand", "og-image.png");

  if (!(await exists(logoSrc))) return;
  await mkdir(path.dirname(out), { recursive: true });

  // Clean architectural 1200x630 share card matching the printed business card (beige + charcoal rule frame with gap)
  const frameSvg = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="630" fill="#E9DED5"/>
      <rect x="0" y="542" width="1200" height="88" fill="#FFFFFF"/>
      <line x1="64" y1="64" x2="64" y2="494" stroke="#2B2B29" stroke-width="2"/>
      <line x1="64" y1="494" x2="1136" y2="494" stroke="#2B2B29" stroke-width="2"/>
      <line x1="1136" y1="64" x2="1136" y2="494" stroke="#2B2B29" stroke-width="2"/>
      <line x1="64" y1="64" x2="732" y2="64" stroke="#2B2B29" stroke-width="2"/>
      <line x1="1064" y1="64" x2="1136" y2="64" stroke="#2B2B29" stroke-width="2"/>
      <text x="108" y="408" font-family="Arial, sans-serif" font-size="30" font-weight="300" letter-spacing="0.4" fill="#2B2B29">Designing Spaces, Defining Futures</text>
      <text x="108" y="454" font-family="Arial, sans-serif" font-size="18" letter-spacing="4" fill="#2B2B29">ARCHITECTURE  |  INTERIORS  |  ENTERPRISES</text>
      <text x="64" y="594" font-family="Arial, sans-serif" font-size="18" letter-spacing="1.5" fill="#2B2B29">Spaceline Architects  —  Pune, Maharashtra  ·  Est. 2020</text>
      <text x="1136" y="594" text-anchor="end" font-family="Arial, sans-serif" font-size="18" fill="#2B2B29">+91 95528 95005</text>
    </svg>
  `);

  const logoResized = await sharp(logoSrc)
    .resize({ width: 340, withoutEnlargement: true })
    .toBuffer();

  const layers = [{ input: logoResized, left: 734, top: 146 }];

  if (await exists(blueprintSrc)) {
    const bp = await sharp(blueprintSrc)
      .resize({ width: 700, withoutEnlargement: true })
      .extract({ left: 0, top: 0, width: 700, height: 482 })
      .ensureAlpha()
      .linear([1, 1, 1, 0.14], [0, 0, 0, 0])
      .toBuffer();
    layers.unshift({ input: bp, left: 0, top: 60 });
  }

  await sharp(frameSvg)
    .composite(layers)
    .png({ compressionLevel: 9 })
    .toFile(out);

  const info = await stat(out);
  console.log(
    `OG share image ready: public/brand/og-image.png (1200x630, ${(
      info.size / 1024
    ).toFixed(1)} KB)`
  );
}

async function optimizeLogos() {
  const logoDir = path.join(root, "client-assets", "logo");
  const outDir = path.join(root, "public", "brand");
  await mkdir(outDir, { recursive: true });
  for (const variant of ["spaceline-logo-charcoal", "spaceline-logo-white"]) {
    const src = path.join(logoDir, `${variant}.png`);
    const out = path.join(outDir, `${variant}-sm.webp`);
    if (!(await exists(src))) continue;
    await sharp(src)
      .resize({ width: 280, withoutEnlargement: true })
      .webp({ quality: 90, alphaQuality: 96, effort: 5 })
      .toFile(out);
    const info = await stat(out);
    console.log(`Logo WebP ready: public/brand/${variant}-sm.webp (${(info.size / 1024).toFixed(1)} KB)`);
  }
  const whiteSrc = path.join(logoDir, "spaceline-logo-white.png");
  const whiteMdOut = path.join(outDir, "spaceline-logo-white-md.webp");
  if (await exists(whiteSrc)) {
    await sharp(whiteSrc)
      .resize({ width: 640, withoutEnlargement: true })
      .webp({ quality: 92, alphaQuality: 96, effort: 5 })
      .toFile(whiteMdOut);
    const info = await stat(whiteMdOut);
    console.log(`Logo WebP ready: public/brand/spaceline-logo-white-md.webp (${(info.size / 1024).toFixed(1)} KB)`);
  }
}

await optimizeBrandBlueprint();
await optimizeLogos();
await generateOgImage();

if (!(await exists(sourceRoot))) {
  console.log(
    "No source-images/ directory yet — skipping responsive photo generation."
  );
  process.exit(0);
}

const files = await walk(sourceRoot);
if (files.length === 0) {
  console.log(
    "source-images/ is empty — skipping responsive photo generation."
  );
  process.exit(0);
}

await mkdir(outputRoot, { recursive: true });

for (const file of files) {
  const rel = path.relative(sourceRoot, file);
  const parsed = path.parse(rel);
  const targetDir = path.join(outputRoot, parsed.dir);
  await mkdir(targetDir, { recursive: true });

  const image = sharp(file);
  const metadata = await image.metadata();
  const originalWidth = metadata.width ?? 1600;
  const targets = widths.filter((w) => w < originalWidth);
  targets.push(Math.min(originalWidth, 1920));

  for (const width of targets) {
    const baseName = `${parsed.name}-${width}`;
    await sharp(file)
      .resize({ width, withoutEnlargement: true })
      .avif({ quality: 62, effort: 4 })
      .toFile(path.join(targetDir, `${baseName}.avif`));

    await sharp(file)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 78, effort: 4 })
      .toFile(path.join(targetDir, `${baseName}.webp`));
  }

  console.log(`Optimized ${rel} -> ${targets.join(", ")}px (AVIF + WebP)`);
}
