import { expect, test } from "@playwright/test";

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
  await hero.getByRole("link", { name: "Explore My World" }).click();
  await expect(page).toHaveURL("/about");
});

/** M2 Home scene artwork (FR-HOME-3, NFR-A11Y-4, NFR-RESP-3). */
test.describe("home scene artwork (desktop, xl+)", () => {
  test.skip(({ isMobile }) => isMobile, "desktop artwork only");

  test("loads as a decorative, optimised image covering the frame", async ({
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

    // Art covers the whole frame interior (no gaps).
    const frame = await page.locator(".site-frame").boundingBox();
    const art = await scene.boundingBox();
    if (!frame || !art) throw new Error("frame or scene not rendered");
    expect(art.x).toBeLessThanOrEqual(frame.x);
    expect(art.y).toBeLessThanOrEqual(frame.y);
    expect(art.x + art.width).toBeGreaterThanOrEqual(frame.x + frame.width);
    expect(art.y + art.height).toBeGreaterThanOrEqual(frame.y + frame.height);
  });

  test("text and controls stay above the art and the page never scrolls sideways", async ({
    page,
  }) => {
    await page.goto("/");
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

  test("below xl the desktop art is hidden and never downloaded", async ({
    page,
  }) => {
    const sceneRequests: string[] = [];
    page.on("request", (req) => {
      if (req.url().includes("home-scene")) sceneRequests.push(req.url());
    });
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".home-scene")).toBeHidden();
    expect(sceneRequests).toEqual([]);
  });
});

test.describe("home scene on phones (mobile art pending)", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("desktop art is not shown or downloaded on mobile", async ({ page }) => {
    const sceneRequests: string[] = [];
    page.on("request", (req) => {
      if (req.url().includes("home-scene")) sceneRequests.push(req.url());
    });
    await page.goto("/");
    await page.waitForLoadState("networkidle");
    await expect(page.locator(".home-scene")).toBeHidden();
    expect(sceneRequests).toEqual([]);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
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
          scene: box(scene),
          fit: cs.objectFit,
          pos: cs.objectPosition.split(" ").map((v) => parseFloat(v) / 100),
          overflow: {
            x: document.documentElement.scrollWidth - window.innerWidth,
            y: document.documentElement.scrollHeight - window.innerHeight,
          },
        };
      });

      // UI proportions follow the reference unit.
      expect(m.nameSize).toBeCloseTo(88 * u, 0);
      const first = m.tiles[0];
      const last = m.tiles.at(-1);
      if (!first || !last) throw new Error("social tiles missing");
      expect(first.w).toBeCloseTo(66 * u, 0);
      expect(m.overflow).toEqual({ x: 0, y: 0 });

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

      // The developer character and dog stay fully inside the frame.
      for (const subject of [ART.character, ART.dog]) {
        const r = place(subject);
        expect(r.x).toBeGreaterThanOrEqual(m.frame.x);
        expect(r.x + r.w).toBeLessThanOrEqual(m.frame.x + m.frame.w);
        expect(r.y).toBeGreaterThanOrEqual(m.frame.y);
        expect(r.y + r.h).toBeLessThanOrEqual(m.frame.y + m.frame.h);
      }

      // Spare height: the hero lags the dropped scene by min(40% of the
      // slack, 50u); a quarter of that lag stays under the socials.
      const slack = height - 941 * u;
      const lag = Math.min(slack * 0.4, 50 * u);
      const gap = m.frame.y + m.frame.h - (last.y + last.h);
      expect(Math.abs(gap - (129 * u + 0.25 * lag))).toBeLessThan(6);
    });
  }
});
