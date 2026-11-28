import { expect, test, type Locator, type Page } from "@playwright/test";
import { finalLayout, settle } from "./helpers";

/**
 * M8.2 microinteractions (app/globals.css "Interactions", --ix-* tokens):
 * hover/press/focus feedback that moves inner elements with `translate` /
 * `scale` only, never conflicts with the reveal transforms, never sticks on
 * touch, keeps its colour feedback but no movement under reduced motion, and
 * leaves the resting look unchanged.
 */

const style = (loc: Locator, prop: string) =>
  loc.evaluate(
    (el, p) => getComputedStyle(el).getPropertyValue(p).trim(),
    prop,
  );

const box = (link: Locator) => link.locator(".pixel-box").first();

/** Loads `/`, shows the final layout (no reveals pending), scrolls to `sel`. */
async function ready(page: Page, sel?: string) {
  await page.goto("/");
  await finalLayout(page);
  if (sel) await page.locator(sel).first().scrollIntoViewIfNeeded();
  await settle(page);
}

async function hoverAndSettle(page: Page, loc: Locator) {
  await loc.hover();
  await settle(page);
}

test.describe("desktop pointer", () => {
  test.skip(({ isMobile }) => isMobile, "fine hover pointer");

  test("timings and distances come from the central tokens", async ({
    page,
  }) => {
    await page.goto("/");
    const t = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      const ms = (n: string) => {
        const v = cs.getPropertyValue(n).trim();
        return v.endsWith("ms") ? parseFloat(v) : parseFloat(v) * 1000;
      };
      const px = (n: string) => parseFloat(cs.getPropertyValue(n));
      return {
        press: ms("--ix-press"),
        hover: ms("--ix-hover"),
        nav: ms("--ix-nav"),
        dialog: ms("--ix-dialog"),
        lift: px("--ix-lift"),
        card: px("--ix-lift-card"),
        tile: px("--ix-lift-tile"),
        zoom: parseFloat(cs.getPropertyValue("--ix-zoom")),
      };
    });
    expect(t.press).toBeGreaterThanOrEqual(100);
    expect(t.press).toBeLessThanOrEqual(150);
    expect(t.hover).toBeGreaterThanOrEqual(160);
    expect(t.hover).toBeLessThanOrEqual(220);
    expect(t.nav).toBe(200);
    expect(t.dialog).toBeGreaterThanOrEqual(200);
    expect(t.dialog).toBeLessThanOrEqual(250);
    expect(t.lift).toBeGreaterThanOrEqual(2);
    expect(t.lift).toBeLessThanOrEqual(3);
    expect(t.card).toBeGreaterThanOrEqual(2);
    expect(t.tile).toBeGreaterThanOrEqual(4);
    expect(t.tile).toBeLessThanOrEqual(6);
    expect(t.zoom).toBeGreaterThanOrEqual(1.02);
    expect(t.zoom).toBeLessThanOrEqual(1.04);
  });

  test("at rest nothing is moved, zoomed or highlighted", async ({ page }) => {
    await ready(page);
    await page.mouse.move(0, 0);
    const rest = await page.evaluate(() => {
      const all = (sel: string) => [
        ...document.querySelectorAll<HTMLElement>(sel),
      ];
      const moved = [
        ...all(".pixel-box"),
        ...all(".project-card"),
        ...all(".project-card__art"),
        ...all(".tech-tile__body"),
        ...all(".contact-card"),
      ]
        .filter((el) => !el.closest("[aria-current]"))
        .filter((el) => {
          const cs = getComputedStyle(el);
          return (
            cs.translate !== "none" || (cs.scale !== "none" && cs.scale !== "1")
          );
        }).length;
      const indicators = all(".nav-indicator").map((el) => ({
        active: el.hasAttribute("data-active"),
        opacity: getComputedStyle(el).opacity,
      }));
      return { moved, indicators };
    });
    expect(rest.moved).toBe(0);
    for (const i of rest.indicators) {
      expect(i.opacity).toBe(i.active ? "1" : "0");
    }
  });

  test("pixel buttons lift on hover, arrows lean their way, fill brightens", async ({
    page,
  }) => {
    await ready(page);
    const resume = page.getByRole("link", { name: /View Resume/ });
    const restFill = await style(box(resume), "--box-fill");
    await hoverAndSettle(page, resume);
    expect(await style(box(resume), "translate")).toBe("0px -2px");
    expect(await style(box(resume), "--box-fill")).not.toBe(restFill);
    // ↗ leans up and right.
    const upRight = resume.locator(".lucide-arrow-up-right");
    const [x, y] = (await style(upRight, "translate"))
      .split(" ")
      .map(parseFloat);
    expect(x).toBeGreaterThan(1.5);
    expect(y).toBeLessThan(-1.5);

    // → leans right.
    const explore = page.getByRole("link", { name: "Explore My World" });
    await hoverAndSettle(page, explore);
    expect(
      await style(explore.locator(".lucide-arrow-right"), "translate"),
    ).toBe("3px");
    // The leading icon (gamepad) stays put.
    expect(
      await style(
        explore.locator(".lucide-gamepad-2, svg").first(),
        "translate",
      ),
    ).toBe("none");

    // Social tiles and Let's Build share the behaviour.
    const github = page
      .getByRole("link", { name: "GitHub (opens in a new tab)" })
      .first();
    await hoverAndSettle(page, github);
    expect(await style(box(github), "translate")).toBe("0px -2px");
    const lets = page
      .getByRole("banner")
      .getByRole("link", { name: "Let’s Build" });
    await hoverAndSettle(page, lets);
    expect(await style(box(lets), "translate")).toBe("0px -2px");
    expect(await style(lets.locator(".lucide-arrow-right"), "translate")).toBe(
      "3px",
    );
  });

  test("pressing sinks the block and flattens its bevel", async ({ page }) => {
    await ready(page);
    const explore = page.getByRole("link", { name: "Explore My World" });
    const b = await explore.boundingBox();
    if (!b) throw new Error("no button");
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down();
    await settle(page);
    expect(await style(box(explore), "translate")).toBe("0px 2px");
    expect(await style(box(explore), "--box-bevel-depth")).toBe("1px");
    // The focus ring lives on the link, which itself never moves.
    expect(await style(explore, "transform")).toBe("none");
    await page.mouse.move(0, 0);
    await page.mouse.up();
    await settle(page);
    expect(await style(box(explore), "translate")).toBe("none");
  });

  test("keyboard focus: visible ring and colour feedback, no movement", async ({
    page,
  }) => {
    await ready(page);
    const resume = page.getByRole("link", { name: /View Resume/ });
    const restFill = await style(box(resume), "--box-fill");
    for (let i = 0; i < 20; i++) {
      await page.keyboard.press("Tab");
      if (await resume.evaluate((el) => el === document.activeElement)) break;
    }
    await expect(resume).toBeFocused();
    await settle(page);
    expect(await style(resume, "outline-style")).toBe("solid");
    expect(
      parseFloat(await style(resume, "outline-width")),
    ).toBeGreaterThanOrEqual(3);
    expect(await style(box(resume), "--box-fill")).not.toBe(restFill);
    expect(await style(box(resume), "translate")).toBe("none");
  });

  test("Let's Build stays pressed in while Contact is current", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await finalLayout(page);
    const lets = page
      .getByRole("banner")
      .getByRole("link", { name: "Let’s Build" });
    await expect(lets).toHaveAttribute("aria-current", "page");
    await hoverAndSettle(page, lets);
    expect(await style(box(lets), "translate")).toBe("none");
    expect(await style(box(lets), "transform")).not.toBe("none");
  });

  test("navigation: the underline grows into place and previews on hover", async ({
    page,
  }) => {
    await ready(page);
    const nav = page.getByRole("navigation", { name: "Primary" });
    const projects = nav.getByRole("link", { name: "Projects", exact: true });
    const indicator = projects.locator(".nav-indicator");
    expect(await style(indicator, "opacity")).toBe("0");
    expect(await style(indicator, "transition-duration")).toContain("0.2s");
    await hoverAndSettle(page, projects);
    expect(await style(indicator, "opacity")).toBe("1");
    expect(await style(indicator, "scale")).toBe("0.75 1");
    // Becoming active (scroll tracking unchanged): full width, lime.
    await page.mouse.move(0, 0);
    const top = await page
      .locator("#projects")
      .evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await page.evaluate(
      (y) => window.scrollTo({ top: y, behavior: "instant" }),
      top,
    );
    await expect(projects).toHaveAttribute("aria-current", "page");
    await settle(page);
    expect(await style(indicator, "opacity")).toBe("1");
    expect(await style(indicator, "scale")).toBe("1");
    // Still only five links and no Contact link.
    await expect(nav.getByRole("link")).toHaveCount(5);
  });

  test("tech tiles rise and brighten, but stay informational", async ({
    page,
  }) => {
    await ready(page, "#tech-stack-heading");
    const tile = page.locator(".tech-tile").nth(2);
    const before = await tile.evaluate((el) => ({
      top: (el as HTMLElement).offsetTop,
      left: (el as HTMLElement).offsetLeft,
    }));
    await hoverAndSettle(page, tile.locator(".tech-tile__body"));
    expect(await style(tile.locator(".tech-tile__body"), "translate")).toBe(
      "0px -5px",
    );
    expect(await style(tile.locator(".tech-tile__art"), "filter")).toContain(
      "brightness",
    );
    // Its place in the staggered arrangement is unchanged.
    const after = await tile.evaluate((el) => ({
      top: (el as HTMLElement).offsetTop,
      left: (el as HTMLElement).offsetLeft,
    }));
    expect(after).toEqual(before);
    // Not interactive: no link, no tab stop, no pointer cursor.
    await expect(page.locator(".tech-tile a, .tech-tile button")).toHaveCount(
      0,
    );
    expect(await tile.evaluate((el) => (el as HTMLElement).tabIndex)).toBe(-1);
    expect(await style(tile.locator(".tech-tile__body"), "cursor")).not.toBe(
      "pointer",
    );
  });

  test("project cards lift with a contained zoom; no shift, no overlap", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await ready(page, "#projects .project-card");
    const cards = page.locator(".project-card");
    const rects = () =>
      cards.evaluateAll((els) =>
        els.map((el) => {
          const h = el as HTMLElement;
          return {
            x: h.offsetLeft,
            y: h.offsetTop,
            w: h.offsetWidth,
            h: h.offsetHeight,
          };
        }),
      );
    const before = await rects();
    const middle = cards.nth(1);
    await page.mouse.move(0, 0);
    await settle(page);
    const restBorder = await style(middle, "border-top-color");
    await hoverAndSettle(page, middle.locator(".project-card__art"));
    expect(await style(middle, "translate")).toBe("0px -4px");
    expect(await style(middle, "border-top-color")).not.toBe(restBorder);
    expect(await style(middle.locator(".project-card__art"), "scale")).toBe(
      "1.03",
    );
    // The zoom stays inside the illustration's own frame.
    expect(
      await middle
        .locator(".project-card__art")
        .evaluate(
          (el) => getComputedStyle(el.parentElement as Element).overflow,
        ),
    ).toBe("hidden");
    // Layout boxes unchanged: equal sizes, no neighbour moved, no overflow.
    expect(await rects()).toEqual(before);
    const [a, b, c] = await rects();
    expect(a!.h).toBe(b!.h);
    expect(b!.h).toBe(c!.h);
    const gaps = await cards.evaluateAll((els) => {
      const r = els.map((el) => el.getBoundingClientRect());
      return [r[1]!.left - r[0]!.right, r[2]!.left - r[1]!.right];
    });
    for (const g of gaps) expect(g).toBeGreaterThan(10);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
    // The reveal wrapper is untouched by the hover (separate element/property).
    expect(
      await style(page.locator(".project-card-slot").nth(1), "transform"),
    ).toBe("none");
    // Buttons still work on a hovered card.
    await middle.getByRole("button", { name: /View Project/ }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
  });

  test("the details dialog fades and settles in and out, natively", async ({
    page,
  }) => {
    await ready(page, "#projects .project-card");
    const trigger = page.getByRole("button", {
      name: "View Project: KAVACH 2.0",
    });
    await trigger.click();
    const dialog = page.getByRole("dialog", { name: "KAVACH 2.0" });
    // Open at once (no functional delay), then the short transition.
    await expect(dialog).toHaveAttribute("open", "");
    expect(await style(dialog, "transition-duration")).toContain("0.22s");
    await settle(page);
    expect(await style(dialog, "opacity")).toBe("1");
    expect(await style(dialog, "scale")).toBe("1");
    // Native behaviour kept: focus inside, Escape closes, focus returns.
    expect(
      await dialog.evaluate((d) => d.contains(document.activeElement)),
    ).toBe(true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
    // Backdrop click closes too.
    await trigger.click();
    await expect(dialog).toBeVisible();
    await settle(page);
    await page.mouse.click(5, 5);
    await expect(dialog).toBeHidden();
  });

  test("experience tags: a faint tint only, never clickable-looking", async ({
    page,
  }) => {
    await ready(page, ".experience-tag");
    const tag = page.locator(".experience-tag").first();
    await page.mouse.move(0, 0);
    await settle(page);
    const rest = await style(tag, "background-color");
    await hoverAndSettle(page, tag);
    expect(await style(tag, "background-color")).not.toBe(rest);
    expect(await style(tag, "translate")).toBe("none");
    expect(await style(tag, "cursor")).not.toBe("pointer");
    await expect(
      page.locator(".experience-tag a, .experience-tag button"),
    ).toHaveCount(0);
  });

  test("achievement card: the golden line warms on hover", async ({ page }) => {
    await ready(page, ".achievement-card");
    const card = page.locator(".achievement-card");
    await page.mouse.move(0, 0);
    await settle(page);
    const rest = await style(card, "--box-outline");
    await hoverAndSettle(page, card.locator(".achievement-event"));
    expect(await style(card, "--box-outline")).not.toBe(rest);
    expect(await style(card, "translate")).toBe("none");
  });

  test("contact cards: border, lift and icon nudge on hover; border on focus", async ({
    page,
  }) => {
    await ready(page, "#contact .contact-card");
    const card = page.locator(".contact-card").nth(1);
    await page.mouse.move(0, 0);
    await settle(page);
    const restBorder = await style(card, "border-top-color");
    await hoverAndSettle(page, card);
    expect(await style(card, "translate")).toBe("0px -2px");
    expect(await style(card, "border-top-color")).not.toBe(restBorder);
    expect(await style(card.locator(".contact-card__icon"), "scale")).toBe(
      "1.08",
    );
    await expect(card).toHaveAttribute(
      "href",
      "https://github.com/ARYANBUILDS707",
    );

    // Keyboard: the border emphasis without movement.
    await page.mouse.move(0, 0);
    const email = page.locator(".contact-card").first();
    await email.focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    await expect(email).toBeFocused();
    await settle(page);
    expect(await style(email, "border-top-color")).not.toBe(restBorder);
    expect(await style(email, "translate")).toBe("none");
  });

  test("Send Me an Email and Back to Top use the shared button feedback", async ({
    page,
  }) => {
    await ready(page, "#contact .contact-actions");
    const back = page.getByRole("link", { name: "Back to Top" });
    await hoverAndSettle(page, back);
    expect(await style(box(back), "translate")).toBe("0px -2px");
    expect(await style(back.locator(".lucide-arrow-up"), "translate")).toBe(
      "0px -3px",
    );
    const send = page.getByRole("link", { name: /^Send Me an Email/ });
    await hoverAndSettle(page, send);
    expect(await style(box(send), "translate")).toBe("0px -2px");
  });

  test("hovering never shifts layout or widens the page", async ({ page }) => {
    await ready(page);
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    await page.evaluate(() => {
      (window as unknown as { __cls: number }).__cls = 0;
      new PerformanceObserver((list) => {
        for (const e of list.getEntries()) {
          (window as unknown as { __cls: number }).__cls += (
            e as PerformanceEntry & { value: number }
          ).value;
        }
      }).observe({ type: "layout-shift" });
    });
    for (const sel of [
      ".tech-tile__body",
      ".project-card__art",
      ".experience-tag",
      ".achievement-event",
      ".contact-card",
    ]) {
      const loc = page.locator(sel).first();
      await loc.scrollIntoViewIfNeeded();
      await hoverAndSettle(page, loc);
    }
    expect(
      await page.evaluate(() => (window as unknown as { __cls: number }).__cls),
    ).toBe(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollHeight),
    ).toBe(height);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      ),
    ).toBeLessThanOrEqual(0);
  });

  test("hover works on revealed content and leaves the reveal untouched", async ({
    page,
  }) => {
    // Real reveal path (no finalLayout): reveal first, then hover.
    await page.goto("/");
    const slot = page.locator(".project-card-slot").first();
    await slot.scrollIntoViewIfNeeded();
    await expect(slot).toHaveAttribute("data-revealed", /.*/);
    await settle(page);
    await hoverAndSettle(page, slot.locator(".project-card__art"));
    expect(await style(slot.locator(".project-card"), "translate")).toBe(
      "0px -4px",
    );
    expect(await style(slot, "transform")).toBe("none");
    expect(await style(slot, "opacity")).toBe("1");
  });
});

test.describe("reduced motion", () => {
  test.skip(({ isMobile }) => isMobile, "fine hover pointer");
  test.use({ reducedMotion: "reduce" });

  test("no movement or zoom; colour and border feedback remain", async ({
    page,
  }) => {
    await ready(page);
    const resume = page.getByRole("link", { name: /View Resume/ });
    const restFill = await style(box(resume), "--box-fill");
    await hoverAndSettle(page, resume);
    expect(await style(box(resume), "translate")).toBe("none");
    expect(
      await style(resume.locator(".lucide-arrow-up-right"), "translate"),
    ).toBe("none");
    expect(await style(box(resume), "--box-fill")).not.toBe(restFill);

    const card = page.locator(".project-card").nth(0);
    await card.scrollIntoViewIfNeeded();
    // Park the pointer away first: after scrolling it may sit over the card.
    await page.mouse.move(0, 0);
    await settle(page);
    const restBorder = await style(card, "border-top-color");
    await hoverAndSettle(page, card.locator(".project-card__art"));
    expect(await style(card, "translate")).toBe("none");
    expect(await style(card.locator(".project-card__art"), "scale")).toBe(
      "none",
    );
    expect(await style(card, "border-top-color")).not.toBe(restBorder);

    const tile = page.locator(".tech-tile__body").first();
    await tile.scrollIntoViewIfNeeded();
    await hoverAndSettle(page, tile);
    expect(await style(tile, "translate")).toBe("none");

    // Pressing does not move the block either.
    const explore = page.getByRole("link", { name: "Explore My World" });
    await explore.scrollIntoViewIfNeeded();
    const b = await explore.boundingBox();
    if (!b) throw new Error("no button");
    await page.mouse.move(b.x + b.width / 2, b.y + b.height / 2);
    await page.mouse.down();
    expect(await style(box(explore), "translate")).toBe("none");
    await page.mouse.up();
  });

  test("the dialog opens and closes without scaling", async ({ page }) => {
    await ready(page, "#projects .project-card");
    await page.getByRole("button", { name: "View Project: DigiVault" }).click();
    const dialog = page.getByRole("dialog", { name: "DigiVault" });
    await expect(dialog).toBeVisible();
    expect(await style(dialog, "scale")).toBe("none");
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
  });
});

test.describe("touch", () => {
  test.skip(({ isMobile }) => !isMobile, "touch device");

  test("no hover effects and no sticky hover after a tap", async ({ page }) => {
    await ready(page);
    expect(
      await page.evaluate(
        () => window.matchMedia("(hover: hover) and (pointer: fine)").matches,
      ),
    ).toBe(false);
    // Tap a button that opens something, close it, then check the trigger.
    const trigger = page.getByRole("button", {
      name: "View Project: KAVACH 2.0",
    });
    await trigger.scrollIntoViewIfNeeded();
    const restFill = await style(box(trigger), "--box-fill");
    await trigger.tap();
    const dialog = page.getByRole("dialog", { name: "KAVACH 2.0" });
    await expect(dialog).toBeVisible();
    // Closed by touch (Escape would be a keyboard action, which rightly
    // shows the keyboard focus feedback on the returned focus).
    await dialog.getByRole("button", { name: "Close project details" }).tap();
    await expect(dialog).toBeHidden();
    await settle(page);
    expect(await style(box(trigger), "translate")).toBe("none");
    // Focus returned to it programmatically, which is not focus-visible on
    // touch, and there is no hover: the resting fill.
    expect(await style(box(trigger), "--box-fill")).toBe(restFill);

    // A tapped project card and tile do not lift or zoom.
    const card = page.locator(".project-card").first();
    await card.locator(".project-card__art").tap();
    await settle(page);
    expect(await style(card, "translate")).toBe("none");
    expect(await style(card.locator(".project-card__art"), "scale")).toBe(
      "none",
    );
    const tile = page.locator(".tech-tile__body").first();
    await tile.scrollIntoViewIfNeeded();
    await tile.tap();
    await settle(page);
    expect(await style(tile, "translate")).toBe("none");
  });

  test("touch targets stay at least 44px", async ({ page }) => {
    await ready(page);
    const sizes = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".pixel-press, .contact-card")]
        .filter((el) => el.offsetParent !== null)
        .map((el) => el.getBoundingClientRect().height),
    );
    expect(sizes.length).toBeGreaterThan(5);
    for (const h of sizes) expect(h).toBeGreaterThanOrEqual(44);
  });
});
