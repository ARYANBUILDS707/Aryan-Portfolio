/**
 * Derives the Achievements trophy artwork from the supplied mockup
 * (public/images/achievements/trophy.png, a full UI mock-up that is never
 * shipped as a background): colour-to-alpha against the mockup's navy card
 * fill, so only the trophy, laurels, pedestal and grass are kept (no text,
 * border, ribbon or sparkles).  Re-run: `node scripts/extract-trophy-art.mjs`
 * (optionally pass a folder to also write previews over the card fill).
 * Outputs: trophy-scene.png (left) and trophy-grass-right.png.
 */
import { createRequire } from "node:module";
const sharp = createRequire(process.cwd() + "/package.json")("sharp");
const src = "public/images/achievements/trophy.png";
const OUT = "public/images/achievements";
// The card's navy fill in the mockup (and the --color-achievement-fill token).
// The mockup card fill is a vertical gradient (measured on navy-only pixels
// down the card): y -> [r, g, b]. The CSS card fill uses the same stops.
const STOPS = [
  [331, 1, 37, 67],
  [435, 1, 39, 68],
  [480, 1, 40, 70],
  [525, 0, 41, 74],
  [570, 0, 45, 81],
  [615, 0, 48, 86],
  [660, 1, 51, 89],
  [705, 3, 53, 92],
  [753, 3, 54, 94],
];
const bgAt = (y) => {
  if (y <= STOPS[0][0]) return STOPS[0].slice(1);
  for (let i = 1; i < STOPS.length; i++) {
    if (y <= STOPS[i][0]) {
      const t = (y - STOPS[i - 1][0]) / (STOPS[i][0] - STOPS[i - 1][0]);
      return [1, 2, 3].map(
        (k) => STOPS[i - 1][k] + (STOPS[i][k] - STOPS[i - 1][k]) * t,
      );
    }
  }
  return STOPS.at(-1).slice(1);
};
const THRESH = 0.075;
const { data, info } = await sharp(src)
  .removeAlpha()
  .raw()
  .toBuffer({ resolveWithObject: true });
const W = info.width;
const rgb = (x, y) => [
  data[(y * W + x) * 3],
  data[(y * W + x) * 3 + 1],
  data[(y * W + x) * 3 + 2],
];
const isCream = ([r, g, b]) => r > 215 && g > 200 && b > 125 && b < 235;

function cut({ x0, y0, x1, y1, erase = [], borderSide }) {
  const w = x1 - x0 + 1,
    h = y1 - y0 + 1;
  const out = Buffer.alloc(w * h * 4);
  for (let y = y0; y <= y1; y++) {
    // Mockup card border (cream, stepped at the corners): find its run near
    // the cut's outer edge and drop everything up to and through it.
    let dropTo = null;
    if (borderSide === "left") {
      let seen = false,
        last = -1;
      for (let x = x0; x < x0 + 50 && x <= x1; x++) {
        if (isCream(rgb(x, y))) {
          seen = true;
          last = x;
        } else if (seen) break;
      }
      if (seen) dropTo = last + 3;
    } else if (borderSide === "right") {
      let seen = false,
        first = Infinity;
      for (let x = x1; x > x1 - 50 && x >= x0; x--) {
        if (isCream(rgb(x, y))) {
          seen = true;
          first = x;
        } else if (seen) break;
      }
      if (seen) dropTo = first - 3;
    }
    const BG = bgAt(y);
    for (let x = x0; x <= x1; x++) {
      const i = ((y - y0) * w + (x - x0)) * 4;
      const erased = erase.some(
        ([ex0, ey0, ex1, ey1]) => x >= ex0 && x <= ex1 && y >= ey0 && y <= ey1,
      );
      const corner = borderSide === "left" && y < 376 && x <= 306;
      const gone =
        erased ||
        corner ||
        (dropTo !== null &&
          (borderSide === "left" ? x <= dropTo : x >= dropTo));
      if (gone) continue;
      const c = rgb(x, y);
      // Shadowed or slightly lighter navy (the mockup's soft vignette) is
      // background: one-sided, so the golden glow (brighter) is kept.
      if (
        [0, 1, 2].every((k) => c[k] - BG[k] >= -24 && c[k] - BG[k] <= 6) &&
        c[2] > c[0] + 25
      )
        continue;
      // Colour-to-alpha against the card navy: the least opacity that
      // reproduces the pixel exactly when composited over BG.
      let a = 0;
      for (let k = 0; k < 3; k++) {
        a = Math.max(
          a,
          c[k] >= BG[k]
            ? (c[k] - BG[k]) / (255 - BG[k])
            : (BG[k] - c[k]) / BG[k],
        );
      }
      if (a < THRESH) continue;
      for (let k = 0; k < 3; k++) {
        out[i + k] = Math.round(
          Math.min(255, Math.max(0, BG[k] + (c[k] - BG[k]) / a)),
        );
      }
      out[i + 3] = Math.round(Math.min(1, a) * 255);
    }
  }
  // Despeckle: drop tiny disconnected specks (stray mockup pixels).
  const seen = new Uint8Array(w * h);
  for (let start = 0; start < w * h; start++) {
    if (seen[start] || out[start * 4 + 3] === 0) continue;
    const stack = [start],
      comp = [];
    seen[start] = 1;
    while (stack.length) {
      const i = stack.pop();
      comp.push(i);
      const cx = i % w,
        cy = (i / w) | 0;
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          const nx = cx + dx,
            ny = cy + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const j = ny * w + nx;
          if (!seen[j] && out[j * 4 + 3] !== 0) {
            seen[j] = 1;
            stack.push(j);
          }
        }
    }
    if (comp.length < 80) for (const i of comp) out[i * 4 + 3] = 0;
  }
  // Soften the ragged edge of the glow halo: box-blur the alpha of faint
  // pixels only (crisp artwork edges are left untouched).
  const alpha = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) alpha[i] = out[i * 4 + 3];
  for (let pass = 0; pass < 2; pass++) {
    const next = alpha.slice();
    for (let y = 1; y < h - 1; y++)
      for (let x = 1; x < w - 1; x++) {
        const i = y * w + x;
        if (alpha[i] >= 90) continue;
        let sum = 0;
        for (let dy = -1; dy <= 1; dy++)
          for (let dx = -1; dx <= 1; dx++) sum += alpha[i + dy * w + dx];
        next[i] = Math.round(sum / 9);
      }
    alpha.set(next);
  }
  for (let i = 0; i < w * h; i++) {
    out[i * 4 + 3] = alpha[i];
    // Pixels that gained alpha from the blur take a nearby navy-neutral
    // gold-ish halo colour: reuse their own (or zero) colour, which at low
    // alpha is imperceptible; give them the local mean to avoid black fringes.
    if (
      alpha[i] > 0 &&
      out[i * 4] === 0 &&
      out[i * 4 + 1] === 0 &&
      out[i * 4 + 2] === 0
    ) {
      let r = 0,
        g = 0,
        b = 0,
        n = 0;
      const cx = i % w,
        cy = (i / w) | 0;
      for (let dy = -2; dy <= 2; dy++)
        for (let dx = -2; dx <= 2; dx++) {
          const nx = cx + dx,
            ny = cy + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          const j = (ny * w + nx) * 4;
          if (out[j + 3] > 0 && (out[j] || out[j + 1] || out[j + 2])) {
            r += out[j];
            g += out[j + 1];
            b += out[j + 2];
            n++;
          }
        }
      if (n) {
        out[i * 4] = r / n;
        out[i * 4 + 1] = g / n;
        out[i * 4 + 2] = b / n;
      }
    }
  }
  return { out, w, h };
}

// Trophy, laurels, pedestal and the left grass platform. Sparkles, ribbon,
// text and badge (x ≥ 740, above the grass) are erased: they are rebuilt in
// HTML/SVG.
const left = cut({
  x0: 261,
  y0: 331,
  x1: 879,
  y1: 753,
  borderSide: "left",
  erase: [[738, 331, 884, 668]],
});
await sharp(left.out, { raw: { width: left.w, height: left.h, channels: 4 } })
  .png({ compressionLevel: 9 })
  .toFile(`${OUT}/trophy-scene.png`);
const right = cut({
  x0: 1253,
  y0: 656,
  x1: 1414,
  y1: 753,
  borderSide: "right",
});
await sharp(right.out, {
  raw: { width: right.w, height: right.h, channels: 4 },
})
  .png({ compressionLevel: 9 })
  .toFile(`${OUT}/trophy-grass-right.png`);
console.log({ left: [left.w, left.h], right: [right.w, right.h] });

// Preview both over the gradient card fill, 2x.
if (process.argv[2])
  for (const [name, f, y0] of [
    ["left", "trophy-scene.png", 331],
    ["right", "trophy-grass-right.png", 656],
  ]) {
    const buf = await sharp(`${OUT}/${f}`).toBuffer();
    const m = await sharp(buf).metadata();
    const bgBuf = Buffer.alloc(m.width * m.height * 3);
    for (let y = 0; y < m.height; y++) {
      const c = bgAt(y0 + y);
      for (let x = 0; x < m.width; x++)
        for (let k = 0; k < 3; k++)
          bgBuf[(y * m.width + x) * 3 + k] = Math.round(c[k]);
    }
    await sharp(bgBuf, {
      raw: { width: m.width, height: m.height, channels: 3 },
    })
      .composite([{ input: buf }])
      .resize({ width: m.width * 2, kernel: "nearest" })
      .png()
      .toFile(`${process.argv[2]}/prev-${name}.png`);
  }
