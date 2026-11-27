import { expect, test, type Page } from "@playwright/test";

/**
 * Seamless environment between Home and About (docs/DESIGN.md §6, continuous
 * page): Home's art dissolves into the shared page sky (`.env-fade`), then a
 * SectionSeam of open sky separates it from About. These checks measure the
 * rendered pixels across the seam, so a hard horizontal edge, a colour jump
 * or clipped art fails the test.
 */

interface SeamProfile {
  /** Per-row average colour (r, g, b) down the seam band. */
  rows: number[][];
  homeBottom: number;
  aboutTop: number;
  seamGap: number;
  fadeLength: number;
}

async function seamProfile(page: Page): Promise<SeamProfile> {
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    for (const img of document.querySelectorAll("img[loading=lazy]")) {
      (img as HTMLImageElement).loading = "eager";
    }
  });
  await page.waitForLoadState("networkidle");

  // Centre the seam in the viewport (below the sticky header).
  const geo = await page.evaluate(() => {
    const home = document.getElementById("home");
    const about = document.getElementById("about");
    if (!home || !about) throw new Error("sections missing");
    const seamMid =
      (home.getBoundingClientRect().bottom +
        about.getBoundingClientRect().top) /
        2 +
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
      homeBottom: home.getBoundingClientRect().bottom,
      aboutTop: about.getBoundingClientRect().top,
      fadeLength,
      width: window.innerWidth,
    };
  });
  await page.waitForTimeout(200);

  // A text-free column over the right half (cliff on desktop and phones):
  // from where the fade starts to the first rows of About.
  const x = Math.round(geo.width * 0.6);
  const w = Math.round(geo.width * 0.32);
  const top = Math.max(0, Math.round(geo.homeBottom - geo.fadeLength));
  const bottom = Math.round(geo.aboutTop + 10);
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
    homeBottom: geo.homeBottom - top,
    aboutTop: geo.aboutTop - top,
    seamGap: geo.aboutTop - geo.homeBottom,
    fadeLength: geo.fadeLength,
  };
}

const step = (a: number[], b: number[]) =>
  Math.max(...a.map((v, i) => Math.abs(v - (b[i] ?? 0))));

/**
 * Largest row-to-row step over the last third of the fade (art opacity
 * ≤ 45% with the `.env-fade` easing), Home's edge and the open sky down to
 * About's top: where a hard seam would show.
 */
function smoothness(p: SeamProfile): number {
  let worst = 0;
  const from = Math.max(1, Math.round(p.fadeLength * 0.66));
  for (let y = from; y < p.rows.length; y++) {
    worst = Math.max(worst, step(p.rows[y - 1]!, p.rows[y]!));
  }
  return worst;
}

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

    test("Home dissolves into About with no hard edge", async ({ page }) => {
      const p = await seamProfile(page);
      // Fade length scales: 120px floor, about 190u on desktop, 220px cap.
      expect(p.fadeLength).toBeGreaterThanOrEqual(120);
      expect(p.fadeLength).toBeLessThanOrEqual(220);
      // Breathing room between the sections (open sky).
      expect(p.seamGap).toBeGreaterThanOrEqual(40);

      // No sharp row-to-row jump where an artificial edge would appear: the
      // last third of the fade, Home's edge and the open sky after it. (Above
      // that the painting is still strong; its own pixel-art edges are the
      // artwork, not a seam.) A real art/sky edge measures 30+.
      expect(smoothness(p), "largest row-to-row colour step").toBeLessThan(8);

      // The art is fully gone at Home's edge: the last Home rows match the
      // open sky of the seam (one shared background, no colour break).
      const edge = p.rows[Math.round(p.homeBottom) - 2]!;
      const sky = p.rows[Math.round((p.homeBottom + p.aboutTop) / 2)]!;
      expect(step(edge, sky), "Home edge vs seam sky").toBeLessThan(6);
    });
  });
}

test.describe("phones", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("Home dissolves into About with no hard edge", async ({ page }) => {
    const p = await seamProfile(page);
    expect(p.fadeLength).toBeGreaterThanOrEqual(120);
    expect(p.seamGap).toBeGreaterThanOrEqual(40);
    expect(smoothness(p), "largest row-to-row colour step").toBeLessThan(8);
    const edge = p.rows[Math.round(p.homeBottom) - 2]!;
    const sky = p.rows[Math.round((p.homeBottom + p.aboutTop) / 2)]!;
    expect(step(edge, sky), "Home edge vs seam sky").toBeLessThan(6);
  });
});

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
  // Exactly one seam between the two built sections.
  await expect(page.locator(".section-seam")).toHaveCount(1);
});
