// Erzeugt aus den Originalbildern (../bilder, nicht im Git) responsive Varianten:
// AVIF + WebP in mehreren Breiten, dazu einen winzigen Platzhalter.
// Ausgabe: public/_img/* und src/generated/images.json (Manifest für <Img>).
// Bereits erzeugte Varianten werden übersprungen (Dateiname enthält einen Inhalts-Hash).
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, writeFile, access, copyFile } from 'node:fs/promises';
import { join, extname, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { cpus } from 'node:os';
import sharp from 'sharp';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const SRC_DIR = process.env.BILDER_DIR || join(root, '..', 'bilder');
const OUT_DIR = join(root, 'public', '_img');
const MANIFEST = join(root, 'src', 'generated', 'images.json');
const WIDTHS = [320, 480, 640, 800, 1024, 1280, 1600, 2048];
const RASTER = new Set(['.jpg', '.jpeg', '.png', '.webp']);

async function exists(p) {
  try { await access(p); return true; } catch { return false; }
}

async function* walk(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* walk(p);
    else yield p;
  }
}

// Welche Bilder werden im Code verwendet? (String-Literale wie "/ordner/bild.jpg")
async function referencedImages() {
  const refs = new Set();
  const re = /["'`](\/[^"'`\s]+\.(?:jpe?g|png|webp|gif|svg))["'`]/gi;
  for await (const f of walk(join(root, 'src'))) {
    if (!/\.(tsx?|astro|mjs|js)$/.test(f) || f.includes(`${join('src', 'generated')}`)) continue;
    const text = await readFile(f, 'utf8');
    for (const m of text.matchAll(re)) {
      // Dateien, die direkt in public/ liegen (Favicon, App-Icons), nicht verarbeiten
      if (!m[1].startsWith('/_img/') && !(await exists(join(root, 'public', m[1])))) refs.add(m[1]);
    }
  }
  return [...refs].sort();
}

function slugify(p) {
  return basename(p, extname(p))
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'bild';
}

async function processImage(ref) {
  const src = join(SRC_DIR, ref);
  if (!(await exists(src))) return { ref, missing: true };
  const ext = extname(ref).toLowerCase();
  const buf = await readFile(src);
  const hash = createHash('sha1').update(buf).digest('hex').slice(0, 10);
  const name = `${slugify(ref)}-${hash}`;

  if (!RASTER.has(ext)) {
    // SVG/GIF unverändert ausliefern
    const out = `${name}${ext}`;
    if (!(await exists(join(OUT_DIR, out)))) await copyFile(src, join(OUT_DIR, out));
    return { ref, entry: { src: `/_img/${out}` } };
  }

  const meta = await sharp(buf).rotate().metadata();
  // Nach EXIF-Drehung können Breite/Höhe vertauscht sein
  const swap = (meta.orientation ?? 1) >= 5;
  const w = swap ? meta.height : meta.width;
  const h = swap ? meta.width : meta.height;
  const alpha = Boolean(meta.hasAlpha);
  const widths = WIDTHS.filter((x) => x < w);
  if (widths.length === 0 || w <= 2048) widths.push(Math.min(w, 2048));
  const uniq = [...new Set(widths)].sort((a, b) => a - b);

  for (const width of uniq) {
    for (const [fmt, opts] of [['avif', { quality: 52, effort: 4 }], ['webp', { quality: 76, effort: 4 }]]) {
      const out = join(OUT_DIR, `${name}-${width}.${fmt}`);
      if (await exists(out)) continue;
      await sharp(buf).rotate().resize({ width, withoutEnlargement: true })[fmt](opts).toFile(out);
    }
  }

  let ph;
  if (!alpha) {
    const tiny = await sharp(buf).rotate().resize({ width: 16 }).webp({ quality: 40 }).toBuffer();
    ph = `data:image/webp;base64,${tiny.toString('base64')}`;
  }
  return { ref, entry: { base: `/_img/${name}`, w, h, widths: uniq, alpha, ph } };
}

async function pool(items, n, fn) {
  const results = [];
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await fn(items[idx]);
      process.stdout.write(`\rBilder: ${results.filter(Boolean).length}/${items.length}`);
    }
  }));
  process.stdout.write('\n');
  return results;
}

await mkdir(OUT_DIR, { recursive: true });
await mkdir(dirname(MANIFEST), { recursive: true });
const refs = await referencedImages();
const results = await pool(refs, Math.max(2, cpus().length - 1), processImage);
const manifest = {};
const missing = [];
for (const r of results) {
  if (r.missing) missing.push(r.ref);
  else manifest[r.ref] = r.entry;
}
await writeFile(MANIFEST, JSON.stringify(manifest, null, 1));
if (missing.length) {
  console.error(`Fehlende Originalbilder in ${SRC_DIR}:\n  ${missing.join('\n  ')}`);
  process.exit(1);
}
console.log(`${Object.keys(manifest).length} Bilder bereit.`);
