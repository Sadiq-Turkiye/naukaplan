import fs from 'node:fs';
import path from 'node:path';

/** Resolves an image in /public by base name, trying each common extension.
 *
 *  Runs at build time (server components only), so dropping a file into
 *  /public/services/ and rebuilding is enough — no code change needed. Returns
 *  '' when nothing matches, which makes the caller fall back to the branded
 *  placeholder rather than rendering a broken image.
 *
 *  Example: findImage('services', 'cfd') -> '/services/cfd.webp'
 */
const EXTENSIONS = ['webp', 'avif', 'jpg', 'jpeg', 'png'];

export function findImage(dir, base) {
  if (!base) return '';
  for (const ext of EXTENSIONS) {
    const rel = `${dir}/${base}.${ext}`;
    if (fs.existsSync(path.join(process.cwd(), 'public', rel))) return `/${rel}`;
  }
  return '';
}
