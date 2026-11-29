// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

// Content-Security-Policy for a static host that cannot send headers (GitHub Pages):
// after the build, hash every inline script on each page and write the policy into
// the page's <meta http-equiv="Content-Security-Policy" content="__CSP__">.
function cspMeta() {
  const walk = async (dir) => (await readdir(dir, { withFileTypes: true })).flatMap((e) =>
    e.isDirectory() ? [] : e.name.endsWith('.html') ? [join(dir, e.name)] : []);
  const allHtml = async (dir) => {
    const out = await walk(dir);
    for (const e of await readdir(dir, { withFileTypes: true })) if (e.isDirectory()) out.push(...(await allHtml(join(dir, e.name))));
    return out;
  };
  return {
    name: 'csp-meta',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        for (const file of await allHtml(fileURLToPath(dir))) {
          let html = await readFile(file, 'utf8');
          if (!html.includes('__CSP__')) continue;
          const hashes = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>([\s\S]*?)<\/script>/g)]
            .map((m) => `'sha256-${createHash('sha256').update(m[1]).digest('base64')}'`);
          const policy = [
            "default-src 'self'",
            `script-src 'self' ${hashes.join(' ')}`.trim(),
            "style-src 'self' 'unsafe-inline'",
            "img-src 'self' data:",
            "font-src 'self'",
            "connect-src 'self'",
            "object-src 'none'",
            "frame-src 'none'",
            "base-uri 'self'",
            "form-action 'none'",
            'upgrade-insecure-requests',
          ].join('; ');
          html = html.replace('__CSP__', policy);
          await writeFile(file, html);
        }
      },
    },
  };
}

// Address: scripts/deploy.sh sets SITE and BASE_PATH. With a custom domain
// (public/CNAME) the site lives at the domain root, otherwise under /alpagut/.
export default defineConfig({
  site: process.env.SITE ?? 'https://example.github.io',
  base: process.env.BASE_PATH ?? '/',
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [cspMeta()],
  vite: { plugins: [tailwindcss()] },
});
