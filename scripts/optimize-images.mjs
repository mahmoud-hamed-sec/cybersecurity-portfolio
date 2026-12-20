// Generates responsive WebP images + copies certificate PDFs into public/ at build time.
// Originals stay in the repo root; only optimized files are deployed.
import sharp from 'sharp';
import { readdir, mkdir, copyFile, stat } from 'node:fs/promises';
import path from 'node:path';
const root = process.cwd();
const imgOut = path.join(root, 'public/images');
const fileOut = path.join(root, 'public/files');
await mkdir(imgOut, { recursive: true });
await mkdir(fileOut, { recursive: true });
const slug = f => path.basename(f, path.extname(f)).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const files = await readdir(root);
let before = 0, after = 0, count = 0;
for (const f of files) {
  const src = path.join(root, f);
  if (/\.(jpe?g|png)$/i.test(f)) {
    const meta = await sharp(src).metadata();
    before += (await stat(src)).size; count++;
    const widths = [...new Set([400, 480, 640, 720, 960].filter(w => w < meta.width).concat(1600))];
    for (const w of widths) {
      const out = path.join(imgOut, `${slug(f)}-${w}.webp`);
      await sharp(src).resize({ width: w, withoutEnlargement: true })
        .webp({ quality: w >= 1600 ? 78 : 72, effort: 5 }).toFile(out);
      if (w === 640 || (w === widths[widths.length - 1] && meta.width <= 640)) after += (await stat(out)).size;
    }
  } else if (/\.pdf$/i.test(f)) {
    await copyFile(src, path.join(fileOut, f));
  }
}
console.log(`images: ${count} originals ${(before/1048576).toFixed(2)} MB -> ~${(after/1048576).toFixed(2)} MB at card size (640w WebP)`);

// Hero photo (new profile picture). Stored base64-encoded so it can be
// committed through text-only tooling; decoded + optimized here at build time.
import { readFile } from 'node:fs/promises';
try {
  const b64 = await readFile(path.join(root, 'assets/hero.jpg.b64'), 'utf8');
  const hero = Buffer.from(b64.replace(/\s/g, ''), 'base64');
  for (const w of [480, 720, 960, 1600]) {
    await sharp(hero).resize({ width: Math.min(w, 1000), withoutEnlargement: true })
      .webp({ quality: 80, effort: 5 }).toFile(path.join(imgOut, `hero-${w}.webp`));
  }
  console.log('hero photo optimized');
} catch (e) { console.warn('hero photo skipped:', e.message); }
