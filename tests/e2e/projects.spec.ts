import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { projectsSection } from "../../content/projects";
import { finalLayout, settle } from "./helpers";

/**
 * M4 Projects: the third block of the continuous root page
 * (docs/references/03-projects.png, docs/CONTENT.md Projects).
 */

const { projects } = projectsSection;

const VERIFIED_REPOS = [
  "https://github.com/ARYANBUILDS707/Kavach2.0",
  "https://github.com/HARDIKSINGH150206/digivault-BFB",
  "https://github.com/ARYANBUILDS707/Srujana_hackathon2026_PaySetu",
];

const section = (page: Page) =>
  page.locator('section[aria-labelledby="projects-heading"]');
const cards = (page: Page) => section(page).locator("article.project-card");

async function cardBoxes(page: Page) {
  return cards(page).evaluateAll((els) =>
    els.map((el) => {
      const b = el.getBoundingClientRect();
      return { x: b.x, y: b.y, w: b.width, h: b.height };
    }),
  );
}

test("renders the approved heading and exactly three cards in order", async ({
  page,
}) => {
  await page.goto("/#projects");
  const heading = page.getByRole("heading", {
    level: 2,
    name: projectsSection.heading,
  });
  await expect(heading).toBeVisible();
  expect(
    await heading.evaluate((el) => getComputedStyle(el).textTransform),
  ).toBe("none");
  await expect(
    section(page).getByText(projectsSection.eyebrow, { exact: true }),
  ).toBeVisible();
  await expect(
    section(page).getByText(projectsSection.subtitle, { exact: true }),
  ).toBeVisible();

  await expect(cards(page)).toHaveCount(3);
  for (const [i, project] of projects.entries()) {
    const card = cards(page).nth(i);
    await expect(
      card.getByRole("heading", { level: 3, name: project.name }),
    ).toBeVisible();
    // The card's own copy (the closed details dialog lives in the same card).
    await expect(card.locator(".project-category--outlined")).toHaveText(
      project.category,
    );
    await expect(
      card.locator("p", { hasText: project.description }),
    ).toBeVisible();
  }
  // Still one h1 for the whole page (the Home name).
  await expect(page.locator("h1")).toHaveCount(1);
});

test("all three illustrations load through next/image", async ({ page }) => {
  await page.goto("/#projects");
  for (const project of projects) {
    const img = cards(page).getByRole("img", { name: project.imageAlt });
    await img.scrollIntoViewIfNeeded();
    await expect
      .poll(() => img.evaluate((el: HTMLImageElement) => el.naturalWidth))
      .toBeGreaterThan(1);
    expect(await img.evaluate((el: HTMLImageElement) => el.currentSrc)).toMatch(
      new RegExp(`/_next/image.*${project.slug}`),
    );
    // Not stretched: the frame keeps the art's 16:9.
    const box = await img.boundingBox();
    if (!box) throw new Error("image missing");
    expect(box.width / box.height).toBeCloseTo(16 / 9, 1);
  }
});

test("every card links to its verified repository, safely", async ({
  page,
}) => {
  await page.goto("/#projects");
  const hrefs: string[] = [];
  for (const [i, project] of projects.entries()) {
    const link = cards(page)
      .nth(i)
      .getByRole("link", { name: new RegExp(`^${project.name} on GitHub`) });
    await expect(link).toHaveCount(1);
    await expect(link).toHaveAttribute("href", project.github);
    await expect(link).toHaveAttribute("target", "_blank");
    await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    await expect(link).toHaveAccessibleName(/opens in a new tab/);
    await expect(link.locator("svg")).toHaveCount(1); // GitHub mark
    const box = await link.boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    hrefs.push(project.github);
  }
  // Each a distinct project repository, never the profile.
  expect(hrefs).toEqual(VERIFIED_REPOS);
  // DigiVault is identified as a team repository.
  await expect(
    cards(page)
      .nth(1)
      .getByRole("link", { name: /team repository/ }),
  ).toHaveCount(1);
});

test.describe("project details dialog", () => {
  for (const [i, project] of projects.entries()) {
    test(`${project.name}: opens, shows verified details, closes with Escape`, async ({
      page,
    }) => {
      await page.goto("/#projects");
      await finalLayout(page);
      const trigger = cards(page)
        .nth(i)
        .getByRole("button", { name: `View Project: ${project.name}` });
      await expect(trigger).toHaveAttribute("aria-haspopup", "dialog");
      const box = await trigger.boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);

      await trigger.click();
      const dialog = page.getByRole("dialog", { name: project.name });
      await expect(dialog).toBeVisible();
      await expect(dialog.getByText(project.details.overview)).toBeVisible();
      for (const feature of project.details.features) {
        await expect(dialog.getByText(feature)).toBeAttached();
      }
      for (const note of project.details.notes) {
        await expect(dialog.getByText(note)).toBeAttached();
      }
      await expect(
        dialog.getByRole("link", { name: /on GitHub/ }),
      ).toHaveAttribute("href", project.github);
      await expect(
        dialog.getByRole("img", { name: project.imageAlt }),
      ).toBeAttached();
      // No unverified live-demo links anywhere in the details.
      const hrefs = await dialog
        .locator("a")
        .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
      expect(hrefs).toEqual([project.github]);

      await page.keyboard.press("Escape");
      await expect(dialog).toBeHidden();
      await expect(trigger).toBeFocused();
    });
  }

  test("Close button and backdrop close it and return focus", async ({
    page,
  }) => {
    await page.goto("/#projects");
    await finalLayout(page);
    const trigger = page.getByRole("button", { name: "View Project: PaySetu" });
    const dialog = page.getByRole("dialog", { name: "PaySetu" });

    await trigger.click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole("button", { name: "Close project details" }).click();
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();

    await trigger.click();
    await expect(dialog).toBeVisible();
    await page.mouse.click(4, 4); // the backdrop, outside the panel
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("keyboard: Enter opens, focus stays inside, Escape returns", async ({
    page,
  }) => {
    await page.goto("/#projects");
    await finalLayout(page);
    const trigger = page.getByRole("button", {
      name: "View Project: KAVACH 2.0",
    });
    await trigger.focus();
    await page.keyboard.press("Enter");
    const dialog = page.getByRole("dialog", { name: "KAVACH 2.0" });
    await expect(dialog).toBeVisible();
    for (let n = 0; n < 6; n++) {
      await page.keyboard.press("Tab");
      // Focus stays in the dialog (or passes to the browser's own UI, where
      // the page's activeElement is <body>); it never reaches the page
      // behind, which the modal dialog makes inert.
      const where = await dialog.evaluate((el) =>
        el.contains(document.activeElement)
          ? "dialog"
          : document.activeElement === document.body
            ? "browser"
            : "page",
      );
      expect(where).not.toBe("page");
    }
    await page.keyboard.press("Escape");
    await expect(trigger).toBeFocused();
  });

  test("an open dialog has no WCAG A/AA axe violations", async ({ page }) => {
    await page.goto("/#projects");
    await finalLayout(page);
    await page.getByRole("button", { name: "View Project: DigiVault" }).click();
    await expect(page.getByRole("dialog", { name: "DigiVault" })).toBeVisible();
    await settle(page);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});

test.describe("layout", () => {
  test.skip(({ isMobile }) => isMobile, "desktop project sizes");

  for (const [width, height] of [
    [1920, 1080],
    [1672, 941],
    [1440, 900],
    [1280, 800],
  ] as const) {
    test(`${width}×${height}: three equal cards in one row, fitting the view`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      await finalLayout(page);
      await page.evaluate(() => document.fonts.ready);
      const boxes = await cardBoxes(page);
      expect(boxes).toHaveLength(3);
      const [a, b, c] = boxes as [
        (typeof boxes)[0],
        (typeof boxes)[0],
        (typeof boxes)[0],
      ];
      expect(b.y).toBeCloseTo(a.y, 0);
      expect(c.y).toBeCloseTo(a.y, 0);
      expect(b.h).toBeCloseTo(a.h, 0);
      expect(c.h).toBeCloseTo(a.h, 0);
      expect(b.w).toBeCloseTo(a.w, 0);
      expect(c.w).toBeCloseTo(a.w, 0);
      // Independent cards with real gaps, left to right.
      expect(b.x).toBeGreaterThan(a.x + a.w + 20);
      expect(c.x).toBeGreaterThan(b.x + b.w + 20);
      // Buttons line up along the bottom of the row.
      const buttonTops = await cards(page).evaluateAll((els) =>
        els.map(
          (el) =>
            el.querySelector("button")?.getBoundingClientRect().top ?? NaN,
        ),
      );
      expect(Math.max(...buttonTops) - Math.min(...buttonTops)).toBeLessThan(1);

      // An anchor jump shows the heading and all three cards at once.
      await page.goto("/#projects");
      await expect
        .poll(() =>
          page.evaluate(() => {
            const s = document.getElementById("projects");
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
      const bottom = await cards(page).evaluateAll((els) =>
        Math.max(...els.map((el) => el.getBoundingClientRect().bottom)),
      );
      expect(bottom).toBeLessThanOrEqual(height);
    });
  }

  for (const [width, height] of [
    [1024, 768],
    [768, 1024],
  ] as const) {
    test(`${width}×${height}: two columns, the third card centred`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      await finalLayout(page);
      const [a, b, c] = (await cardBoxes(page)) as [
        { x: number; y: number; w: number; h: number },
        { x: number; y: number; w: number; h: number },
        { x: number; y: number; w: number; h: number },
      ];
      expect(b.y).toBeCloseTo(a.y, 0);
      expect(b.x).toBeGreaterThan(a.x + a.w);
      expect(c.y).toBeGreaterThan(a.y + a.h);
      expect(c.w).toBeCloseTo(a.w, 0);
      const rowCentre = (a.x + b.x + b.w) / 2;
      expect(c.x + c.w / 2).toBeCloseTo(rowCentre, 0);
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow).toBeLessThanOrEqual(0);
    });
  }
});

test.describe("phones", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("one card per row, full-width buttons stay ≥ 44px", async ({ page }) => {
    await page.goto("/");
    await finalLayout(page);
    const boxes = await cardBoxes(page);
    expect(boxes).toHaveLength(3);
    for (let i = 1; i < 3; i++) {
      expect(boxes[i]!.y).toBeGreaterThan(boxes[i - 1]!.y + boxes[i - 1]!.h);
      expect(boxes[i]!.x).toBeCloseTo(boxes[0]!.x, 0);
    }
    const controls = await section(page)
      .locator("article a, article button")
      .evaluateAll((els) =>
        els
          .filter((el) => !el.closest("dialog"))
          .map((el) => el.getBoundingClientRect().height),
      );
    expect(controls).toHaveLength(6);
    for (const h of controls) expect(h).toBeGreaterThanOrEqual(44);
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe("navigation", () => {
  test("/projects redirects to the Projects section", async ({ page }) => {
    const response = await page.request.get("/projects", { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers()["location"]).toBe("/#projects");
    await page.goto("/projects");
    await expect(page).toHaveURL("/#projects");
    await expect(page.locator("#projects-heading")).toBeInViewport();
  });

  test("the Projects link scrolls there and becomes active", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
      await page
        .getByRole("dialog", { name: "Site menu" })
        .getByRole("link", { name: "Projects", exact: true })
        .click();
    } else {
      await page
        .getByRole("navigation", { name: "Primary" })
        .getByRole("link", { name: "Projects", exact: true })
        .click();
    }
    await expect(page).toHaveURL("/#projects");
    await expect(page.locator("#projects-heading")).toBeInViewport();
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.locator('a[aria-current="page"]:visible')).toHaveText(
      "Projects",
    );
  });

  test("scrolling down from About reaches Projects naturally", async ({
    page,
  }) => {
    await page.goto("/#about");
    const heading = page.locator("#projects-heading");
    for (let i = 0; i < 30; i++) {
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
