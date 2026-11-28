import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { settle } from "./helpers";

/** M1 layout shell: navigation, mobile menu, links, accessibility. */

/**
 * Nav targets: the five sections of the continuous page. Contact has no nav
 * link; the Let's Build CTA is its only header link (M7).
 */
const NAV = [
  { label: "Home", path: "/#home" },
  { label: "About", path: "/#about" },
  { label: "Projects", path: "/#projects" },
  { label: "Experience", path: "/#experience" },
  { label: "Achievements", path: "/#achievements" },
] as const;

/** Every distinct document (all six sections are on "/"). */
const ROUTES = ["/"];

for (const path of ROUTES) {
  test(`${path} has one h1 and no WCAG A/AA axe violations`, async ({
    page,
  }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await settle(page);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
}

test("no placeholder or empty links on any route", async ({ page }) => {
  for (const path of ROUTES) {
    await page.goto(path);
    const hrefs = await page
      .locator("a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    for (const href of hrefs) {
      expect(href, `bad href on ${path}`).toBeTruthy();
      expect(href).not.toBe("#");
      expect(href).not.toContain("example.com");
    }
  }
});

test("external links open safely in a new tab", async ({ page }) => {
  await page.goto("/");
  const external = page.locator('a[target="_blank"]');
  const count = await external.count();
  expect(count).toBeGreaterThan(0);
  for (let i = 0; i < count; i++) {
    await expect(external.nth(i)).toHaveAttribute("rel", /noopener/);
  }
});

test("skip link is the first focusable element and targets main", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toHaveAttribute("href", "#main");
});

test.describe("desktop navigation", () => {
  test.skip(({ isMobile }) => isMobile, "desktop only");

  test("every nav item reaches its section or page and is marked current", async ({
    page,
  }) => {
    await page.goto("/");
    const nav = page.getByRole("navigation", { name: "Primary" });
    for (const { label, path } of NAV) {
      await nav.getByRole("link", { name: label, exact: true }).click();
      await expect(page).toHaveURL(path);
      if (path.startsWith("/#")) {
        await expect(page.locator(path.slice(1))).toBeInViewport();
      }
      await expect(
        nav.getByRole("link", { name: label, exact: true }),
      ).toHaveAttribute("aria-current", "page");
      await expect(nav.locator('[aria-current="page"]')).toHaveCount(1);
    }
  });

  test("Let's Build CTA goes to the Contact section", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("banner")
      .getByRole("link", { name: "Let’s Build" })
      .click();
    await expect(page).toHaveURL("/#contact");
    await expect(page.locator("#contact-heading")).toBeInViewport();
  });
});

test.describe("mobile navigation", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("menu opens, is keyboard operable and closes with Escape", async ({
    page,
  }) => {
    await page.goto("/");
    const toggle = page.getByRole("button", { name: "Open menu" });
    await expect(toggle).toHaveAttribute("aria-expanded", "false");

    await toggle.click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await expect(dialog).toBeVisible();
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(
      dialog.getByRole("link", { name: "Home", exact: true }),
    ).toHaveAttribute("aria-current", "page");

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(toggle).toBeFocused();
    await expect(toggle).toHaveAttribute("aria-expanded", "false");
  });

  test("choosing Let's Build scrolls to Contact and closes the menu", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await dialog.getByRole("link", { name: "Let’s Build" }).click();
    await expect(page).toHaveURL("/#contact");
    await expect(dialog).toBeHidden();
    await expect(page.locator("#contact-heading")).toBeInViewport();
  });

  test("choosing About scrolls the page to About and closes the menu", async ({
    page,
  }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    const dialog = page.getByRole("dialog", { name: "Site menu" });
    await dialog.getByRole("link", { name: "About", exact: true }).click();
    await expect(dialog).toBeHidden();
    await expect(page).toHaveURL("/#about");
    await expect(page.locator("#about")).toBeInViewport();
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(
      dialog.getByRole("link", { name: "About", exact: true }),
    ).toHaveAttribute("aria-current", "page");
  });
});
