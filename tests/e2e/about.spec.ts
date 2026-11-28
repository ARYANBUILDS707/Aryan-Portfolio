import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { about } from "../../content/about";
import { finalLayout, settle } from "./helpers";

/**
 * M3 About & Tech Stack: the second block of the continuous root page
 * (docs/references/02-about.png, docs/CONTENT.md About, docs/ARCHITECTURE.md).
 */

type Box = { x: number; y: number; w: number; h: number };

async function tileBoxes(page: Page): Promise<Box[]> {
  return page.locator(".tech-tile > div").evaluateAll((els) =>
    els.map((el) => {
      const b = el.getBoundingClientRect();
      return { x: b.x, y: b.y, w: b.width, h: b.height };
    }),
  );
}

const overlaps = (a: Box, b: Box) =>
  a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

async function noHorizontalOverflow(page: Page) {
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
}

test("renders the approved About copy with a mixed-case heading", async ({
  page,
}) => {
  await page.goto("/#about");
  // One h1 for the whole page (the Home name); About's heading is an h2.
  await expect(page.locator("h1")).toHaveCount(1);
  const heading = page.getByRole("heading", { level: 2, name: about.heading });
  await expect(heading).toBeVisible();
  // Mixed case: the heading must not be uppercased by CSS.
  expect(
    await heading.evaluate((el) => getComputedStyle(el).textTransform),
  ).toBe("none");

  const intro = page.locator('section[aria-labelledby="about-heading"]');
  await expect(intro.getByText(about.eyebrow, { exact: true })).toBeVisible();
  for (const paragraph of about.paragraphs) {
    await expect(intro.getByText(paragraph, { exact: true })).toBeVisible();
  }
  await expect(intro.locator("blockquote")).toHaveText(about.signature);
  await expect(
    page.getByRole("heading", { level: 3, name: about.techHeading }),
  ).toBeVisible();
});

test("/about redirects to the About section of the root page", async ({
  page,
}) => {
  const response = await page.request.get("/about", { maxRedirects: 0 });
  expect(response.status()).toBe(308);
  expect(response.headers()["location"]).toBe("/#about");
  await page.goto("/#about");
  await expect(page).toHaveURL("/#about");
  await expect(page.locator("#about")).toBeInViewport();
});

test("About is the active section when in view", async ({ page, isMobile }) => {
  await page.goto("/#about");
  await expect(page.locator("#about")).toBeInViewport();
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
  }
  const active = page.locator('a[aria-current="page"]:visible');
  await expect(active).toHaveCount(1);
  await expect(active).toHaveText("About");
  await expect(active).toHaveAttribute("href", "/#about");
  // Achievements stays in the navigation (absent from the reference image).
  await expect(
    page.getByRole("link", { name: "Achievements", exact: true }).first(),
  ).toBeAttached();
});

test("lists the ten featured technologies in order, each with a logo", async ({
  page,
}) => {
  await page.goto("/#about");
  const items = page.locator(
    'section[aria-labelledby="tech-stack-heading"] ul > li',
  );
  await expect(items).toHaveCount(10);
  await expect(items).toHaveText(about.featuredTech.map((t) => t.name));
  for (let i = 0; i < 10; i++) {
    const logo = items.nth(i).locator('[aria-hidden="true"]').last();
    await expect(logo.locator("svg, img")).toHaveCount(1);
  }
});

test("images load optimised; the tile art is fetched once", async ({
  page,
}) => {
  const tileRequests: string[] = [];
  page.on("request", (req) => {
    if (req.url().includes("tech-tile-trimmed")) tileRequests.push(req.url());
  });
  await page.goto("/#about");

  const cabin = page.getByRole("img", { name: about.cabinAlt });
  await expect(cabin).toBeVisible();
  await expect
    .poll(() => cabin.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(1);
  expect(
    await cabin.evaluate((el: HTMLImageElement) => el.currentSrc),
  ).toContain("/_next/image");

  // Ten tiles, one shared optimised image.
  await page.locator(".tech-tile").last().scrollIntoViewIfNeeded();
  const tileSrcs = await page
    .locator(".tech-tile__art")
    .evaluateAll((els) => els.map((el) => (el as HTMLImageElement).currentSrc));
  expect(tileSrcs).toHaveLength(10);
  expect(new Set(tileSrcs).size).toBe(1);
  await page.waitForLoadState("networkidle");
  expect(tileRequests.length).toBe(1);

  // Decorative landscape: hidden from assistive tech, loaded, full width.
  const landscape = page.locator("#about .landscape-footer");
  await expect(landscape).toHaveAttribute("aria-hidden", "true");
  await landscape.scrollIntoViewIfNeeded();
  const img = landscape.locator("img");
  await expect(img).toHaveAttribute("alt", "");
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(1);
});

test.describe("desktop and tablet: staggered tiles", () => {
  test.skip(({ isMobile }) => isMobile, "wide viewports");

  for (const [width, height] of [
    [1920, 1080],
    [1672, 941],
    [1440, 900],
    [1280, 800],
    [1024, 768],
    [768, 1024],
  ] as const) {
    test(`${width}×${height}: two offset rows of five, all separate`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/#about");
      await finalLayout(page);
      await page.evaluate(() => document.fonts.ready);
      const tiles = await tileBoxes(page);
      expect(tiles).toHaveLength(10);
      const upper = tiles.slice(0, 5);
      const lower = tiles.slice(5);
      const cx = (b: Box) => b.x + b.w / 2;

      // Upper row left to right; lower row below it.
      for (let i = 1; i < 5; i++) {
        expect(cx(upper[i]!)).toBeGreaterThan(cx(upper[i - 1]!));
        expect(cx(lower[i]!)).toBeGreaterThan(cx(lower[i - 1]!));
      }
      const upperBottom = Math.max(...upper.map((b) => b.y + b.h));
      const lowerTop = Math.min(...lower.map((b) => b.y));
      expect(lowerTop).toBeGreaterThan(Math.min(...upper.map((b) => b.y)));
      expect(lowerTop).toBeGreaterThan(upperBottom - upper[0]!.h * 0.5);

      // Staggered: each lower tile sits between two upper tiles (the last
      // one to the right of the upper row's last tile).
      for (let i = 0; i < 5; i++) {
        expect(cx(lower[i]!)).toBeGreaterThan(cx(upper[i]!));
        if (i < 4) expect(cx(lower[i]!)).toBeLessThan(cx(upper[i + 1]!));
      }

      // Visible separation: no two tiles touch.
      for (let i = 0; i < 10; i++)
        for (let j = i + 1; j < 10; j++)
          expect(overlaps(tiles[i]!, tiles[j]!), `tiles ${i}/${j}`).toBe(false);

      await noHorizontalOverflow(page);
    });
  }

  for (const [width, height] of [
    [1920, 1080],
    [1672, 941],
    [1512, 982],
    [1440, 900],
    [1280, 800],
  ] as const) {
    test(`${width}×${height}: About fills one viewport below the sticky header`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/#about");
      await finalLayout(page);
      await page.evaluate(() => document.fonts.ready);
      // Wait for the (smooth) anchor scroll to settle under the header.
      await expect
        .poll(() =>
          page.evaluate(() => {
            const a = document.getElementById("about")?.getBoundingClientRect();
            const h = document.querySelector("header")?.getBoundingClientRect();
            return a && h ? Math.abs(a.top - h.height) <= 1 : false;
          }),
        )
        .toBe(true);
      const m = await page.evaluate(() => {
        const about = document.getElementById("about");
        const header = document.querySelector("header");
        if (!about || !header) throw new Error("missing");
        const a = about.getBoundingClientRect();
        const tiles = [...document.querySelectorAll(".tech-tile")].map(
          (t) => t.getBoundingClientRect().bottom,
        );
        return {
          top: a.top,
          height: a.height,
          headerH: header.getBoundingClientRect().height,
          tilesBottom: Math.max(...tiles),
        };
      });
      // Lands just under the sticky header and is exactly one viewport tall
      // below it: the whole composition is visible at once, as in M3.
      expect(m.top).toBeCloseTo(m.headerH, 0);
      expect(m.height).toBeCloseTo(height - m.headerH, 0);
      expect(m.tilesBottom).toBeLessThanOrEqual(height);
    });
  }

  test("768×1024 passes axe (stacked tablet layout)", async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/#about");
    await settle(page);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("phones: wrapping tile grid", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("tiles wrap into centred rows inside the frame, without overlap", async ({
    page,
  }) => {
    // Layout geometry only: load without an anchor so no smooth scroll moves
    // the page between measurements.
    await page.goto("/");
    await finalLayout(page);
    await page.evaluate(() => document.fonts.ready);
    const tiles = await tileBoxes(page);
    expect(tiles).toHaveLength(10);
    const frame = await page.locator(".site-frame").boundingBox();
    if (!frame) throw new Error("frame missing");
    const rows = new Set(tiles.map((b) => Math.round(b.y)));
    expect(rows.size).toBeGreaterThanOrEqual(3);
    expect(rows.size).toBeLessThanOrEqual(5);
    for (const b of tiles) {
      expect(b.x).toBeGreaterThanOrEqual(frame.x);
      expect(b.x + b.w).toBeLessThanOrEqual(frame.x + frame.width);
      expect(b.w).toBeGreaterThanOrEqual(100);
    }
    for (let i = 0; i < 10; i++)
      for (let j = i + 1; j < 10; j++)
        expect(overlaps(tiles[i]!, tiles[j]!)).toBe(false);
    // Cabin first, then the text, stacked (both measured at one instant).
    const stack = await page.evaluate((alt) => {
      const cabin = document.querySelector(`img[alt="${alt}"]`);
      const heading = document.getElementById("about-heading");
      if (!cabin || !heading) throw new Error("intro missing");
      return {
        cabinBottom: cabin.getBoundingClientRect().bottom,
        headingTop: heading.getBoundingClientRect().top,
      };
    }, about.cabinAlt);
    expect(stack.headingTop).toBeGreaterThan(stack.cabinBottom);
    await noHorizontalOverflow(page);
  });
});

test("the landscape belongs to About, never to the Home section", async ({
  page,
}) => {
  await page.goto("/");
  // About, Projects, Experience, Achievements and Contact each have one;
  // Home never does.
  await expect(page.locator(".landscape-footer")).toHaveCount(5);
  await expect(page.locator("#home .landscape-footer")).toHaveCount(0);
  await expect(page.locator("#about .landscape-footer")).toHaveCount(1);
  // About's dissolves at the bottom (Projects follows); Projects' copy is
  // mirrored so the scenery never reads as a repeat.
  await expect(page.locator("#about .landscape-footer")).toHaveClass(
    /landscape-footer--fade-bottom/,
  );
  await expect(page.locator("#projects .landscape-footer")).toHaveClass(
    /landscape-footer--mirror/,
  );
});
