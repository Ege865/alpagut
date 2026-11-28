// Prepares brand assets from the team's supplied images (src/assets/raw).
// 1. Traces the logo (mark + wordmark) to SVG paths.
// 2. Removes the baked-in logo and labels from the two photo plates so the
//    page can set them as real, accessible, animatable elements.
// Run: npm run assets
import sharp from 'sharp';
import potrace from 'potrace';
import { writeFile, mkdir } from 'node:fs/promises';
import { promisify } from 'node:util';

const trace = promisify(potrace.trace);
const RAW = 'src/assets/raw';
const OUT = 'src/assets/brand';
const PUB = 'public/img';
await mkdir(OUT, { recursive: true });
await mkdir(PUB, { recursive: true });

/* ---------- 1. Logo ---------- */
async function traceLogo() {
  const img = sharp(`${RAW}/logo-white.webp`);
  const { data, info } = await img.clone().extractChannel(0).raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const rowInk = new Array(H).fill(0);
  let minX = W, maxX = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (data[y * W + x] < 128) { rowInk[y]++; if (x < minX) minX = x; if (x > maxX) maxX = x; }
  }
  // split mark / wordmark on the widest blank band
  const ys = rowInk.map((v, i) => [v, i]).filter(([v]) => v > 0).map(([, i]) => i);
  let gapStart = 0, gapLen = 0;
  for (let i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] > gapLen) { gapLen = ys[i] - ys[i - 1]; gapStart = ys[i - 1]; }
  const parts = { mark: [ys[0], gapStart], word: [gapStart + gapLen, ys[ys.length - 1]] };
  const result = {};
  for (const [name, [y0, y1]] of Object.entries(parts)) {
    let x0 = W, x1 = 0;
    for (let y = y0; y <= y1; y++) for (let x = 0; x < W; x++) if (data[y * W + x] < 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
    const pad = 4;
    const box = { left: x0 - pad, top: y0 - pad, width: x1 - x0 + pad * 2 + 1, height: y1 - y0 + pad * 2 + 1 };
    // upscale before tracing for smoother curves
    const scale = 3;
    const buf = await sharp(`${RAW}/logo-white.webp`).extractChannel(0).extract(box)
      .resize(box.width * scale, box.height * scale, { kernel: 'lanczos3' }).png().toBuffer();
    const svg = await trace(buf, { threshold: 140, turdSize: 20, optTolerance: 0.3, alphaMax: 1 });
    const d = svg.match(/ d="([^"]+)"/)[1];
    result[name] = { d, w: box.width * scale, h: box.height * scale };
  }
  await writeFile(`${OUT}/logo.json`, JSON.stringify(result));
  const favicon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${result.mark.w} ${result.mark.h}"><path fill="#003CB3" fill-rule="evenodd" d="${result.mark.d}"/></svg>`;
  await writeFile('public/favicon.svg', favicon);
  console.log('logo traced', Object.fromEntries(Object.entries(result).map(([k, v]) => [k, [v.w, v.h]])));
}

/* ---------- 2. Clean plates ---------- */
const lum = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

async function cleanPlate(file, rules, outName) {
  const { data, info } = await sharp(`${RAW}/${file}`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height;
  const mask = new Uint8Array(W * H);
  const boxes = {};
  for (const rule of rules) {
    if (rule.band) continue;
    const [x0, y0, x1, y1] = rule.rect;
    let bx0 = W, by0 = H, bx1 = 0, by1 = 0;
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const i = (y * W + x) * 3, r = data[i], g = data[i + 1], b = data[i + 2];
      if (rule.test(r, g, b)) {
        mask[y * W + x] = 1;
        if (x < bx0) bx0 = x; if (x > bx1) bx1 = x; if (y < by0) by0 = y; if (y > by1) by1 = y;
      }
    }
    if (rule.id) boxes[rule.id] = { x: bx0 / W, y: by0 / H, w: (bx1 - bx0 + 1) / W, h: (by1 - by0 + 1) / H };
  }
  // dilate
  const dil = (m, r) => {
    const o = new Uint8Array(m);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (m[y * W + x])
      for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx >= 0 && yy >= 0 && xx < W && yy < H) o[yy * W + xx] = 1;
      }
    return o;
  };
  const m = dil(mask, 4);
  // multi-scale diffusion fill: average known neighbours, grow inward
  const px = new Float32Array(W * H * 3);
  for (let i = 0; i < W * H * 3; i++) px[i] = data[i];
  // band fill: interpolate each column between the rows just outside the band,
  // then blur along x so no column streaks remain (used behind cards)
  for (const rule of rules.filter((r) => r.band)) {
    const [x0, y0, x1, y1] = rule.rect;
    const avg = (x, ys) => [0, 1, 2].map((c) => ys.reduce((a, y) => a + data[(y * W + x) * 3 + c], 0) / ys.length);
    const tmp = [];
    for (let x = x0; x <= x1; x++) {
      const top = avg(x, [y0 - 4, y0 - 3, y0 - 2]);
      const bot = avg(x, [y1 + 2, y1 + 3, y1 + 4]);
      const colv = [];
      for (let y = y0; y <= y1; y++) {
        const t = (y - y0) / (y1 - y0);
        const e = t * t * (3 - 2 * t);
        colv.push([0, 1, 2].map((c) => top[c] * (1 - e) + bot[c] * e));
      }
      tmp.push(colv);
    }
    const R2 = rule.blur ?? 40;
    for (let xi = 0; xi < tmp.length; xi++) for (let yi = 0; yi <= y1 - y0; yi++) {
      const acc = [0, 0, 0]; let n = 0;
      for (let k = Math.max(0, xi - R2); k <= Math.min(tmp.length - 1, xi + R2); k++) { acc[0] += tmp[k][yi][0]; acc[1] += tmp[k][yi][1]; acc[2] += tmp[k][yi][2]; n++; }
      const p = (y0 + yi) * W + (x0 + xi);
      // feather into the original at the band's left/right edges
      const edge = Math.min(xi, tmp.length - 1 - xi);
      const f = rule.feather ? Math.min(1, edge / rule.feather) : 1;
      for (let c = 0; c < 3; c++) px[p * 3 + c] = px[p * 3 + c] * (1 - f) + (acc[c] / n) * f;
    }
  }
  let known = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) known[i] = m[i] ? 0 : 1;
  let remaining = m.reduce((a, b) => a + b, 0);
  const R = 2;
  while (remaining > 0) {
    const next = new Uint8Array(known);
    let filled = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const p = y * W + x;
      if (known[p]) continue;
      let s0 = 0, s1 = 0, s2 = 0, n = 0;
      for (let dy = -R; dy <= R; dy++) for (let dx = -R; dx <= R; dx++) {
        const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        const q = yy * W + xx;
        if (!known[q]) continue;
        s0 += px[q * 3]; s1 += px[q * 3 + 1]; s2 += px[q * 3 + 2]; n++;
      }
      if (n >= 3) { px[p * 3] = s0 / n; px[p * 3 + 1] = s1 / n; px[p * 3 + 2] = s2 / n; next[p] = 1; filled++; }
    }
    known = next; remaining -= filled;
    if (!filled) break;
  }
  // smooth the filled area a little and add fine grain so it sits in the photo
  const out = Buffer.alloc(W * H * 3);
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5);
  for (let p = 0; p < W * H; p++) for (let c = 0; c < 3; c++) {
    let v = px[p * 3 + c];
    if (m[p]) v += rnd() * 5;
    out[p * 3 + c] = Math.max(0, Math.min(255, Math.round(v)));
  }
  const base = sharp(out, { raw: { width: W, height: H, channels: 3 } });
  await base.clone().webp({ quality: 84 }).toFile(`${PUB}/${outName}.webp`);
  await base.clone().avif({ quality: 58 }).toFile(`${PUB}/${outName}.avif`);
  await base.clone().resize(980).webp({ quality: 80 }).toFile(`${PUB}/${outName}-980.webp`);
  await base.clone().resize(980).avif({ quality: 55 }).toFile(`${PUB}/${outName}-980.avif`);
  console.log(outName, 'cleaned', boxes);
  return boxes;
}

const saturatedBlue = (r, g, b) => b - r > 115 && b > 110;
const logoEdge = (r, g, b) => b - r > 70;
const ink = (limit) => (r, g, b) => lum(r, g, b) < limit;

await traceLogo();

const heroBoxes = await cleanPlate('hero-eagle.webp', [
  { id: 'mark', rect: [600, 190, 1080, 560], test: saturatedBlue },
  { rect: [600, 190, 1080, 560], test: logoEdge },
  { id: 'word', rect: [550, 565, 1120, 625], test: saturatedBlue },
  { rect: [550, 560, 1120, 630], test: (r, g, b) => b - r > 35 && lum(r, g, b) < 225 },
  { rect: [50, 40, 410, 76], test: ink(165) },       // top-left label
  { rect: [1285, 40, 1640, 76], test: ink(165) },    // top-right label
  { rect: [50, 455, 400, 552], test: ink(170) },     // left tagline
  { rect: [1606, 290, 1644, 650], test: ink(190) },  // right rail
  { rect: [812, 866, 864, 912], test: (r, g, b) => lum(r, g, b) > 150 }, // chevron (light on mist)
], 'hero-plate');

const skyBoxes = await cleanPlate('sky.webp', [
  { id: 'mark', rect: [700, 330, 960, 545], test: (r, g, b) => r < 60 && b - r > 60 },
  { id: 'word', rect: [590, 550, 1080, 605], test: (r, g, b) => b - r > 70 && lum(r, g, b) < 120 },
], 'sky-plate');

const rolesBoxes = await cleanPlate('roles.webp', [
  { id: 'mark', rect: [700, 55, 965, 292], test: saturatedBlue },
  { rect: [700, 55, 965, 292], test: logoEdge },
  { id: 'word', rect: [590, 278, 1080, 334], test: (r, g, b) => b - r > 35 && lum(r, g, b) < 225 },
  // rules: thick segment, slanted step, thin fading line (mirrored right)
  { rect: [0, 198, 336, 210], test: (r, g, b) => lum(r, g, b) < 185 },
  { rect: [312, 202, 640, 211], test: (r, g, b) => lum(r, g, b) < 233 },
  { rect: [1335, 198, 1671, 210], test: (r, g, b) => lum(r, g, b) < 185 },
  { rect: [1030, 202, 1360, 211], test: (r, g, b) => lum(r, g, b) < 233 },
  // cards: each card's own rectangle, so the gaps keep the real sky
  ...[[59, 353], [375, 668], [689, 982], [1004, 1298], [1321, 1613]].map(([x0, x1]) => ({ rect: [x0, 391, x1, 781], band: true, blur: 30 })),
], 'roles-plate');

// mountain foot of the role visual, used under the phone sponsor section
await sharp(`${PUB}/roles-plate.webp`).extract({ left: 0, top: 785, width: 1672, height: 156 }).webp({ quality: 82 }).toFile(`${PUB}/roles-foot.webp`);

await writeFile(`${OUT}/plates.json`, JSON.stringify({ hero: heroBoxes, sky: skyBoxes, roles: rolesBoxes }, null, 2));
