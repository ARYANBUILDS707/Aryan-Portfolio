import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { achievementsSection } from "../../content/achievements";
import { finalLayout, settle } from "./helpers";

/**
 * M6 Achievements: the fifth block of the continuous root page
 * (docs/references/05-achievements.png). One achievement only: 1st place in
 * the Web3 & Privacy Track at Build for Billions (original certificate).
 */

const { achievement } = achievementsSection;
const section = (page: Page) =>
  page.locator('section[aria-labelledby="achievements-heading"]');
const card = (page: Page) => section(page).locator("article");

test("renders the approved heading and exactly one achievement", async ({
  page,
}) => {
  await page.goto("/#achievements");
  const heading = page.getByRole("heading", {
    level: 2,
    name: achievementsSection.heading,
  });
  await expect(heading).toBeVisible();
  expect(
    await heading.evaluate((el) => getComputedStyle(el).textTransform),
  ).toBe("none");
  await expect(
    section(page).getByText(achievementsSection.eyebrow, { exact: true }),
  ).toBeVisible();

  await expect(card(page)).toHaveCount(1);
  const c = card(page).first();
  await expect(c.getByText(achievement.award, { exact: true })).toBeVisible();
  await expect(
    c.getByRole("heading", { level: 3, name: achievement.event }),
  ).toBeVisible();
  // Shown in capitals, stored in proper case.
  expect(
    await c
      .getByRole("heading", { level: 3 })
      .evaluate((el) => getComputedStyle(el).textTransform),
  ).toBe("uppercase");
  await expect(c.getByText(achievement.track, { exact: true })).toBeVisible();
  await expect(
    c.getByText(achievement.location, { exact: true }),
  ).toBeVisible();
  await expect(c.locator("time")).toHaveText([
    achievement.date.start.label,
    achievement.date.end.label,
  ]);
  await expect(c.locator(".achievement-date")).toHaveText(
    "26–27 September 2026",
  );
  await expect(c.locator("time").first()).toHaveAttribute(
    "datetime",
    "2026-09-26",
  );
  await expect(c.locator("time").last()).toHaveAttribute(
    "datetime",
    "2026-09-27",
  );
  await expect(page.locator("h1")).toHaveCount(1);
});

test("the placement is the track's, and nothing else is shown", async ({
  page,
}) => {
  await page.goto("/");
  const text = (await card(page).textContent()) ?? "";
  // Track-specific: the track label is on the card, and no overall-win claim.
  expect(text).toContain("Web3 & Privacy Track");
  expect(text).not.toMatch(/overall|champion|winner|grand|best hackathon/i);
  for (const unwanted of [
    /fourth/i,
    /4th/i,
    /Social Media Head/i,
    /THE BIG O/i,
    /education/i,
  ]) {
    await expect(section(page).getByText(unwanted)).toHaveCount(0);
  }
});

test("the trophy artwork is decorative and loads", async ({ page }) => {
  await page.goto("/#achievements");
  const trophy = page.locator(".achievement-trophy");
  await expect(trophy).toHaveAttribute("aria-hidden", "true");
  const img = trophy.locator("img");
  await expect(img).toHaveAttribute("alt", "");
  await expect(img).toHaveAttribute("src", /trophy-scene/);
  await img.scrollIntoViewIfNeeded();
  await expect
    .poll(() =>
      img.evaluate((el: HTMLImageElement) =>
        el.complete ? el.naturalWidth : 0,
      ),
    )
    .toBeGreaterThan(0);
  // The full UI mockup is never used on the page.
  await expect(page.locator('img[src*="trophy.png"]')).toHaveCount(0);
  await expect(
    page.locator('img[src*="trophy-scene"], img[src*="trophy-grass"]'),
  ).not.toHaveCount(0);
  // No background-image mockups either.
  const bgs = await page.evaluate(() =>
    [...document.querySelectorAll("*")]
      .map((el) => getComputedStyle(el).backgroundImage)
      .filter((b) => b.includes("trophy")),
  );
  expect(bgs).toEqual([]);
});

test.describe("certificate", () => {
  const cert = achievement.certificate;
  test.skip(!cert, "no approved certificate configured");

  test("View Certificate opens the original certificate safely in a new tab", async ({
    page,
  }) => {
    if (!cert) return;
    await page.goto("/#achievements");
    await finalLayout(page);
    const link = card(page).getByRole("link", {
      name: `${cert.accessibleName} (opens in a new tab)`,
    });
    await expect(link).toBeVisible();
    await expect(link).toHaveText(cert.label);
    await expect(link).toHaveAttribute("href", cert.href);
    await expect(link).toHaveAttribute(
      "href",
      "/certificates/nitk-surathkal.png",
    );
    await expect(link).toHaveAttribute("target", "_blank");
    const rel = (await link.getAttribute("rel"))?.split(/\s+/) ?? [];
    expect(rel).toEqual(expect.arrayContaining(["noopener", "noreferrer"]));
    // The same lime primary pixel button as Experience: document icon and
    // the external-link arrow.
    await expect(link.locator(".pixel-box--primary")).toHaveCount(1);
    await expect(link.locator("svg")).toHaveCount(2);

    // Below the date, centred under the event name, a full touch target.
    const m = await page.evaluate(() => {
      const a = document
        .querySelector('.achievement-card a[href$=".png"]')
        ?.getBoundingClientRect();
      const date = document
        .querySelector(".achievement-date")
        ?.getBoundingClientRect();
      const title = document
        .querySelector(".achievement-event")
        ?.getBoundingClientRect();
      const c = document
        .querySelector(".achievement-card")
        ?.getBoundingClientRect();
      if (!a || !date || !title || !c) throw new Error("missing");
      return {
        belowDate: a.top >= date.bottom,
        insideCard:
          a.left >= c.left && a.right <= c.right && a.bottom <= c.bottom,
        offCentre: Math.abs(a.x + a.width / 2 - (title.x + title.width / 2)),
        height: a.height,
        width: a.width,
      };
    });
    expect(m.belowDate).toBe(true);
    expect(m.insideCard).toBe(true);
    expect(m.offCentre).toBeLessThanOrEqual(2);
    expect(m.height).toBeGreaterThanOrEqual(44);
    expect(m.width).toBeGreaterThanOrEqual(44);

    // Clicking opens a new tab that loads the certificate image.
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
    await expect
      .poll(
        () =>
          popup.evaluate(
            () => document.querySelector("img")?.naturalWidth ?? 0,
          ),
        { timeout: 15_000 },
      )
      .toBe(2500);
    await popup.close();
  });

  test("the certificate is served as the original, unaltered PNG", async ({
    request,
  }) => {
    if (!cert) return;
    const response = await request.get(cert.href);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("image/png");
    const body = await response.body();
    // PNG signature and IHDR: 2500 × 1768, as supplied.
    expect(body.subarray(1, 4).toString()).toBe("PNG");
    expect(body.readUInt32BE(16)).toBe(2500);
    expect(body.readUInt32BE(20)).toBe(1768);
    // Byte-identical to the file in /public (never recompressed or edited).
    const onDisk = readFileSync("public/certificates/nitk-surathkal.png");
    expect(createHash("sha256").update(body).digest("hex")).toBe(
      createHash("sha256").update(onDisk).digest("hex"),
    );
  });
});

test.describe("navigation", () => {
  test("/achievements redirects to the Achievements section", async ({
    page,
  }) => {
    const response = await page.request.get("/achievements", {
      maxRedirects: 0,
    });
    expect(response.status()).toBe(308);
    expect(response.headers()["location"]).toBe("/#achievements");
    await page.goto("/achievements");
    await expect(page).toHaveURL("/#achievements");
    await expect(page.locator("#achievements-heading")).toBeInViewport();
  });

  test("the Achievements link scrolls there and becomes active", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page
        .getByRole("dialog", { name: "Site menu" })
        .getByRole("link", { name: "Achievements", exact: true })
        .click();
    } else {
      await page
        .getByRole("navigation", { name: "Primary" })
        .getByRole("link", { name: "Achievements", exact: true })
        .click();
    }
    await expect(page).toHaveURL("/#achievements");
    await expect(page.locator("#achievements-heading")).toBeInViewport();
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator('a[aria-current="page"]:visible')).toHaveText(
      "Achievements",
    );
  });

  test("scrolling down from Experience reaches Achievements naturally", async ({
    page,
  }) => {
    await page.goto("/#experience");
    const heading = page.locator("#achievements-heading");
    for (let i = 0; i < 60; i++) {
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
    // The sticky header is still the only one; the page never snapped.
    await expect(page.locator("header")).toHaveCount(1);
    expect(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollSnapType,
      ),
    ).toBe("none");
  });
});

test.describe("layout", () => {
  test.skip(({ isMobile }) => isMobile, "desktop project sizes");

  for (const [width, height] of [
    [1920, 1080],
    [1672, 941],
    [1512, 982],
    [1440, 900],
    [1280, 800],
    [1024, 768],
  ] as const) {
    test(`${width}×${height}: trophy left, award information right, no overlap`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/#achievements");
      await finalLayout(page);
      await page.waitForLoadState("networkidle");
      const m = await page.evaluate(() => {
        const rect = (sel: string) =>
          document.querySelector(sel)?.getBoundingClientRect();
        const c = rect(".achievement-card");
        const art = rect(".achievement-trophy");
        const info = rect(".achievement-card__info");
        const ribbon = rect(".award-ribbon__art");
        if (!c || !art || !info || !ribbon) throw new Error("missing");
        const children = [
          ".award-ribbon",
          ".achievement-event",
          ".achievement-track",
          ".achievement-location",
          ".achievement-date",
          ".achievement-card__action",
        ].map((s) => rect(s));
        return {
          card: { w: c.width, left: c.left, right: c.right },
          // The laurels end at 72% of the artwork's width.
          laurelRight: art.left + art.width * 0.72,
          // Ribbon sparkles: the artwork's left edge, plus its padding.
          ribbonLeft: ribbon.left + ribbon.width * (5.5 / 126),
          artLeft: art.left,
          cardLeft: c.left,
          infoInside: children.every(
            (r) => r && r.left >= c.left && r.right <= c.right,
          ),
          overflowX: document.documentElement.scrollWidth - window.innerWidth,
          columns: info.left > art.left,
        };
      });
      // Two columns: the trophy on the left half, information on the right.
      expect(m.columns).toBe(true);
      expect(m.ribbonLeft).toBeGreaterThan(m.laurelRight);
      expect(m.artLeft - m.cardLeft).toBeLessThanOrEqual(4);
      expect(m.infoInside).toBe(true);
      // Reference proportion: the card is 1170 of 1672 reference px wide.
      const u = Math.min(width / 1672, height / 941);
      expect(m.card.w).toBeLessThanOrEqual(1171 * u);
      expect(m.card.w).toBeGreaterThan(1100 * u);
      expect(m.overflowX).toBeLessThanOrEqual(0);
    });
  }

  for (const [width, height] of [[768, 1024]] as const) {
    test(`${width}×${height}: trophy above the information, text intact`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      await finalLayout(page);
      const m = await page.evaluate(() => {
        const rect = (sel: string) =>
          document.querySelector(sel)?.getBoundingClientRect();
        const c = rect(".achievement-card");
        const art = rect(".achievement-trophy");
        const ribbon = rect(".award-ribbon");
        const button = rect(".achievement-card__action");
        if (!c || !art || !ribbon || !button) throw new Error("missing");
        const text = [
          ".achievement-event",
          ".achievement-track",
          ".achievement-location",
          ".achievement-date",
        ].map((s) => rect(s));
        return {
          cardW: c.width,
          artBottom: art.bottom,
          ribbonTop: ribbon.top,
          buttonInside: button.right <= c.right && button.left >= c.left,
          textInside: text.every(
            (r) => r && r.left >= c.left && r.right <= c.right,
          ),
          labelFits: (() => {
            const band = document
              .querySelector(".award-ribbon__label")
              ?.getBoundingClientRect();
            const inner = document.querySelector(
              ".award-ribbon__label",
            ) as HTMLElement | null;
            return band && inner
              ? inner.scrollWidth <= inner.clientWidth + 1
              : false;
          })(),
          overflowX: document.documentElement.scrollWidth - window.innerWidth,
        };
      });
      expect(m.artBottom).toBeLessThanOrEqual(m.ribbonTop + 1);
      expect(m.cardW).toBeLessThanOrEqual(641);
      expect(m.buttonInside).toBe(true);
      expect(m.textInside).toBe(true);
      expect(m.labelFits).toBe(true);
      expect(m.overflowX).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("phones", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("trophy above the information; readable, in the card, full touch targets", async ({
    page,
  }) => {
    await page.goto("/");
    await finalLayout(page);
    const m = await page.evaluate(() => {
      const rect = (sel: string) =>
        document.querySelector(sel)?.getBoundingClientRect();
      const c = rect(".achievement-card");
      const art = rect(".achievement-trophy");
      const ribbon = rect(".award-ribbon");
      const button = rect(".achievement-card a[href$='.png']");
      if (!c || !art || !ribbon || !button) throw new Error("missing");
      const inside = [
        ".award-ribbon__art",
        ".achievement-event",
        ".achievement-track",
        ".achievement-location",
        ".achievement-date",
      ].map((s) => rect(s));
      const font = (sel: string) =>
        parseFloat(
          getComputedStyle(document.querySelector(sel) as Element).fontSize,
        );
      return {
        cardW: c.width,
        viewportW: window.innerWidth,
        artAboveRibbon: art.bottom <= ribbon.top + 1,
        inside: inside.every(
          (r) => r && r.left >= c.left && r.right <= c.right,
        ),
        buttonH: button.height,
        minFont: Math.min(
          font(".achievement-event"),
          font(".achievement-track"),
          font(".achievement-location"),
          font(".achievement-date"),
        ),
        overflowX: document.documentElement.scrollWidth - window.innerWidth,
      };
    });
    expect(m.artAboveRibbon).toBe(true);
    expect(m.cardW).toBeGreaterThan(m.viewportW * 0.8);
    expect(m.inside).toBe(true);
    expect(m.buttonH).toBeGreaterThanOrEqual(44);
    expect(m.minFont).toBeGreaterThanOrEqual(14);
    expect(m.overflowX).toBeLessThanOrEqual(0);
  });
});

test("the golden styling uses the shared gold tokens, not raw colours", async ({
  page,
}) => {
  await page.goto("/");
  const m = await page.evaluate(() => {
    const root = getComputedStyle(document.documentElement);
    const label = getComputedStyle(
      document.querySelector(".award-ribbon__label") as Element,
    );
    const track = getComputedStyle(
      document.querySelector(".achievement-track") as Element,
    );
    return {
      ink: root.getPropertyValue("--color-gold-ink").trim(),
      light: root.getPropertyValue("--color-gold-light").trim(),
      labelColor: label.color,
      trackColor: track.color,
    };
  });
  expect(m.ink).toMatch(/^#/);
  expect(m.light).toMatch(/^#/);
  const rgb = (hex: string) => {
    const n = parseInt(hex.slice(1), 16);
    return `rgb(${n >> 16}, ${(n >> 8) & 255}, ${n & 255})`;
  };
  expect(m.labelColor).toBe(rgb(m.ink));
  expect(m.trackColor).toBe(rgb(m.light));
});

test("Achievements has no WCAG A/AA axe violations", async ({ page }) => {
  await page.goto("/#achievements");
  await settle(page);
  const results = await new AxeBuilder({ page })
    .include("#achievements")
    .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(results.violations).toEqual([]);
});
