// Makes small WebP thumbnails of your full-quality certificate PNGs.
// Runs automatically before `npm run dev` and `npm run build`. Originals are never touched.
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';

const src = 'public/certs', out = 'public/certs/thumbs';
const skip = new Set(['in-progress.png', 'missing.png']);
await mkdir(out, { recursive: true });
let made = 0;
for (const f of await readdir(src)) {
  if (!/\.(png|jpe?g)$/i.test(f) || skip.has(f)) continue;
  const dst = `${out}/${f.replace(/\.\w+$/, '')}.webp`;
  const fresh = await stat(dst).then(async (d) => d.mtimeMs > (await stat(`${src}/${f}`)).mtimeMs).catch(() => false);
  if (fresh) continue; // already up to date
  await sharp(`${src}/${f}`).resize({ width: 520, withoutEnlargement: true }).webp({ quality: 72 }).toFile(dst);
  made++;
}
console.log(`thumbnails: ${made} created`);
