import { expect, test, type Page } from "@playwright/test";
import { finalLayout } from "./helpers";

/**
 * Seamless environment between sections (docs/DESIGN.md §6, continuous
 * page): each section's art dissolves into the shared page sky (`.env-fade`),
 * then a SectionSeam of open sky separates it from the next section. These
 * checks measure the rendered pixels across every seam, so a hard horizontal
 * edge, a colour jump or clipped art fails the test.
 */

interface Seam {
  from: string;
  to: string;
  /** Sampled column [left, width] as fractions of the viewport width: where
   *  only decorative art (never content) reaches the fade's last third. */
  column: readonly [number, number];
}

const SEAMS: readonly Seam[] = [
  // Home's cliff on the right half.
  { from: "home", to: "about", column: [0.6, 0.32] },
  // About's landscape across the width: the tiles end well above the last
  // third of the fade that the smoothness check reads, and a wide band
  // averages out single pixel-art features (a flower, a trunk).
  { from: "about", to: "projects", column: [0.05, 0.9] },
  // Projects' landscape below the cards, same reasoning.
  { from: "projects", to: "experience", column: [0.05, 0.9] },
  // Experience: the lantern scene and the wide landscape, both dissolving.
  { from: "experience", to: "achievements", column: [0.05, 0.9] },
  // Achievements' landscape (now dissolving at its bottom too) above
  // Contact, whose portal canopy fades in from transparent at its top.
  { from: "achievements", to: "contact", column: [0.05, 0.9] },
];

interface SeamProfile {
  /** Per-row average colour (r, g, b) down the seam band. */
  rows: number[][];
  fromBottom: number;
  toTop: number;
  seamGap: number;
  fadeLength: number;
}

async function seamProfile(page: Page, seam: Seam): Promise<SeamProfile> {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await finalLayout(page);
  await page.evaluate(() => {
    for (const img of document.querySelectorAll("img[loading=lazy]")) {
      (img as HTMLImageElement).loading = "eager";
    }
  });
  await page.waitForLoadState("networkidle");

  // Centre the seam in the viewport (below the sticky header).
  const geo = await page.evaluate(({ from, to }) => {
    const a = document.getElementById(from);
    const b = document.getElementById(to);
    if (!a || !b) throw new Error("sections missing");
    const seamMid =
      (a.getBoundingClientRect().bottom + b.getBoundingClientRect().top) / 2 +
      window.scrollY;
    window.scrollTo({
      top: seamMid - window.innerHeight / 2,
      behavior: "instant",
    });
    const probe = document.createElement("div");
    probe.style.height = "var(--seam-fade)";
    document.body.append(probe);
    const fadeLength = probe.getBoundingClientRect().height;
    probe.remove();
    return {
      fromBottom: a.getBoundingClientRect().bottom,
      toTop: b.getBoundingClientRect().top,
      fadeLength,
      width: window.innerWidth,
    };
  }, seam);
  await page.waitForTimeout(200);

  // The seam's art-only column, from where the fade starts to the first rows
  // of the next section.
  const x = Math.round(geo.width * seam.column[0]);
  const w = Math.max(8, Math.round(geo.width * seam.column[1]));
  const top = Math.max(0, Math.round(geo.fromBottom - geo.fadeLength));
  const bottom = Math.round(geo.toTop + 10);
  const shot = await page.screenshot({
    clip: { x, y: top, width: w, height: bottom - top },
    scale: "css", // one image row per CSS pixel, also on 3× phones
  });
  const rows = await page.evaluate(async (b64) => {
    const img = new Image();
    img.src = `data:image/png;base64,${b64}`;
    await img.decode();
    const c = document.createElement("canvas");
    c.width = img.width;
    c.height = img.height;
    const g = c.getContext("2d");
    if (!g) throw new Error("no canvas");
    g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, img.width, img.height).data;
    const out: number[][] = [];
    for (let y = 0; y < img.height; y++) {
      let r = 0;
      let gr = 0;
      let bl = 0;
      for (let xx = 0; xx < img.width; xx++) {
        const i = (y * img.width + xx) * 4;
        r += d[i] ?? 0;
        gr += d[i + 1] ?? 0;
        bl += d[i + 2] ?? 0;
      }
      out.push([r / img.width, gr / img.width, bl / img.width]);
    }
    return out;
  }, shot.toString("base64"));

  return {
    rows,
    fromBottom: geo.fromBottom - top,
    toTop: geo.toTop - top,
    seamGap: geo.toTop - geo.fromBottom,
    fadeLength: geo.fadeLength,
  };
}

const step = (a: number[], b: number[]) =>
  Math.max(...a.map((v, i) => Math.abs(v - (b[i] ?? 0))));

/**
 * Largest row-to-row step over the last third of the fade (art opacity
 * ≤ 45% with the `.env-fade` easing), the section's edge and the open sky
 * down to the next section: where a hard seam would show.
 */
function smoothness(p: SeamProfile): number {
  let worst = 0;
  const from = Math.max(1, Math.round(p.fadeLength * 0.66));
  for (let y = from; y < p.rows.length; y++) {
    worst = Math.max(worst, step(p.rows[y - 1]!, p.rows[y]!));
  }
  return worst;
}

function expectSeamless(p: SeamProfile, label: string) {
  // Fade length scales: 120px floor, about 190u on desktop, 220px cap.
  expect(p.fadeLength).toBeGreaterThanOrEqual(120);
  expect(p.fadeLength).toBeLessThanOrEqual(220);
  // Breathing room between the sections (open sky).
  expect(p.seamGap).toBeGreaterThanOrEqual(40);
  // No sharp row-to-row jump where an artificial edge would appear: the last
  // third of the fade, the section's edge and the open sky after it. (Above
  // that the art is still strong; its own pixel-art edges are the artwork,
  // not a seam.) A real art/sky edge measures 30+.
  expect(smoothness(p), `${label}: largest row-to-row step`).toBeLessThan(8);
  // The art is fully gone at the edge: the section's last rows match the
  // open sky of the seam (one shared background, no colour break).
  const edge = p.rows[Math.round(p.fromBottom) - 2]!;
  const sky = p.rows[Math.round((p.fromBottom + p.toTop) / 2)]!;
  expect(step(edge, sky), `${label}: edge vs seam sky`).toBeLessThan(6);
}

for (const seam of SEAMS) {
  const label = `${seam.from} → ${seam.to}`;

  for (const [width, height] of [
    [1920, 1080],
    [1672, 941],
    [1440, 900],
    [1280, 800],
    [768, 1024],
  ] as const) {
    test.describe(`${width}×${height}`, () => {
      test.skip(({ isMobile }) => isMobile, "desktop project sizes");
      test.use({ viewport: { width, height } });

      test(`${label} dissolves with no hard edge`, async ({ page }) => {
        expectSeamless(await seamProfile(page, seam), label);
      });
    });
  }

  test.describe("phones", () => {
    test.skip(({ isMobile }) => !isMobile, "mobile only");

    test(`${label} dissolves with no hard edge`, async ({ page }) => {
      expectSeamless(await seamProfile(page, seam), label);
    });
  });
}

test("sections are transparent over the one shared page sky", async ({
  page,
}) => {
  await page.goto("/");
  const backgrounds = await page.evaluate(() =>
    [...document.querySelectorAll("[data-section], .section-seam, main")].map(
      (el) => {
        const cs = getComputedStyle(el);
        return `${cs.backgroundColor} ${cs.backgroundImage}`;
      },
    ),
  );
  for (const bg of backgrounds) expect(bg).toBe("rgba(0, 0, 0, 0) none");
  // One seam between each pair of sections (Home, About, Projects,
  // Experience, Achievements, Contact).
  await expect(page.locator(".section-seam")).toHaveCount(5);

  // The page sky (frame and gutter gradients) has a fixed span, never the
  // document height, so adding a section can't recolour the ones above.
  const sky = await page.evaluate(() => {
    const frame = document.querySelector(".site-frame");
    if (!frame) throw new Error("frame missing");
    const [, gradientSize] = getComputedStyle(frame).backgroundSize.split(",");
    const bodySize = getComputedStyle(document.body).backgroundSize;
    return {
      gradientHeight: parseFloat(gradientSize?.trim().split(" ")[1] ?? "NaN"),
      bodyHeight: parseFloat(bodySize.split(" ")[1] ?? "NaN"),
      frameHeight: frame.getBoundingClientRect().height,
    };
  });
  expect(sky.gradientHeight).toBeGreaterThan(0);
  expect(sky.gradientHeight).toBeLessThan(sky.frameHeight);
  expect(sky.bodyHeight).toBeGreaterThan(sky.gradientHeight);
});
