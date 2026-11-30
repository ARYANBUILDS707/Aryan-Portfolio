import { expect, test, type Page } from "@playwright/test";
import { finalLayout, settle } from "./helpers";

// Ambient motion on (the config pauses it for the feature specs).
test.use({ storageState: { cookies: [], origins: [] } });

/**
 * M8.3 ambient environment (lib/ambient.ts, components/scene, app/globals.css
 * "Ambient"): decorative, artwork-aligned, paused off screen and in hidden
 * tabs, removed under reduced motion and when the visitor pauses motion.
 */

const SCENES = [
  "home",
  "homePortrait",
  "cabin",
  "kavach",
  "digivault",
  "paysetu",
  "lantern",
  "trophy",
  "crown",
  "portal",
] as const;

const layer = (page: Page, scene: string) =>
  page.locator(`[data-ambient-scene="${scene}"]`);

/** Play state of every animation inside a layer. */
const playStates = (page: Page, scene: string) =>
  layer(page, scene).evaluate((el) =>
    el.getAnimations({ subtree: true }).map((a) => a.playState),
  );

const scrollTo = (page: Page, selector: string) =>
  page.evaluate((sel) => {
    const el = document.querySelector(sel);
    if (!el) throw new Error(`missing ${sel}`);
    const r = el.getBoundingClientRect();
    window.scrollTo({ top: r.top + window.scrollY - 80, behavior: "instant" });
  }, selector);

test.describe("system", () => {
  test("initialises one decorative layer per painting", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-ambient", "on");
    for (const scene of SCENES) {
      await expect(layer(page, scene)).toHaveCount(1);
      await expect(layer(page, scene)).toHaveAttribute("aria-hidden", "true");
    }
    const a11y = await page.evaluate(() =>
      [...document.querySelectorAll<HTMLElement>(".ambient")].map((el) => ({
        pointer: getComputedStyle(el).pointerEvents,
        focusable: el.querySelectorAll("a, button, input, [tabindex]").length,
        text: el.textContent?.trim() ?? "",
      })),
    );
    for (const l of a11y) {
      expect(l.pointer).toBe("none");
      expect(l.focusable).toBe(0);
      expect(l.text).toBe("");
    }
  });

  test("centralised, slow timings; never flashing", async ({ page }) => {
    await page.goto("/");
    const durations = await page.evaluate(() =>
      [...document.querySelectorAll(".ambient")].flatMap((el) =>
        el
          .getAnimations({ subtree: true })
          .map((a) => Number(a.effect?.getTiming().duration ?? 0)),
      ),
    );
    expect(durations.length).toBeGreaterThan(0);
    // Every loop lasts well over a second (nothing near 3 flashes per second).
    for (const d of durations) expect(d).toBeGreaterThanOrEqual(1500);
    const tokens = await page.evaluate(() => {
      const cs = getComputedStyle(document.documentElement);
      return ["--ambient-flicker", "--ambient-swirl", "--ambient-fall"].map(
        (n) => cs.getPropertyValue(n).trim(),
      );
    });
    for (const t of tokens) expect(t).not.toBe("");
  });

  test("particle limits: few animated elements, fewer on phones", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    const counts = await page.evaluate(() => {
      // Rendered at all (an ancestor may be display: none).
      const shown = (el: Element) => el.checkVisibility();
      const layers = [...document.querySelectorAll<HTMLElement>(".ambient")];
      return {
        total: layers.reduce(
          (n, l) =>
            n +
            [...l.querySelectorAll("*")].filter(
              (c) => c.getAnimations().length > 0 && shown(c),
            ).length,
          0,
        ),
        desktopOnlyShown: [
          ...document.querySelectorAll(".ambient-particle--desktop"),
        ].filter(shown).length,
      };
    });
    expect(counts.total).toBeLessThanOrEqual(isMobile ? 40 : 50);
    if (isMobile) expect(counts.desktopOnlyShown).toBe(0);
    else expect(counts.desktopOnlyShown).toBeGreaterThan(0);
  });
});

test.describe("positioning", () => {
  test.skip(({ isMobile }) => isMobile, "desktop project sizes");

  for (const [width, height] of [
    [1920, 1080],
    [1672, 941],
    [1440, 900],
    [1280, 1024],
    [1024, 768],
  ] as const) {
    test(`${width}×${height}: Home effects sit on the painted waterfalls`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/");
      const m = await page.evaluate(() => {
        const art = document
          .querySelector('[data-ambient-scene="home"]')
          ?.getBoundingClientRect();
        const scene = document
          .querySelector(".home-scene")
          ?.getBoundingClientRect();
        const fall = document
          .querySelector('[data-ambient-scene="home"] .ambient-stream')
          ?.getBoundingClientRect();
        if (!art || !scene || !fall) throw new Error("missing");
        return { art, scene, fall };
      });
      // The layer is the painting's drawn box: the window's width, its
      // aspect ratio, centred (16:9 and wider) or bottom-anchored (taller).
      expect(Math.abs(m.art.width - m.scene.width)).toBeLessThanOrEqual(1);
      expect(
        Math.abs(m.art.height - (m.scene.width * 941) / 1672),
      ).toBeLessThanOrEqual(1);
      const taller = width / height < 1672 / 941;
      if (taller) {
        expect(Math.abs(m.art.bottom - m.scene.bottom)).toBeLessThanOrEqual(1);
      } else {
        const centre = (m.scene.top + m.scene.bottom) / 2;
        expect(
          Math.abs((m.art.top + m.art.bottom) / 2 - centre),
        ).toBeLessThanOrEqual(1);
      }
      // The left waterfall: measured at x 55.1%, width 2.3% of the painting.
      expect(
        Math.abs(m.fall.left - (m.art.left + m.art.width * 0.551)),
      ).toBeLessThanOrEqual(1);
      expect(Math.abs(m.fall.width - m.art.width * 0.023)).toBeLessThanOrEqual(
        1,
      );
    });
  }

  test("each layer is exactly its painting's box", async ({ page }) => {
    await page.goto("/");
    await finalLayout(page);
    const pairs = await page.evaluate(() =>
      [
        "cabin",
        "kavach",
        "digivault",
        "paysetu",
        "lantern",
        "trophy",
        "portal",
      ].map((scene) => {
        const layer = document.querySelector(`[data-ambient-scene="${scene}"]`);
        // The painting is the image inside the same positioned box.
        const img = layer?.parentElement?.querySelector("img");
        const box = (el: Element | null | undefined) => {
          const r = el?.getBoundingClientRect();
          return r ? [r.left, r.top, r.width, r.height].map(Math.round) : null;
        };
        return { scene, layer: box(layer), art: box(img) };
      }),
    );
    for (const p of pairs) {
      expect(p.layer, p.scene).not.toBeNull();
      expect(p.art, p.scene).not.toBeNull();
      for (let i = 0; i < 4; i++) {
        expect(
          Math.abs((p.layer as number[])[i]! - (p.art as number[])[i]!),
          p.scene,
        ).toBeLessThanOrEqual(1);
      }
    }
  });

  test("the portal energy stays inside the portal", async ({ page }) => {
    await page.goto("/#contact");
    await finalLayout(page);
    const m = await page.evaluate(() => {
      const art = document
        .querySelector('[data-ambient-scene="portal"]')
        ?.getBoundingClientRect();
      const swirl = document
        .querySelector(".ambient-swirl")
        ?.getBoundingClientRect();
      if (!art || !swirl) throw new Error("missing");
      return {
        x: (swirl.left - art.left) / art.width,
        y: (swirl.top - art.top) / art.height,
        r: (swirl.right - art.left) / art.width,
        b: (swirl.bottom - art.top) / art.height,
      };
    });
    // Measured purple energy: x 39.4–57.0%, y 49.5–75.6% of the scene.
    expect(m.x).toBeCloseTo(0.394, 2);
    expect(m.r).toBeCloseTo(0.57, 2);
    expect(m.y).toBeCloseTo(0.495, 2);
    expect(m.b).toBeCloseTo(0.756, 2);
  });
});

test.describe("performance", () => {
  test("only on-screen layers run; off-screen ones are paused", async ({
    page,
  }) => {
    await page.goto("/");
    await page.waitForTimeout(300);
    // Contact is far below: paused.
    await expect(layer(page, "portal")).not.toHaveAttribute(
      "data-ambient-active",
      /.*/,
    );
    for (const s of await playStates(page, "portal")) expect(s).toBe("paused");
    await scrollTo(page, "#contact");
    await expect(layer(page, "portal")).toHaveAttribute(
      "data-ambient-active",
      "",
    );
    await expect
      .poll(async () =>
        (await playStates(page, "portal")).every((s) => s === "running"),
      )
      .toBe(true);
    // Home, now far above: paused again.
    const homeScene =
      (page.viewportSize()?.width ?? 0) >= 1024 ? "home" : "homePortrait";
    await expect(layer(page, homeScene)).not.toHaveAttribute(
      "data-ambient-active",
      /.*/,
    );
  });

  test("a hidden tab freezes every layer", async ({ page }) => {
    await page.goto("/#contact");
    await expect(layer(page, "portal")).toHaveAttribute(
      "data-ambient-active",
      "",
    );
    await page.evaluate(() => {
      Object.defineProperty(document, "visibilityState", {
        configurable: true,
        get: () => "hidden",
      });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(page.locator("html")).toHaveAttribute("data-tab-hidden", "");
    for (const s of await playStates(page, "portal")) expect(s).toBe("paused");
    await page.evaluate(() => {
      Object.defineProperty(document, "visibilityState", {
        configurable: true,
        get: () => "visible",
      });
      document.dispatchEvent(new Event("visibilitychange"));
    });
    await expect(page.locator("html")).not.toHaveAttribute(
      "data-tab-hidden",
      /.*/,
    );
    await expect
      .poll(async () =>
        (await playStates(page, "portal")).every((s) => s === "running"),
      )
      .toBe(true);
  });

  test("no layout shift, no horizontal overflow, same page height", async ({
    page,
  }) => {
    await page.goto("/");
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
    const height = await page.evaluate(
      () => document.documentElement.scrollHeight,
    );
    for (let y = 0; y <= height; y += 500) {
      await page.evaluate(
        (top) => window.scrollTo({ top, behavior: "instant" }),
        y,
      );
      await page.waitForTimeout(60);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - window.innerWidth,
        ),
      ).toBeLessThanOrEqual(0);
    }
    expect(
      await page.evaluate(() => (window as unknown as { __cls: number }).__cls),
    ).toBe(0);
    // The layers add nothing to the layout: paused (removed) = same height.
    await page.evaluate(
      () => (document.documentElement.dataset.motion = "paused"),
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollHeight),
    ).toBe(height);
  });
});

test.describe("pointer safety", () => {
  test("decorative layers never catch the pointer", async ({ page }) => {
    await page.goto("/#contact");
    await finalLayout(page);
    const hits = await page.evaluate(() =>
      [".ambient-swirl", ".ambient-glow", ".ambient-particle"].map((sel) => {
        const el = document.querySelector(
          '[data-ambient-scene="portal"] ' + sel,
        );
        if (!el) return "missing";
        const r = el.getBoundingClientRect();
        const hit = document.elementFromPoint(
          r.left + r.width / 2,
          r.top + r.height / 2,
        );
        return hit?.closest(".ambient") ? "ambient" : "page";
      }),
    );
    expect(hits).toEqual(["page", "page", "page"]);
    // Controls next to the art stay usable (a hovered card's lights zoom with
    // its art; its buttons still open the dialog).
    await page.goto("/");
    await finalLayout(page);
    const view = page.getByRole("button", { name: "View Project: KAVACH 2.0" });
    await view.scrollIntoViewIfNeeded();
    await view.click();
    await expect(
      page.getByRole("dialog", { name: "KAVACH 2.0" }),
    ).toBeVisible();
  });
});

test.describe("pause motion", () => {
  test("pauses and resumes every ambient layer, and remembers the choice", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    const openToggle = async () => {
      if (isMobile) {
        await page.getByRole("button", { name: "Open menu" }).click();
        return page.getByRole("dialog", { name: "Site menu" });
      }
      return page.getByRole("banner");
    };
    let scope = await openToggle();
    const pause = scope.getByRole("button", { name: /^Pause motion/ });
    await expect(pause).toBeVisible();
    // Not a navigation link, and a real target.
    expect((await pause.boundingBox())?.height ?? 0).toBeGreaterThanOrEqual(44);
    await pause.click();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
    const displays = await page.evaluate(() =>
      [...document.querySelectorAll(".ambient")].map(
        (el) => getComputedStyle(el).display,
      ),
    );
    for (const d of displays) expect(d).toBe("none");
    await expect(
      scope.getByRole("button", { name: /^Resume motion/ }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => localStorage.getItem("aryan-dev:motion")),
    ).toBe("paused");

    // Remembered across a reload, applied before paint.
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-motion", "paused");
    scope = await openToggle();
    const resume = scope.getByRole("button", { name: /^Resume motion/ });
    await expect(resume).toBeVisible();
    await resume.click();
    await expect(page.locator("html")).not.toHaveAttribute("data-motion", /.*/);
    expect(
      await page.evaluate(() => localStorage.getItem("aryan-dev:motion")),
    ).toBeNull();
    await expect(
      scope.getByRole("button", { name: /^Pause motion/ }),
    ).toBeVisible();
    // No extra navigation link appeared.
    await expect(
      page
        .getByRole("navigation", { name: "Primary" })
        .first()
        .getByRole("link"),
    ).toHaveCount(5);
  });

  test("the paused page is exactly the static design", async ({ browser }) => {
    const shot = async (reducedMotion: "reduce" | "no-preference") => {
      const context = await browser.newContext({
        viewport: { width: 1440, height: 900 },
        reducedMotion,
      });
      const page = await context.newPage();
      await page.goto("/#contact");
      await finalLayout(page);
      if (reducedMotion === "no-preference") {
        await page.evaluate(
          () => (document.documentElement.dataset.motion = "paused"),
        );
      }
      await page.evaluate(() => document.fonts.ready);
      await page.waitForLoadState("networkidle");
      // The hash scroll glides when motion is allowed: wait until it rests.
      let last = -1;
      for (let i = 0; i < 40; i++) {
        const y = await page.evaluate(() => window.scrollY);
        if (y === last) break;
        last = y;
        await page.waitForTimeout(120);
      }
      await settle(page);
      const clip = await page.locator(".contact-scene").boundingBox();
      if (!clip) throw new Error("no scene");
      const png = (await page.screenshot({ clip })).toString("base64");
      return { png, page, context };
    };
    const paused = await shot("no-preference");
    const still = await shot("reduce");
    // Compare decoded pixels (rendering noise of a level or two is allowed).
    const worst = await still.page.evaluate(
      async ([a, b]) => {
        const load = async (src: string) => {
          const img = new Image();
          img.src = `data:image/png;base64,${src}`;
          await img.decode();
          const c = document.createElement("canvas");
          c.width = img.width;
          c.height = img.height;
          const g = c.getContext("2d");
          if (!g) throw new Error("no canvas");
          g.drawImage(img, 0, 0);
          return g.getImageData(0, 0, img.width, img.height).data;
        };
        const [da, db] = await Promise.all([load(a), load(b)]);
        if (da.length !== db.length) return 999;
        let max = 0;
        for (let i = 0; i < da.length; i++) {
          max = Math.max(max, Math.abs((da[i] ?? 0) - (db[i] ?? 0)));
        }
        return max;
      },
      [paused.png, still.png] as const,
    );
    expect(worst).toBeLessThanOrEqual(8);
    await paused.context.close();
    await still.context.close();
  });
});

test.describe("reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("no ambient layer is shown and the artwork is untouched", async ({
    page,
  }) => {
    await page.goto("/");
    await expect(page.locator("html")).not.toHaveAttribute(
      "data-ambient",
      /.*/,
    );
    const state = await page.evaluate(() => ({
      displays: [...document.querySelectorAll(".ambient")].map(
        (el) => getComputedStyle(el).display,
      ),
      running: document
        .getAnimations()
        .filter((a) => a.effect?.getTiming().iterations === Infinity).length,
    }));
    for (const d of state.displays) expect(d).toBe("none");
    expect(state.running).toBe(0);
    // Nothing to pause, so no pause control either.
    await expect(
      page.getByRole("button", { name: /Pause motion/ }),
    ).toHaveCount(0);
  });
});
