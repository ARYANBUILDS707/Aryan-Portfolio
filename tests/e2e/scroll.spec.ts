import { expect, test, type Page } from "@playwright/test";

/**
 * Continuous scrolling portfolio (docs/ARCHITECTURE.md): all six sections
 * are blocks of one root page under one sticky header, linked as /#home,
 * /#about … /#contact.
 */

/** About's top sits exactly under the sticky header once a scroll settles. */
const aboutSettled = (page: Page) =>
  page.evaluate(() => {
    const a = document.getElementById("about")?.getBoundingClientRect();
    const h = document.querySelector("header")?.getBoundingClientRect();
    return a && h ? Math.abs(a.top - h.height) <= 1 : false;
  });

const scrollToY = (page: Page, y: number) =>
  page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);

async function primaryNav(page: Page, isMobile: boolean) {
  if (isMobile) {
    await page.getByRole("button", { name: "Open menu" }).click();
    return page.getByRole("dialog", { name: "Site menu" });
  }
  return page.getByRole("navigation", { name: "Primary" });
}

async function activeLabel(page: Page, isMobile: boolean) {
  const nav = await primaryNav(page, isMobile);
  const label = await nav.locator('[aria-current="page"]').textContent();
  if (isMobile) await page.keyboard.press("Escape");
  return label;
}

test("the page scrolls naturally from Home into About (no snapping)", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const style = await page.evaluate(() => ({
    snap: getComputedStyle(document.documentElement).scrollSnapType,
    overflowY: getComputedStyle(document.documentElement).overflowY,
    bodyOverflowY: getComputedStyle(document.body).overflowY,
    scrollable:
      document.documentElement.scrollHeight > window.innerHeight * 1.5,
  }));
  expect(style.snap).toBe("none");
  expect(style.overflowY).not.toBe("hidden");
  expect(style.bodyOverflowY).not.toBe("hidden");
  expect(style.scrollable).toBe(true);

  // Home, a seam of sky, then About; one frame, one header.
  const home = await page.locator("#home").boundingBox();
  const about = await page.locator("#about").boundingBox();
  if (!home || !about) throw new Error("sections missing");
  // About follows Home after one SectionSeam of open sky (≥ 40px).
  // The first seam: between Home and About.
  const seam = await page.locator(".section-seam").first().boundingBox();
  if (!seam) throw new Error("seam missing");
  expect(seam.y).toBeCloseTo(home.y + home.height, 0);
  expect(seam.height).toBeGreaterThanOrEqual(40);
  expect(about.y).toBeCloseTo(seam.y + seam.height, 0);
  await expect(page.locator("header")).toHaveCount(1);
  await expect(page.locator(".site-frame")).toHaveCount(1);

  // Wheel on desktop; touch emulation scrolls the document in instant steps
  // (rapid smooth scrollBy calls would cancel one another).
  const heading = page.locator("#about-heading");
  for (let i = 0; i < 24; i++) {
    if (isMobile) {
      await page.evaluate(() =>
        window.scrollBy({ top: 250, behavior: "instant" }),
      );
    } else {
      await page.mouse.wheel(0, 250);
    }
    if (
      await heading.evaluate((el) => {
        const r = el.getBoundingClientRect();
        return r.top >= 0 && r.bottom <= window.innerHeight;
      })
    )
      break;
  }
  await expect(page.locator("#about-heading")).toBeInViewport();
  const overflowX = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflowX).toBeLessThanOrEqual(0);
});

test("the active nav item follows the section in view", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  expect(await activeLabel(page, isMobile)).toBe("Home");
  const aboutTop = await page
    .locator("#about")
    .evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
  await scrollToY(page, aboutTop);
  await expect.poll(() => activeLabel(page, isMobile)).toBe("About");
  await scrollToY(page, 0);
  await expect.poll(() => activeLabel(page, isMobile)).toBe("Home");
});

test("the sticky header stays on top and turns solid once scrolled", async ({
  page,
}) => {
  await page.goto("/");
  const header = page.locator("header");
  const transparent = await header.evaluate(
    (el) => getComputedStyle(el).backgroundColor,
  );
  expect(transparent).toBe("rgba(0, 0, 0, 0)");

  await scrollToY(page, 1200);
  await expect(page.locator("html")).toHaveAttribute("data-scrolled", "");
  const box = await header.boundingBox();
  if (!box) throw new Error("header missing");
  expect(box.y).toBeCloseTo(0, 0);
  await expect(header).toBeInViewport();
  await expect
    .poll(() => header.evaluate((el) => getComputedStyle(el).backgroundColor))
    .not.toBe("rgba(0, 0, 0, 0)");
  // Nothing in About hides under the header after an anchor jump.
  await page.goto("/#about");
  await expect
    .poll(async () => {
      const about = await page.locator("#about").boundingBox();
      const headerBox = await header.boundingBox();
      return about && headerBox
        ? Math.abs(about.y - (headerBox.y + headerBox.height)) <= 1
        : false;
    })
    .toBe(true);
});

test("logo and Home return to the top; Explore My World goes to About", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  await page.getByRole("link", { name: "Explore My World" }).click();
  await expect(page).toHaveURL("/#about");
  await expect.poll(() => aboutSettled(page)).toBe(true);

  await page.getByRole("link", { name: "ARYAN.DEV, home" }).first().click();
  await expect(page).toHaveURL("/#home");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);

  await scrollToY(page, 1200);
  const nav = await primaryNav(page, isMobile);
  await nav.getByRole("link", { name: "Home", exact: true }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("direct anchor URLs open at their section", async ({ page }) => {
  // Each URL is a fresh page load, as when opened from a bookmark or link.
  await page.goto("/#about");
  await expect
    .poll(() =>
      page.evaluate(() => {
        const a = document.getElementById("about")?.getBoundingClientRect();
        const h = document.querySelector("header")?.getBoundingClientRect();
        return a && h ? Math.abs(a.top - h.height) <= 1 : false;
      }),
    )
    .toBe(true);
  await page.goto("about:blank");
  await page.goto("/#home");
  await expect(page.locator("#hero-name")).toBeInViewport();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("browser back and forward move between sections", async ({
  page,
  isMobile,
}) => {
  await page.goto("/");
  const nav = await primaryNav(page, isMobile);
  await nav.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL("/#about");
  // Let the smooth scroll finish (as a reader would) before going back, so
  // the history entry records the settled position.
  await expect.poll(() => aboutSettled(page)).toBe(true);

  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator("#hero-name")).toBeInViewport();

  await page.goForward();
  await expect(page).toHaveURL("/#about");
  await expect.poll(() => aboutSettled(page)).toBe(true);
});

test("section links on other routes return to the root page section", async ({
  page,
  isMobile,
}) => {
  // Every primary section is on "/"; the 404 page is the other document
  // that carries the header.
  await page.goto("/this-route-does-not-exist");
  const nav = await primaryNav(page, isMobile);
  await nav.getByRole("link", { name: "About", exact: true }).click();
  await expect(page).toHaveURL("/#about");
  await expect(page.locator("#about-heading")).toBeInViewport();
});

test.describe("keyboard", () => {
  test.skip(({ isMobile }) => isMobile, "desktop nav");

  test("nav links are reachable by Tab and scroll on Enter", async ({
    page,
  }) => {
    await page.goto("/");
    const about = page
      .getByRole("navigation", { name: "Primary" })
      .getByRole("link", { name: "About", exact: true });
    for (let i = 0; i < 10; i++) {
      await page.keyboard.press("Tab");
      if (await about.evaluate((el) => el === document.activeElement)) break;
    }
    await expect(about).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/#about");
    await expect(page.locator("#about-heading")).toBeInViewport();
    await expect(about).toHaveAttribute("aria-current", "page");
  });
});

test.describe("motion preferences", () => {
  test("smooth scrolling normally, instant with reduced motion", async ({
    browser,
  }) => {
    for (const [reducedMotion, expected] of [
      ["no-preference", "smooth"],
      ["reduce", "auto"],
    ] as const) {
      const context = await browser.newContext({ reducedMotion });
      const page = await context.newPage();
      await page.goto("/");
      expect(
        await page.evaluate(
          () => getComputedStyle(document.documentElement).scrollBehavior,
        ),
      ).toBe(expected);
      await context.close();
    }
  });
});

test("no console errors while scrolling through the page", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(msg.text());
  });
  page.on("pageerror", (err) => errors.push(err.message));
  await page.goto("/");
  const height = await page.evaluate(
    () => document.documentElement.scrollHeight,
  );
  for (let y = 0; y <= height; y += 400) await scrollToY(page, y);
  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});
