import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { experienceSection } from "../../content/experience";
import { finalLayout, settle } from "./helpers";

/**
 * M5 Experience: the fourth block of the continuous root page
 * (docs/references/04-experience.png, reduced to the single Dhyana
 * internship card by Aryan's decision; docs/CONTENT.md Experience).
 */

const { internship } = experienceSection;
const section = (page: Page) =>
  page.locator('section[aria-labelledby="experience-heading"]');

test("renders the approved heading and exactly one internship card", async ({
  page,
}) => {
  await page.goto("/#experience");
  const heading = page.getByRole("heading", {
    level: 2,
    name: experienceSection.heading,
  });
  await expect(heading).toBeVisible();
  expect(
    await heading.evaluate((el) => getComputedStyle(el).textTransform),
  ).toBe("none");
  await expect(
    section(page).getByText(experienceSection.eyebrow, { exact: true }),
  ).toBeVisible();
  await expect(
    section(page).getByText(experienceSection.subtitle, { exact: true }),
  ).toBeVisible();

  const cards = section(page).locator("article");
  await expect(cards).toHaveCount(1);
  const card = cards.first();
  await expect(
    card.getByRole("heading", { level: 3, name: internship.role }),
  ).toBeVisible();
  await expect(
    card.getByText(internship.company, { exact: true }),
  ).toBeVisible();
  await expect(card.locator("time")).toHaveText([
    internship.period.start.label,
    internship.period.end.label,
  ]);
  await expect(card.locator("time").first()).toHaveAttribute(
    "datetime",
    "2026-07",
  );
  await expect(card.locator("time").last()).toHaveAttribute(
    "datetime",
    "2026-09",
  );

  const tags = card.getByRole("list", { name: "Work and contributions" });
  await expect(tags.getByRole("listitem")).toHaveText(
    internship.tags.map((t) => t.label),
  );
  for (const item of await tags.getByRole("listitem").all()) {
    await expect(item.locator("svg")).toHaveCount(1);
  }
  // Still one h1 for the whole page.
  await expect(page.locator("h1")).toHaveCount(1);
});

test("the leadership role is not shown", async ({ page }) => {
  await page.goto("/");
  for (const text of [
    /Social Media Head/i,
    /THE BIG O/i,
    /Coding Club/i,
    /Tech Habba/i,
  ]) {
    await expect(page.getByText(text)).toHaveCount(0);
  }
});

test("the transparent Dhyana emblem loads, set into the tile with no backing box", async ({
  page,
}) => {
  await page.goto("/#experience");
  const logo = section(page).locator('img[src*="dhyana-logo-transparent"]');
  await expect(logo).toHaveCount(1);
  await logo.scrollIntoViewIfNeeded();
  // Decoded; the derivative is 72×87 and next/image never upscales it.
  await expect
    .poll(() =>
      logo.evaluate((el: HTMLImageElement) =>
        el.complete ? el.naturalWidth : 0,
      ),
    )
    .toBeGreaterThan(0);
  expect(
    await logo.evaluate((el: HTMLImageElement) => el.naturalWidth),
  ).toBeLessThanOrEqual(72);
  expect(
    await logo.evaluate((el: HTMLImageElement) => el.currentSrc),
  ).toContain("/_next/image");
  // Decorative next to the company name, which names it in text.
  await expect(logo).toHaveAttribute("alt", "");
  // The old white opaque logo is gone, and nothing paints a box behind the
  // emblem: its holder is transparent (only a soft radial glow ::before).
  await expect(
    section(page).locator('img[src*="dhyana-logo.png"]'),
  ).toHaveCount(0);
  const holder = await page.locator(".experience-logo").evaluate((el) => ({
    bg: getComputedStyle(el).backgroundColor,
    glow: getComputedStyle(el, "::before").backgroundImage,
  }));
  expect(holder.bg).toBe("rgba(0, 0, 0, 0)");
  expect(holder.glow).toContain("radial-gradient");
  // Centred on the tile's stone face, inside the tile.
  const g = await page.evaluate(() => {
    const img = document
      .querySelector(".experience-logo img")
      ?.getBoundingClientRect();
    const tile = document
      .querySelector(".experience-tile__art")
      ?.getBoundingClientRect();
    if (!img || !tile) throw new Error("missing");
    return {
      dx: Math.abs(img.x + img.width / 2 - (tile.x + tile.width / 2)),
      inside:
        img.left >= tile.left &&
        img.right <= tile.right &&
        img.top >= tile.top + tile.height * 0.25 &&
        img.bottom <= tile.bottom,
      h: img.height / tile.height,
    };
  });
  expect(g.dx).toBeLessThanOrEqual(2);
  expect(g.inside).toBe(true);
  expect(g.h).toBeGreaterThan(0.4);
});

test.describe("certificate", () => {
  const cert = internship.certificate;
  test.skip(!cert, "no approved certificate configured");

  test("View Certificate opens the approved PDF safely in a new tab", async ({
    page,
  }) => {
    if (!cert) return;
    await page.goto("/#experience");
    await finalLayout(page);
    const card = section(page).locator("article");
    const link = card.getByRole("link", {
      name: `${cert.accessibleName} (opens in a new tab)`,
    });
    await expect(link).toBeVisible();
    await expect(link).toHaveText(cert.label);
    await expect(link).toHaveAttribute("href", cert.href);
    await expect(link).toHaveAttribute(
      "href",
      "/certificates/dhyana-certificate.pdf",
    );
    await expect(link).toHaveAttribute("target", "_blank");
    const rel = (await link.getAttribute("rel"))?.split(/\s+/) ?? [];
    expect(rel).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
    // Lime primary pixel button with a document icon and the external arrow.
    await expect(link.locator(".pixel-box--primary")).toHaveCount(1);
    await expect(link.locator("svg")).toHaveCount(2);
    // Below the tags, centred in the card, a full touch target.
    const m = await page.evaluate(() => {
      const a = document
        .querySelector('.experience-card a[href$=".pdf"]')
        ?.getBoundingClientRect();
      const tags = document
        .querySelector(
          '.experience-card ul[aria-label="Work and contributions"]',
        )
        ?.getBoundingClientRect();
      const card = document
        .querySelector(".experience-card")
        ?.getBoundingClientRect();
      if (!a || !tags || !card) throw new Error("missing");
      return {
        belowTags: a.top >= tags.bottom,
        insideCard:
          a.left >= card.left &&
          a.right <= card.right &&
          a.bottom <= card.bottom,
        offCentre: Math.abs(a.x + a.width / 2 - (card.x + card.width / 2)),
        height: a.height,
        width: a.width,
      };
    });
    expect(m.belowTags).toBe(true);
    expect(m.insideCard).toBe(true);
    expect(m.offCentre).toBeLessThanOrEqual(2);
    expect(m.height).toBeGreaterThanOrEqual(44);
    expect(m.width).toBeGreaterThanOrEqual(44);

    // Clicking opens a new tab that requests the PDF (headless Chromium
    // downloads PDFs rather than showing them, so check the request).
    const [popup, request] = await Promise.all([
      page.context().waitForEvent("page"),
      page
        .context()
        .waitForEvent(
          "request",
          (r) => new URL(r.url()).pathname === cert.href,
        ),
      link.click(),
    ]);
    expect(request.frame().page()).toBe(popup);
    await popup.close();
  });

  test("the certificate PDF is served as a PDF", async ({ request }) => {
    if (!cert) return;
    const response = await request.get(cert.href);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    const body = await response.body();
    expect(body.subarray(0, 5).toString()).toBe("%PDF-");
    expect(body.length).toBeGreaterThan(10_000);
  });
});

test("the lantern scene is decorative and loads", async ({ page }) => {
  await page.goto("/#experience");
  const scene = page.locator(".experience-scene");
  await expect(scene).toHaveAttribute("aria-hidden", "true");
  const img = scene.locator("img");
  await expect(img).toHaveAttribute("alt", "");
  await img.scrollIntoViewIfNeeded();
  await expect
    .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
    .toBeGreaterThan(1);
});

test.describe("layout", () => {
  test.skip(({ isMobile }) => isMobile, "desktop project sizes");

  for (const [width, height] of [
    [1920, 1080],
    [1672, 941],
    [1440, 900],
    [1280, 800],
    [1024, 768],
  ] as const) {
    test(`${width}×${height}: scene left, card right of it, all in view`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/#experience");
      await finalLayout(page);
      await expect
        .poll(() =>
          page.evaluate(() => {
            const s = document.getElementById("experience");
            const h = document.querySelector("header");
            return s && h
              ? Math.abs(
                  s.getBoundingClientRect().top -
                    h.getBoundingClientRect().height,
                ) <= 1
              : false;
          }),
        )
        .toBe(true);
      const m = await page.evaluate(() => {
        const card = document
          .querySelector(".experience-card")
          ?.getBoundingClientRect();
        const scene = document
          .querySelector(".experience-scene img")
          ?.getBoundingClientRect();
        if (!card || !scene) throw new Error("missing");
        return {
          card: { x: card.x, w: card.width, bottom: card.bottom },
          // Avatar and cliff occupy the left ~44% of the painting.
          sceneSubjectRight: scene.x + scene.width * 0.44,
          overflowX: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      // The card clears the avatar and cliff, and fits the view.
      expect(m.card.x).toBeGreaterThanOrEqual(m.sceneSubjectRight);
      expect(m.card.bottom).toBeLessThanOrEqual(height);
      // Not stretched across the old two-card width.
      expect(m.card.w).toBeLessThanOrEqual(width * 0.55);
      expect(m.overflowX).toBeLessThanOrEqual(0);
    });
  }

  test("768×1024: card first, scene after it, tags in rows", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/");
    await finalLayout(page);
    const m = await page.evaluate(() => {
      const card = document.querySelector(".experience-card");
      const scene = document.querySelector(".experience-scene");
      const tags = [...document.querySelectorAll(".experience-tag")].map(
        (t) => t.getBoundingClientRect().top,
      );
      if (!card || !scene) throw new Error("missing");
      return {
        cardBottom: card.getBoundingClientRect().bottom,
        sceneTop: scene.getBoundingClientRect().top,
        cardWidth: card.getBoundingClientRect().width,
        tagRows: new Set(tags.map(Math.round)).size,
      };
    });
    expect(m.sceneTop).toBeGreaterThan(m.cardBottom - 100);
    expect(m.cardWidth).toBeGreaterThanOrEqual(560);
    expect(m.tagRows).toBeLessThanOrEqual(3);
  });
});

test.describe("phones", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("card stays prominent; tags wrap; no overflow", async ({ page }) => {
    await page.goto("/");
    await finalLayout(page);
    const m = await page.evaluate(() => {
      const card = document.querySelector(".experience-card");
      const frame = document.querySelector(".site-frame");
      if (!card || !frame) throw new Error("missing");
      const c = card.getBoundingClientRect();
      const f = frame.getBoundingClientRect();
      const tags = [...document.querySelectorAll(".experience-tag")].map((t) =>
        t.getBoundingClientRect(),
      );
      return {
        card: { x: c.x, w: c.width },
        frame: { x: f.x, w: f.width },
        tagsInside: tags.every((t) => t.left >= c.left && t.right <= c.right),
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
      };
    });
    expect(m.card.w).toBeGreaterThan(m.frame.w * 0.8);
    expect(m.tagsInside).toBe(true);
    expect(m.overflowX).toBeLessThanOrEqual(0);
  });
});

test.describe("navigation", () => {
  test("/experience redirects to the Experience section", async ({ page }) => {
    const response = await page.request.get("/experience", {
      maxRedirects: 0,
    });
    expect(response.status()).toBe(308);
    expect(response.headers()["location"]).toBe("/#experience");
    await page.goto("/experience");
    await expect(page).toHaveURL("/#experience");
    await expect(page.locator("#experience-heading")).toBeInViewport();
  });

  test("the Experience link scrolls there and becomes active", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page
        .getByRole("dialog", { name: "Site menu" })
        .getByRole("link", { name: "Experience", exact: true })
        .click();
    } else {
      await page
        .getByRole("navigation", { name: "Primary" })
        .getByRole("link", { name: "Experience", exact: true })
        .click();
    }
    await expect(page).toHaveURL("/#experience");
    await expect(page.locator("#experience-heading")).toBeInViewport();
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator('a[aria-current="page"]:visible')).toHaveText(
      "Experience",
    );
  });

  test("scrolling down from Projects reaches Experience naturally", async ({
    page,
  }) => {
    await page.goto("/#projects");
    const heading = page.locator("#experience-heading");
    for (let i = 0; i < 40; i++) {
      await page.evaluate(() =>
        window.scrollBy({ top: 200, behavior: "instant" }),
      );
      const visible = await heading.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= window.innerHeight;
      });
      if (visible) break;
    }
    await expect(heading).toBeInViewport();
  });
});

test("Experience has no WCAG A/AA axe violations", async ({ page }) => {
  await page.goto("/#experience");
  await settle(page);
  const results = await new AxeBuilder({ page })
    .include("#experience")
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
