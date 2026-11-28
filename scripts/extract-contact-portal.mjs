/**
 * Derives the Contact portal artwork from the supplied mockup
 * (public/images/contact/contact-portal.png, 1672×941: a complete Contact UI
 * mock-up with the header, heading, cards, buttons and footer text baked in,
 * so it is never shipped or used as a background).
 *
 * Kept: the stone portal with its purple energy, lanterns, vines and </> sign,
 * the steps, chest, flowers, the grassy cliff and the tree at the left edge.
 * Removed: every piece of UI or text (by crop and erase zones) and the
 * mockup's own sky, mountains and clouds behind the portal (its sky is a
 * lighter blue than the page sky, so it is matted out and the shared page sky
 * shows through instead).
 *
 * The sky is removed with a binary sky matte, not colour-to-alpha: the grey
 * stone sits on a blue sky, and colour-to-alpha would give the stone itself
 * partial transparency. Sky = clearly blue pixels (g well above r, b well
 * above g), grown from the crop's sky region so blue-lit stone inside the
 * portal is never touched. The matte edge is feathered by one pixel and edge
 * pixels lose their blue fringe.
 *
 * Re-run: `node scripts/extract-contact-portal.mjs [previewDir]`
 * Output: public/images/contact/contact-portal-scene.png
 */
import { createRequire } from "node:module";
const sharp = createRequire(process.cwd() + "/package.json")("sharp");

const SRC = "public/images/contact/contact-portal.png";
const OUT = "public/images/contact/contact-portal-scene.png";

// Crop (mockup px, inclusive): inside the mockup's frame line (x ≥ 10), below
// its header bar (y ≥ 86) and above the footer text (y ≤ 838); right edge past
// the cliff.
const X0 = 10;
const X1 = 779;
const Y0 = 86;
const Y1 = 838;

/*
 * Erase zones [x0, y0, x1, y1] (mockup px): the heading and subtitle (x ≥ 390
 * above the portal), the lime divider, and the mockup's background on the
 * right of the portal (cloud, snowy mountain, far forest), which the shared
 * landscape replaces.
 */
const ERASE = [
  [390, 86, 779, 292],
  [640, 292, 779, 345],
  [606, 345, 779, 655],
  // The far forest beyond the cliff, right of the portal's flowers.
  [700, 655, 779, 700],
];

const { data, info } = await sharp(SRC)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const W = info.width;
const w = X1 - X0 + 1;
const h = Y1 - Y0 + 1;
const rgb = (x, y) => {
  const i = (y * W + x) * 3;
  return [data[i], data[i + 1], data[i + 2]];
};
const erased = (x, y) =>
  ERASE.some(([a, b, c, d]) => x >= a && x <= c && y >= b && y <= d);

/**
 * Sky, haze or cloud: bright and blue-dominant, with green at least red.
 * The portal's purple-lit stone has more red than green, and grey stone is
 * barely bluer than it is red, so neither qualifies.
 */
const isSkyColour = ([r, g, b]) =>
  b >= 150 && g >= r + 5 && b >= g + 8 && b - r >= 25;

// 1. Sky matte: flood-fill from every erased pixel and from the crop's top
//    row through sky-coloured pixels only, so enclosed blue-ish details
//    inside the portal or stone are never removed.
const sky = new Uint8Array(w * h);
const stack = [];
for (let y = Y0; y <= Y1; y++) {
  for (let x = X0; x <= X1; x++) {
    const j = (y - Y0) * w + (x - X0);
    if (erased(x, y)) {
      sky[j] = 1;
      stack.push(j);
    } else if (y === Y0 && isSkyColour(rgb(x, y))) {
      sky[j] = 1;
      stack.push(j);
    }
  }
}
while (stack.length) {
  const j = stack.pop();
  const cx = j % w;
  const cy = (j / w) | 0;
  for (const [dx, dy] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    const nx = cx + dx;
    const ny = cy + dy;
    if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
    const k = ny * w + nx;
    if (sky[k]) continue;
    if (isSkyColour(rgb(nx + X0, ny + Y0))) {
      sky[k] = 1;
      stack.push(k);
    }
  }
}

// 2. Drop small islands of kept pixels floating in the sky (stray specks
//    and half-matted haze), and fill small holes of sky inside the art.
function components(keep) {
  const seen = new Uint8Array(w * h);
  const out = [];
  for (let s = 0; s < w * h; s++) {
    if (seen[s] || !keep(s)) continue;
    const comp = [];
    const st = [s];
    seen[s] = 1;
    while (st.length) {
      const j = st.pop();
      comp.push(j);
      const cx = j % w;
      const cy = (j / w) | 0;
      for (const [dx, dy] of [
        [1, 0],
        [-1, 0],
        [0, 1],
        [0, -1],
      ]) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        const k = ny * w + nx;
        if (!seen[k] && keep(k)) {
          seen[k] = 1;
          st.push(k);
        }
      }
    }
    out.push(comp);
  }
  return out;
}
for (const comp of components((j) => !sky[j])) {
  if (comp.length < 400) for (const j of comp) sky[j] = 1;
}
for (const comp of components((j) => sky[j] === 1)) {
  // Sky pockets fully enclosed by art and tiny: keep them as art.
  const touchesEdge = comp.some((j) => {
    const x = j % w;
    const y = (j / w) | 0;
    return x === 0 || y === 0 || x === w - 1 || y === h - 1;
  });
  if (!touchesEdge && comp.length < 60) for (const j of comp) sky[j] = 0;
}

// 3. Feathered alpha (3×3 average of the binary matte) and defringe: edge
//    pixels are un-blended from the local sky colour by their alpha, so no
//    light-blue halo remains against the darker page sky.
const out = Buffer.alloc(w * h * 4);
const localSky = (cx, cy) => {
  let r = 0;
  let g = 0;
  let b = 0;
  let n = 0;
  for (let dy = -3; dy <= 3; dy++)
    for (let dx = -3; dx <= 3; dx++) {
      const nx = cx + dx;
      const ny = cy + dy;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
      if (!sky[ny * w + nx] || erased(nx + X0, ny + Y0)) continue;
      const c = rgb(nx + X0, ny + Y0);
      r += c[0];
      g += c[1];
      b += c[2];
      n++;
    }
  return n ? [r / n, g / n, b / n] : null;
};
for (let cy = 0; cy < h; cy++) {
  for (let cx = 0; cx < w; cx++) {
    const j = cy * w + cx;
    let keep = 0;
    let n = 0;
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) {
        const nx = cx + dx;
        const ny = cy + dy;
        if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
        n++;
        if (!sky[ny * w + nx]) keep++;
      }
    let a = sky[j] ? 0 : keep / n;
    if (a === 0) continue;
    let c = rgb(cx + X0, cy + Y0);
    if (a < 1) {
      a = Math.max(a, 0.55);
      const bg = localSky(cx, cy);
      if (bg) {
        c = c.map((v, k) =>
          Math.round(Math.min(255, Math.max(0, bg[k] + (v - bg[k]) / a))),
        );
      }
    }
    const o = j * 4;
    out[o] = c[0];
    out[o + 1] = c[1];
    out[o + 2] = c[2];
    out[o + 3] = Math.round(a * 255);
  }
}

await sharp(out, { raw: { width: w, height: h, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(OUT);
console.log({ out: OUT, width: w, height: h });

// Optional preview over the page sky colour (scene-low, #015caf).
if (process.argv[2]) {
  await sharp({
    create: {
      width: w,
      height: h,
      channels: 3,
      background: { r: 1, g: 92, b: 175 },
    },
  })
    .composite([{ input: OUT }])
    .png()
    .toFile(`${process.argv[2]}/prev-contact-portal.png`);
}
