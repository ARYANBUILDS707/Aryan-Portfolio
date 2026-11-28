import { expect, test, type Page } from "@playwright/test";
import { finalLayout, settle } from "./helpers";

/**
 * M8.1 scroll reveals (lib/reveal.ts, app/globals.css "Reveal"): the
 * entrance system runs with motion allowed (Playwright's default), plays once
 * per page load, never hides content from keyboard, no-JS or reduced-motion
 * visitors, and leaves the approved layout exactly as it was.
 */

const opacityOf = (page: Page, selector: string) =>
  page
    .locator(selector)
    .first()
    .evaluate((el) => getComputedStyle(el).opacity);

/** Scrolls the whole page in viewport-sized steps, so everything reveals. */
async function scrollThrough(page: Page) {
  const height = await page.evaluate(
    () => document.documentElement.scrollHeight,
  );
  const step = await page.evaluate(() => Math.round(window.innerHeight * 0.6));
  for (let y = 0; y <= height; y += step) {
    await page.evaluate(
      (top) => window.scrollTo({ top, behavior: "instant" }),
      y,
    );
    await page.waitForTimeout(60);
  }
}

/** Document-relative boxes of every reveal target. */
const revealBoxes = (page: Page) =>
  page.evaluate(() =>
    [...document.querySelectorAll<HTMLElement>("[data-reveal], [data-intro]")]
      .filter((el) => el.offsetParent !== null || el.tagName === "FOOTER")
      .map((el) => {
        const r = el.getBoundingClientRect();
        return {
          x: Math.round(r.left * 2) / 2,
          y: Math.round((r.top + window.scrollY) * 2) / 2,
          w: Math.round(r.width * 2) / 2,
          h: Math.round(r.height * 2) / 2,
        };
      }),
  );

test.describe("system", () => {
  test("switches on before paint and hides only what is still below the fold", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-reveal", "on");
    // Below the fold: not yet revealed, so hidden and offset.
    const card = page.locator("#projects .project-card-slot").first();
    await expect(card).not.toHaveAttribute("data-revealed", /.*/);
    expect(await card.evaluate((el) => getComputedStyle(el).opacity)).toBe("0");
    // Still in the accessibility tree (opacity only).
    await expect(
      page.getByRole("heading", { name: "Things I’ve Built" }),
    ).toHaveCount(1);
    // Scrolled into view: revealed and fully visible once settled.
    await card.scrollIntoViewIfNeeded();
    await expect(card).toHaveAttribute("data-revealed", /^(|done)$/);
    await settle(page);
    expect(await card.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    expect(await card.evaluate((el) => getComputedStyle(el).transform)).toBe(
      "none",
    );
  });

  test("timings come from the central tokens (ease-out, 16–28px, ≤ 1s)", async ({
    page,
  }) => {
    await page.goto("/");
    const t = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      const v = (name: string) => cs.getPropertyValue(name).trim();
      return {
        duration: v("--reveal-duration"),
        ease: v("--reveal-ease"),
        distance: parseFloat(v("--reveal-distance")),
        distanceSm: parseFloat(v("--reveal-distance-sm")),
        scale: parseFloat(v("--reveal-scale")),
        introDuration: v("--reveal-intro-duration"),
        introStagger: v("--reveal-intro-stagger"),
      };
    });
    // Minified CSS may write 640ms as .64s: compare milliseconds.
    const ms = (value: string) =>
      value.endsWith("ms") ? parseFloat(value) : parseFloat(value) * 1000;
    expect(ms(t.duration)).toBe(640);
    // Ease-out curve (minified CSS may drop leading zeros).
    expect(t.ease.replace(/\s|0(?=\.)/g, "")).toBe("cubic-bezier(.22,1,.36,1)");
    for (const d of [t.distance, t.distanceSm]) {
      expect(d).toBeGreaterThanOrEqual(16);
      expect(d).toBeLessThanOrEqual(28);
    }
    expect(t.scale).toBe(0.96);
    // Home's seven steps finish in under a second.
    expect(6 * ms(t.introStagger) + ms(t.introDuration)).toBeLessThan(1000);
  });

  test("content stays visible without JavaScript", async ({ browser }) => {
    const context = await browser.newContext({ javaScriptEnabled: false });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute("data-reveal", /.*/);
    for (const sel of [
      "#hero-name",
      "#projects .project-card-slot",
      "#contact .contact-cards li",
      "footer",
    ]) {
      expect(await opacityOf(page, sel)).toBe("1");
    }
    await context.close();
  });
});

test.describe("Home", () => {
  test("a short load sequence, under one second, controls usable at once", async ({
    page,
  }) => {
    await page.goto("/");
    const steps = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("[data-intro]")].map((el) => {
        const cs = getComputedStyle(el);
        return {
          step: Number(el.dataset.intro),
          name: cs.animationName,
          delay: parseFloat(cs.animationDelay) * 1000,
          duration: parseFloat(cs.animationDuration) * 1000,
        };
      }),
    );
    expect(steps.map((s) => s.step)).toEqual([0, 1, 2, 3, 4, 5, 6]);
    for (const s of steps) {
      expect(s.name).toBe("reveal-intro");
      expect(s.delay).toBeCloseTo(s.step * 70, 0);
    }
    const end = Math.max(...steps.map((s) => s.delay + s.duration));
    expect(end).toBeLessThan(1000);

    // Interactive controls are never blocked: they are hit-testable at once.
    const hittable = await page
      .getByRole("link", { name: "Explore My World" })
      .evaluate((el) => {
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(
          r.x + r.width / 2,
          r.y + r.height / 2,
        );
        return (
          hit !== null &&
          (el === hit || el.contains(hit)) &&
          getComputedStyle(el).pointerEvents !== "none"
        );
      });
    expect(hittable).toBe(true);

    // The scene art and the header are not animated.
    const still = await page.evaluate(() =>
      [".home-scene", ".home-scene-portrait", ".site-header"].map((sel) => {
        const el = document.querySelector(sel);
        return el ? el.getAnimations().length : 0;
      }),
    );
    expect(still).toEqual([0, 0, 0]);

    await settle(page);
    expect(await opacityOf(page, "#hero-name")).toBe("1");
  });
});

test.describe("stagger", () => {
  test("desktop: the three project cards enter 150ms apart", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "desktop row of cards");
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto("/");
    await page.locator("#projects-heading").scrollIntoViewIfNeeded();
    await page
      .locator("#projects .project-card-slot")
      .first()
      .scrollIntoViewIfNeeded();
    const cards = page.locator("#projects .project-card-slot");
    await expect(cards.nth(2)).toHaveAttribute("data-revealed", /.*/);
    const steps = await cards.evaluateAll((els) =>
      els.map((el) => (el as HTMLElement).dataset.revealStep),
    );
    expect(steps).toEqual(["0", "1", "2"]);
    // The resulting delays: 0, 150 and 300ms.
    const delays = await cards.evaluateAll((els) =>
      els.map((el) => {
        const probe = el.cloneNode(false) as HTMLElement;
        probe.dataset.revealed = "";
        probe.style.position = "absolute";
        el.parentElement?.append(probe);
        const d = parseFloat(getComputedStyle(probe).transitionDelay) * 1000;
        probe.remove();
        return Math.round(d);
      }),
    );
    expect(delays).toEqual([0, 150, 300]);
  });

  test("tech tiles enter in a gentle sequence and keep their places", async ({
    page,
  }) => {
    await page.goto("/");
    await page.locator("#tech-stack-heading").scrollIntoViewIfNeeded();
    const tiles = page.locator(".tech-tile");
    await expect(tiles.first()).toHaveAttribute("data-revealed", /.*/);
    const steps = await tiles.evaluateAll((els) =>
      els
        .filter((el) => (el as HTMLElement).dataset.revealed !== undefined)
        .map((el) => Number((el as HTMLElement).dataset.revealStep)),
    );
    // Tiles revealed together count up from 0 in reading order.
    expect(steps[0]).toBe(0);
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i]).toBeGreaterThanOrEqual(steps[i - 1]!);
    }
  });

  test("phones: each project card reveals as it enters, without a delay", async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "stacked cards");
    await page.goto("/");
    const cards = page.locator("#projects .project-card-slot");
    for (let i = 0; i < 3; i++) {
      await cards.nth(i).scrollIntoViewIfNeeded();
      await expect(cards.nth(i)).toHaveAttribute("data-revealed", /.*/);
      // Phones never stagger the cards: no delay whatever its batch.
      const delay = await cards.nth(i).evaluate((el) => {
        const probe = el.cloneNode(false) as HTMLElement;
        probe.dataset.revealed = "";
        probe.style.position = "absolute";
        el.parentElement?.append(probe);
        const d = parseFloat(getComputedStyle(probe).transitionDelay);
        probe.remove();
        return d;
      });
      expect(delay).toBe(0);
    }
  });
});

test.describe("sections", () => {
  test("every section's entrances end fully visible and in place", async ({
    page,
  }) => {
    await page.goto("/");
    await scrollThrough(page);
    await settle(page);
    const pending = await page.evaluate(
      () =>
        [
          ...document.querySelectorAll<HTMLElement>(
            "[data-reveal]:not([data-revealed])",
          ),
        ].filter((el) => el.offsetParent !== null).length,
    );
    expect(pending).toBe(0);
    const states = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>("[data-reveal]")]
        .filter((el) => el.offsetParent !== null)
        .map((el) => {
          const cs = getComputedStyle(el);
          return { opacity: cs.opacity, transform: cs.transform };
        }),
    );
    for (const s of states) {
      expect(s.opacity).toBe("1");
      expect(s.transform).toBe("none");
    }
    // The variants used per section (spot checks).
    for (const [sel, kind] of [
      [".about-section [data-reveal='left']", "left"],
      [".about-section [data-reveal='right']", "right"],
      [".signature-quote", "fade"],
      [".achievement-trophy", "scale"],
      [".contact-scene", "fade"],
      ["footer", "fade"],
    ] as const) {
      await expect(page.locator(sel).first()).toHaveAttribute(
        "data-reveal",
        kind,
      );
    }
    // The single Let's Build CTA; no Contact nav link came back.
    await expect(
      page
        .getByRole("banner")
        .getByRole("link", { name: "Contact", exact: true }),
    ).toHaveCount(0);
  });

  test("the revealed layout is exactly the approved layout (no shift)", async ({
    page,
  }) => {
    await page.goto("/");
    await scrollThrough(page);
    await settle(page);
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    const revealed = await revealBoxes(page);
    await finalLayout(page);
    const final = await revealBoxes(page);
    expect(revealed).toEqual(final);
  });

  test("no cumulative layout shift and no horizontal overflow while revealing", async ({
    page,
  }) => {
    await page.goto("/");
    await page.evaluate(() => {
      (window as unknown as { __cls: number }).__cls = 0;
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const shift = entry as PerformanceEntry & {
            value: number;
            hadRecentInput: boolean;
          };
          if (!shift.hadRecentInput) {
            (window as unknown as { __cls: number }).__cls += shift.value;
          }
        }
      }).observe({ type: "layout-shift", buffered: true });
    });
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    for (let y = 0; y <= height; y += 300) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        y,
      );
      await page.waitForTimeout(40);
      // Left/right entrances never widen the page (the frame clips them).
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      ).toBeLessThanOrEqual(0);
    }
    await settle(page);
    const cls = await page.evaluate(
      () => (window as unknown as { __cls: number }).__cls,
    );
    expect(cls).toBeLessThan(0.01);
  });
});

test.describe("plays once", () => {
  test("scrolling away and back never re-animates or re-hides", async ({
    page,
  }) => {
    await page.goto("/");
    const card = page.locator(".experience-card-slot");
    await card.scrollIntoViewIfNeeded();
    await expect(card).toHaveAttribute("data-revealed", /.*/);
    await settle(page);
    await expect(card).toHaveAttribute("data-revealed", "done");
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForTimeout(150);
    await card.scrollIntoViewIfNeeded();
    // Visible at once on the way back: no transition, still "done".
    expect(await card.evaluate((el) => getComputedStyle(el).opacity)).toBe("1");
    expect(await card.evaluate((el) => el.getAnimations().length)).toBe(0);
    await expect(card).toHaveAttribute("data-revealed", "done");
  });
});

test.describe("navigation", () => {
  test("a direct anchor reveals the destination; passed sections show at once", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await expect(page.locator("#contact-heading")).toBeInViewport();
    await settle(page);
    expect(
      await page
        .locator("#contact [data-reveal]")
        .first()
        .evaluate((el) => getComputedStyle(el).opacity),
    ).toBe("1");
    // Sections above the landing point are revealed too (instantly when
    // jumped over, or as the page glides past them) and fully visible.
    const above = page.locator("#achievements [data-reveal]").first();
    await expect(above).toHaveAttribute("data-revealed", /^(instant|done)$/);
    expect(await above.evaluate((el) => getComputedStyle(el).opacity)).toBe(
      "1",
    );
    // Active-section tracking still works (Contact's state is on Let's Build).
    const desktop = (page.viewportSize()?.width ?? 0) >= 640;
    if (desktop) {
      await expect(
        page.getByRole("banner").getByRole("link", { name: "Let’s Build" }),
      ).toHaveAttribute("aria-current", "page");
    }
  });

  test("section links and back/forward keep working with reveals", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    const nav = isMobile
      ? page.getByRole("dialog", { name: "Site menu" })
      : page.getByRole("navigation", { name: "Primary" });
    await nav.getByRole("link", { name: "Experience", exact: true }).click();
    await expect(page).toHaveURL("/#experience");
    await expect(page.locator("#experience-heading")).toBeInViewport();
    await settle(page);
    expect(
      await page
        .locator(".experience-card-slot")
        .evaluate((el) => getComputedStyle(el).opacity),
    ).toBe("1");
    await page.goBack();
    await expect(page).toHaveURL("/");
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator("#hero-name")).toBeInViewport();
    await page.goForward();
    await expect(page).toHaveURL("/#experience");
    await expect(page.locator("#experience-heading")).toBeInViewport();
  });
});

test.describe("keyboard", () => {
  test.skip(({ isMobile }) => isMobile, "keyboard walkthrough on desktop");

  test("focus never lands on invisible content", async ({ page }) => {
    await page.goto("/");
    // Tab forward until focus reaches the Projects section (below the fold).
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press("Tab");
      const inProjects = await page.evaluate(
        () => !!document.activeElement?.closest("#projects"),
      );
      if (inProjects) break;
    }
    const state = await page.evaluate(() => {
      const el = document.activeElement as HTMLElement | null;
      const wrapper = el?.closest<HTMLElement>("[data-reveal]");
      // Every revealing ancestor of the focused element, at this instant.
      const chain: string[] = [];
      let node: HTMLElement | null | undefined = wrapper;
      while (node) {
        chain.push(getComputedStyle(node).opacity);
        node = node.parentElement?.closest<HTMLElement>("[data-reveal]");
      }
      return { inProjects: !!el?.closest("#projects"), chain };
    });
    expect(state.inProjects).toBe(true);
    expect(state.chain.length).toBeGreaterThan(0);
    for (const opacity of state.chain) expect(opacity).toBe("1");
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no entrance motion at all: everything visible immediately", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute("data-reveal", /.*/);
    const states = await page.evaluate(() =>
      [
        ...document.querySelectorAll<HTMLElement>(
          "[data-reveal], [data-intro]",
        ),
      ].map((el) => {
        const cs = getComputedStyle(el);
        return {
          opacity: cs.opacity,
          transform: cs.transform,
          animations: el.getAnimations().length,
        };
      }),
    );
    expect(states.length).toBeGreaterThan(30);
    for (const s of states) {
      expect(s.opacity).toBe("1");
      expect(s.transform).toBe("none");
      expect(s.animations).toBe(0);
    }
  });

  test("anchor navigation stays instant", async ({ page }) => {
    await page.goto("/");
    expect(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollBehavior,
      ),
    ).toBe("auto");
    await page.goto("/#achievements");
    await expect(page.locator("#achievements-heading")).toBeInViewport();
    expect(await opacityOf(page, ".achievement-card-slot")).toBe("1");
  });
});
