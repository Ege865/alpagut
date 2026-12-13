// Alpagut tanıtım videosu: scene.html'i kare kare yakalar, Chrome'un kendi
// H.264 kodlayıcısıyla (WebCodecs) MP4'e çevirir. ffmpeg gerekmez.
//
//   npm run render                 -> out/alpagut-tanitim.mp4
//   node render.mjs --stills 2,9   -> out/stills/*.jpg (belirli saniyelerden kareler)
//   npm run preview                -> http://localhost:4590/video/scene.html#play
import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '..');
const out = path.join(here, 'out');
const PORT = 4590;
const W = 1920, H = 1080, FPS = 30;
const CHROME = process.env.CHROME ?? '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const args = process.argv.slice(2);
const flag = (n) => { const i = args.indexOf(n); return i < 0 ? null : (args[i + 1] ?? ''); };

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.webp': 'image/webp', '.avif': 'image/avif', '.png': 'image/png', '.woff2': 'font/woff2', '.mp4': 'video/mp4' };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');
  if (req.method === 'POST' && url.pathname === '/save') {
    const name = path.basename(url.searchParams.get('name') || 'video.mp4');
    const chunks = [];
    for await (const c of req) chunks.push(c);
    await fs.mkdir(out, { recursive: true });
    const file = path.join(out, name);
    await fs.writeFile(file, Buffer.concat(chunks));
    res.end(file);
    return;
  }
  const file = path.resolve(root, '.' + decodeURIComponent(url.pathname));
  if (!file.startsWith(root + path.sep)) { res.statusCode = 403; res.end(); return; }
  try {
    const body = await fs.readFile(file);
    res.setHeader('content-type', types[path.extname(file)] ?? 'application/octet-stream');
    res.end(body);
  } catch { res.statusCode = 404; res.end(); }
});
await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
const base = `http://localhost:${PORT}`;

if (args.includes('--serve')) {
  console.log(`${base}/video/scene.html#play`);
} else {
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: true, args: ['--hide-scrollbars', '--force-color-profile=srgb'] });
  try {
    const scene = await browser.newPage();
    await scene.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
    scene.on('pageerror', (e) => console.error('scene:', e.message));
    await scene.goto(`${base}/video/scene.html`, { waitUntil: 'networkidle0' });
    await scene.waitForFunction('window.__ready === true', { timeout: 30000 });
    const duration = await scene.evaluate(() => window.__duration);
    const shot = () => scene.screenshot({ type: 'jpeg', quality: 94, clip: { x: 0, y: 0, width: W, height: H }, encoding: 'base64', optimizeForSpeed: true });

    const stills = flag('--stills');
    if (stills !== null) {
      await fs.mkdir(path.join(out, 'stills'), { recursive: true });
      for (const t of stills.split(',').map(Number)) {
        await scene.evaluate((t) => window.__seek(t), t);
        const b64 = await shot();
        const f = path.join(out, 'stills', `t${String(t).replace('.', '_')}.jpg`);
        await fs.writeFile(f, Buffer.from(b64, 'base64'));
        console.log(f);
      }
    } else {
      const enc = await browser.newPage();
      enc.on('pageerror', (e) => console.error('encoder:', e.message));
      enc.on('console', (m) => console.log('encoder:', m.text()));
      await enc.goto(`${base}/video/encoder.html`);
      await enc.waitForFunction('window.__encReady === true');
      const info = await enc.evaluate((o) => window.initEnc(o), { w: W, h: H, fps: FPS, bitrate: 16_000_000, audio: !args.includes('--silent'), duration, whooshes: [13.2, 40.2] });
      const frames = Math.round(duration * FPS);
      const t0 = Date.now();
      for (let i = 0; i < frames; i++) {
        await scene.evaluate((t) => window.__seek(t), i / FPS);
        const b64 = await shot();
        await enc.evaluate((b, i) => window.addFrame(b, i), b64, i);
        if (i % 150 === 0) console.log(`kare ${i}/${frames}  ${((Date.now() - t0) / 1000).toFixed(0)} sn`);
      }
      const name = flag('--name') || 'alpagut-tanitim.mp4';
      const r = await enc.evaluate((n) => window.finish(n), name);
      console.log('kaydedildi:', r.saved, (r.bytes / 1e6).toFixed(1) + ' MB', 'ses:', info.audio ? JSON.stringify(r.audio) : 'yok');
    }
  } finally {
    await browser.close();
    server.close();
  }
}
