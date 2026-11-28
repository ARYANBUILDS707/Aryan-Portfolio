import { expect, test, type Page } from "@playwright/test";
import { finalLayout } from "./helpers";

/** M2 Home: hero CTAs and the resume PDF (FR-HOME-1, FR-HOME-2). */

const RESUME = "/resume/aryan-singh-resume.pdf";

test("View Resume opens the PDF safely in a new tab", async ({ page }) => {
  await page.goto("/");
  const resume = page.getByRole("link", {
    name: "View Resume (opens in a new tab)",
  });
  await expect(resume).toBeVisible();
  await expect(resume).toHaveAttribute("href", RESUME);
  await expect(resume).toHaveAttribute("target", "_blank");
  await expect(resume).toHaveAttribute("rel", "noopener noreferrer");
});

test("resume PDF is served", async ({ request }) => {
  const response = await request.get(RESUME);
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/pdf");
  const body = await response.body();
  expect(body.subarray(0, 5).toString("latin1")).toBe("%PDF-");
});

test("hero CTAs appear in order: View Resume, then Explore My World", async ({
  page,
}) => {
  await page.goto("/");
  await finalLayout(page);
  const hero = page.locator('section[aria-labelledby="hero-name"]');
  const resumeBox = await hero
    .getByRole("link", { name: /View Resume/ })
    .boundingBox();
  const exploreBox = await hero
    .getByRole("link", { name: "Explore My World" })
    .boundingBox();
  if (!resumeBox || !exploreBox) throw new Error("hero CTAs not rendered");
  // Same row from sm up; stacked (resume first) on narrow phones.
  const sameRow = Math.abs(resumeBox.y - exploreBox.y) <= 1;
  const resumeFirst = sameRow
    ? resumeBox.x < exploreBox.x
    : resumeBox.y < exploreBox.y;
  expect(resumeFirst).toBe(true);
  // Continuous page: Explore My World scrolls to the About section.
  await hero.getByRole("link", { name: "Explore My World" }).click();
  await expect(page).toHaveURL("/#about");
  await expect(page.locator("#about")).toBeInViewport();
});

/** M2 Home scene artwork (FR-HOME-3, NFR-A11Y-4, NFR-RESP-3). */
test.describe("home scene artwork (desktop)", () => {
  test.skip(({ isMobile }) => isMobile, "desktop artwork only");

  test("loads as a decorative, optimised image covering the first viewport", async ({
    page,
  }) => {
    await page.goto("/");
    const scene = page.locator(".home-scene");
    await expect(scene).toBeVisible();
    await expect(scene).toHaveAttribute("aria-hidden", "true");
    const img = scene.locator("img");
    await expect(img).toHaveAttribute("alt", "");
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(1);
    const src = await img.evaluate((el: HTMLImageElement) => el.currentSrc);
    expect(src).toContain("/_next/image");
    expect(src).toContain("home-scene");

    // Art covers the frame across the whole first viewport (no gaps) and is
    // exactly one window tall: it never stretches over the scrolling page.
    const frame = await page.locator(".site-frame").boundingBox();
    const art = await scene.boundingBox();
    const viewport = page.viewportSize();
    if (!frame || !art || !viewport) throw new Error("scene not rendered");
    expect(art.x).toBeLessThanOrEqual(frame.x);
    expect(art.y).toBeLessThanOrEqual(frame.y);
    expect(art.x + art.width).toBeGreaterThanOrEqual(frame.x + frame.width);
    expect(art.y).toBeCloseTo(0, 0);
    expect(art.height).toBeCloseTo(viewport.height, 0);
  });

  test("text and controls stay above the art and the page never scrolls sideways", async ({
    page,
  }) => {
    await page.goto("/");
    await finalLayout(page);
    for (const target of [
      page.locator("#hero-name"),
      page.getByRole("link", { name: /View Resume/ }),
      page.getByRole("link", { name: "Explore My World" }),
      page.getByRole("banner").getByRole("link", { name: "Let’s Build" }),
    ]) {
      const onTop = await target.evaluate((el) => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(
          r.x + r.width / 2,
          r.y + r.height / 2,
        );
        return hit !== null && (el === hit || el.contains(hit));
      });
      expect(onTop).toBe(true);
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

/*
 * M2 phones and tablet portrait: the portrait scene (home-scene-mobile.png)
 * sits under the hero; the desktop scene is neither shown nor downloaded.
 */
const isDesktopArt = (url: string) => url.includes("home-scene.");
const isPortraitArt = (url: string) => url.includes("home-scene-mobile");

async function checkPortraitScene(page: Page) {
  const requests: string[] = [];
  page.on("request", (req) => requests.push(req.url()));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  await page.evaluate(() => document.fonts.ready);

  // Exactly one artwork: the portrait one, optimised by next/image.
  await expect(page.locator(".home-scene")).toBeHidden();
  expect(requests.filter(isDesktopArt)).toEqual([]);
  expect(requests.filter(isPortraitArt).length).toBeGreaterThan(0);
  const art = page.locator(".home-scene-portrait");
  await expect(art).toBeVisible();
  const img = art.locator("img");
  await expect(img).toHaveAttribute("alt", "");
  await expect(art.locator("xpath=..")).toHaveAttribute("aria-hidden", "true");
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(1);
  expect(await img.evaluate((el: HTMLImageElement) => el.currentSrc)).toContain(
    "/_next/image",
  );

  const m = await page.evaluate(() => {
    const rect = (el: Element | null) => {
      if (!el) throw new Error("missing element");
      const b = el.getBoundingClientRect();
      return { x: b.x, y: b.y, w: b.width, h: b.height };
    };
    const tiles = document.querySelectorAll(
      'section[aria-labelledby="hero-name"] ul .pixel-box',
    );
    const ctas = document.querySelectorAll(
      'section[aria-labelledby="hero-name"] > div > a .pixel-box',
    );
    const lastTile = tiles[tiles.length - 1] ?? null;
    const h1 = document.querySelector("h1");
    if (!h1) throw new Error("h1 missing");
    return {
      art: rect(document.querySelector(".home-scene-portrait")),
      frame: rect(document.querySelector(".site-frame")),
      home: rect(document.getElementById("home")),
      lastTile: rect(lastTile),
      ctaHeights: [...ctas].map((el) => el.getBoundingClientRect().height),
      tileWidths: [...tiles].map((el) => el.getBoundingClientRect().width),
      nameSize: parseFloat(getComputedStyle(h1).fontSize),
      overflowX: document.documentElement.scrollWidth - window.innerWidth,
    };
  });

  // Not stretched: the box keeps the painting's 1007×1562 aspect ratio.
  expect(m.art.h / m.art.w).toBeCloseTo(1562 / 1007, 2);
  // Full frame width (border 2px each side) and ends at the bottom of the
  // Home section, where About begins.
  expect(m.art.w).toBeCloseTo(m.frame.w - 4, 0);
  expect(m.art.y + m.art.h).toBeCloseTo(m.home.y + m.home.h, 0);
  // Only the plain-sky top 28% may sit behind the hero: the painted content
  // starts below the last social icon.
  expect(m.art.y + m.art.h * 0.28).toBeGreaterThanOrEqual(
    m.lastTile.y + m.lastTile.h,
  );
  // Readable name and 44px+ touch targets; no sideways scrolling.
  expect(m.nameSize).toBeGreaterThanOrEqual(32);
  for (const h of m.ctaHeights) expect(h).toBeGreaterThanOrEqual(44);
  for (const w of m.tileWidths) expect(w).toBeGreaterThanOrEqual(44);
  expect(m.overflowX).toBeLessThanOrEqual(0);
}

test.describe("home portrait scene on phones", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("portrait art under the hero; desktop art never downloaded", async ({
    page,
  }) => {
    await checkPortraitScene(page);
  });
});

test.describe("home portrait scene on tablet portrait", () => {
  test.skip(({ isMobile }) => isMobile, "tablet viewports");

  for (const [width, height] of [
    [768, 1024],
    [820, 1180],
  ] as const) {
    test(`${width}×${height}: portrait art under the hero, name 64px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await checkPortraitScene(page);
      const nameSize = await page
        .locator("h1")
        .evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
      expect(nameSize).toBeCloseTo(64, 0);
    });
  }
});

test.describe("home desktop scene on tablet landscape", () => {
  test.skip(({ isMobile }) => isMobile, "tablet viewports");

  test("1024×768 uses the desktop art and never downloads the portrait art", async ({
    page,
  }) => {
    const requests: string[] = [];
    page.on("request", (req) => requests.push(req.url()));
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("/");
    await finalLayout(page);
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".home-scene")).toBeVisible();
    await expect(page.locator(".home-scene-portrait")).toBeHidden();
    expect(requests.filter(isPortraitArt)).toEqual([]);
    expect(requests.filter(isDesktopArt).length).toBeGreaterThan(0);
  });
});

/*
 * M2 responsive composition (docs/references/home-desktop.png). Text and art
 * share one scale on every desktop/laptop window: 16:9 and wider use the
 * approved cover layout; taller laptop windows fit the painting to the width,
 * bottom-anchored, with a sky strip above. These checks map the painting's
 * subjects from reference coordinates (1672×941) to the viewport and assert
 * the reference clearances hold.
 */
type Rect = { x: number; y: number; w: number; h: number };

/** Subjects in reference px (measured on the painting). */
const ART = {
  islandTop: { x: 663, y: 283, w: 120, h: 62 },
  islandStalk: { x: 700, y: 345, w: 55, h: 65 },
  castleSlab: { x: 712, y: 420, w: 503, h: 100 },
  waterfall: { x: 918, y: 440, w: 47, h: 330 },
  character: { x: 1150, y: 375, w: 280, h: 305 },
  dog: { x: 1415, y: 485, w: 195, h: 205 },
} satisfies Record<string, Rect>;

const DESKTOP_VIEWPORTS = [
  [2560, 1440],
  [1920, 1080],
  [1672, 941],
  [1512, 982],
  [1440, 900],
  [1366, 768],
  [1280, 800],
  [1280, 720],
  [1280, 1024],
  [1180, 820], // tablet landscape: desktop scene
  [1024, 768],
] as const;

test.describe("responsive desktop composition", () => {
  test.skip(({ isMobile }) => isMobile, "desktop layout only");

  for (const [width, height] of DESKTOP_VIEWPORTS) {
    test(`${width}×${height}: proportions, clearances and visible subjects`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      await finalLayout(page);

      const u = Math.min(width / 1672, height / 941);
      const taller = width / height < 1672 / 941;

      const m = await page.evaluate(() => {
        const box = (el: Element | null) => {
          if (!el) throw new Error("missing element");
          const range = document.createRange();
          range.selectNodeContents(el);
          const b = el.matches("p, #hero-name > span")
            ? range.getBoundingClientRect()
            : el.getBoundingClientRect();
          return { x: b.x, y: b.y, w: b.width, h: b.height };
        };
        const hero = document.querySelector(
          'section[aria-labelledby="hero-name"]',
        );
        if (!hero) throw new Error("hero missing");
        const img = document.querySelector<HTMLImageElement>(".home-scene img");
        const scene = document.querySelector(".home-scene");
        if (!img || !scene) throw new Error("scene missing");
        const cs = getComputedStyle(img);
        const h1 = document.querySelector("h1");
        if (!h1) throw new Error("h1 missing");
        return {
          nameSize: parseFloat(getComputedStyle(h1).fontSize),
          text: [
            ...hero.querySelectorAll("#hero-name > span"),
            ...hero.querySelectorAll(":scope > p"),
            hero.querySelector(':scope > div[aria-hidden="true"]'),
            ...hero.querySelectorAll(":scope > div > a .pixel-box"),
            ...hero.querySelectorAll("ul .pixel-box"),
          ].map(box),
          tiles: [...hero.querySelectorAll("ul .pixel-box")].map(box),
          frame: box(document.querySelector(".site-frame")),
          home: box(document.getElementById("home")),
          // The frame as it reads in the first viewport: down to the old
          // frame edge (gutter + 2px border above the window bottom).
          viewFrameBottom:
            window.innerHeight -
            parseFloat(
              getComputedStyle(
                document.querySelector(".site-gutter") ?? document.body,
              ).paddingBottom,
            ) -
            2,
          scene: box(scene),
          fit: cs.objectFit,
          pos: cs.objectPosition.split(" ").map((v) => parseFloat(v) / 100),
          overflowX: document.documentElement.scrollWidth - window.innerWidth,
        };
      });

      // UI proportions follow the reference unit.
      expect(m.nameSize).toBeCloseTo(88 * u, 0);
      const first = m.tiles[0];
      const last = m.tiles.at(-1);
      if (!first || !last) throw new Error("social tiles missing");
      // Social tiles keep a 44px touch-target floor below 1280px.
      expect(first.w).toBeCloseTo(Math.max(44, 66 * u), 0);
      // Never sideways; Home fills exactly the first viewport (the page
      // continues into About below it).
      expect(m.overflowX).toBeLessThanOrEqual(0);
      expect(m.home.y + m.home.h).toBeCloseTo(height, 0);

      // Art: never stretched; width-fitted + bottom-anchored when taller
      // than 16:9, the approved right-centre cover otherwise.
      expect(m.fit).toBe(taller ? "contain" : "cover");
      const a = (taller ? Math.min : Math.max)(
        m.scene.w / 1672,
        m.scene.h / 941,
      );
      const [px = 0, py = 0] = m.pos;
      const ox = m.scene.x + px * (m.scene.w - 1672 * a);
      const oy = m.scene.y + py * (m.scene.h - 941 * a);
      const place = (r: Rect): Rect => ({
        x: ox + r.x * a,
        y: oy + r.y * a,
        w: r.w * a,
        h: r.h * a,
      });

      // No text, divider, CTA or social tile within 24u of a subject.
      const pad = 24 * u;
      const hits = (t: Rect, r: Rect) =>
        t.x < r.x + r.w + pad &&
        r.x < t.x + t.w + pad &&
        t.y < r.y + r.h + pad &&
        r.y < t.y + t.h + pad;
      for (const name of [
        "islandTop",
        "islandStalk",
        "castleSlab",
        "waterfall",
      ] as const) {
        const placed = place(ART[name]);
        m.text.forEach((t, i) =>
          expect(hits(t, placed), `hero item ${i} vs ${name}`).toBe(false),
        );
      }

      // The developer character and dog stay fully inside the frame, within
      // the first viewport.
      for (const subject of [ART.character, ART.dog]) {
        const r = place(subject);
        expect(r.x).toBeGreaterThanOrEqual(m.frame.x);
        expect(r.x + r.w).toBeLessThanOrEqual(m.frame.x + m.frame.w);
        expect(r.y).toBeGreaterThanOrEqual(m.frame.y);
        expect(r.y + r.h).toBeLessThanOrEqual(m.viewFrameBottom);
      }

      // Spare height: the hero lags the dropped scene by min(40% of the
      // slack, 50u); a quarter of that lag stays under the socials.
      const slack = height - 941 * u;
      const lag = Math.min(slack * 0.4, 50 * u);
      const gap = m.viewFrameBottom - (last.y + last.h);
      if (width >= 1280) {
        expect(Math.abs(gap - (129 * u + 0.25 * lag))).toBeLessThan(6);
      } else {
        // Tablet landscape: px floors make the column slightly taller than
        // the reference proportion; it must still end well inside the frame.
        expect(gap).toBeGreaterThan(48 * u);
      }
    });
  }
});
