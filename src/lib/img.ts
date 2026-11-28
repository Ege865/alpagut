import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

// URL for a file in public/img with a content hash, so browsers fetch a new
// copy whenever the image changes (GitHub Pages caches files for 10 minutes).
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
const cache = new Map<string, string>();

export function img(name: string) {
  if (!cache.has(name)) {
    const file = readFileSync(join(process.cwd(), 'public', 'img', name));
    const v = createHash('sha1').update(file).digest('hex').slice(0, 8);
    cache.set(name, `${base}img/${name}?v=${v}`);
  }
  return cache.get(name)!;
}
