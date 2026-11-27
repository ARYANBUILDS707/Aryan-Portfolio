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
