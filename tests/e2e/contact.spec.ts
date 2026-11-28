import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { contactSection } from "../../content/contact";
import { site } from "../../content/site";
import { finalLayout, settle } from "./helpers";

/**
 * M7 Contact (the Contact mockup, public/images/contact/contact-portal.png):
 * the last block of the continuous page, the site footer, and the header
 * change that came with it (no Contact nav link; Let's Build is Contact's
 * only header link and carries its active state).
 */

const EMAIL = "aryansingh345as@gmail.com";
const GITHUB = "https://github.com/ARYANBUILDS707";
const LINKEDIN = "https://www.linkedin.com/in/aryan-singh-77as/";
const SECTION_LINKS = [
  "Home",
  "About",
  "Projects",
  "Experience",
  "Achievements",
];

const section = (page: Page) =>
  page.locator('section[aria-labelledby="contact-heading"]');
const cards = (page: Page) => section(page).locator(".contact-card");
const cta = (page: Page) =>
  page.getByRole("banner").getByRole("link", { name: "Let’s Build" });

const scrollToY = (page: Page, y: number) =>
  page.evaluate((top) => window.scrollTo({ top, behavior: "instant" }), y);

/** Contact's top sits exactly under the sticky header. */
const contactSettled = (page: Page) =>
  page.evaluate(() => {
    const c = document.getElementById("contact")?.getBoundingClientRect();
    const h = document.querySelector("header")?.getBoundingClientRect();
    return c && h ? Math.abs(c.top - h.height) <= 1 : false;
  });

const noHorizontalOverflow = async (page: Page) =>
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    ),
  ).toBeLessThanOrEqual(0);

test.describe("content", () => {
  test("heading group shows the approved copy", async ({ page }) => {
    await page.goto("/#contact");
    await expect(
      page.getByRole("heading", { level: 2, name: contactSection.heading }),
    ).toBeVisible();
    expect(contactSection.heading).toBe("Let’s Build Together");
    await expect(
      section(page).getByText(contactSection.eyebrow, { exact: true }),
    ).toBeVisible();
    await expect(
      section(page).getByText(
        "Have an idea, a role or a problem worth solving? Let’s talk.",
        { exact: true },
      ),
    ).toBeVisible();
    // Still exactly one h1 on the page (the Home name).
    await expect(page.locator("h1")).toHaveCount(1);
  });

  test("three contact cards with the verified addresses", async ({ page }) => {
    await page.goto("/#contact");
    await expect(cards(page)).toHaveCount(3);

    const email = cards(page).nth(0);
    await expect(email).toHaveAttribute("href", `mailto:${EMAIL}`);
    await expect(email).not.toHaveAttribute("target", /.+/);
    await expect(email).toContainText("Get in touch");
    await expect(email).toContainText(EMAIL);
    await expect(email).toHaveAccessibleName(`Get in touch ${EMAIL} (email)`);

    const github = cards(page).nth(1);
    await expect(github).toHaveAttribute("href", GITHUB);
    await expect(github).toContainText("Explore my code");
    await expect(github).toContainText("ARYANBUILDS707");
    await expect(github).toHaveAccessibleName(
      "Explore my code ARYANBUILDS707 (GitHub profile, opens in a new tab)",
    );

    const linkedin = cards(page).nth(2);
    await expect(linkedin).toHaveAttribute("href", LINKEDIN);
    await expect(linkedin).toContainText("Let’s connect");
    await expect(linkedin).toContainText("Aryan Singh");
    await expect(linkedin).toHaveAccessibleName(
      "Let’s connect Aryan Singh (LinkedIn profile, opens in a new tab)",
    );

    for (const external of [github, linkedin]) {
      await expect(external).toHaveAttribute("target", "_blank");
      await expect(external).toHaveAttribute("rel", "noopener noreferrer");
    }
    // Each card has one recognisable, decorative icon.
    for (let i = 0; i < 3; i++) {
      await expect(
        cards(page)
          .nth(i)
          .locator('.contact-card__icon[aria-hidden="true"] svg'),
      ).toHaveCount(1);
    }
    // The addresses are the ones in the one shared list (content/site.ts).
    expect(site.social.map((s) => s.href).sort()).toEqual(
      [`mailto:${EMAIL}`, GITHUB, LINKEDIN].sort(),
    );
  });

  test("no phone number, form or unapproved accounts", async ({ page }) => {
    await page.goto("/#contact");
    await expect(section(page).locator("form, input, textarea")).toHaveCount(0);
    await expect(section(page).locator('a[href^="tel:"]')).toHaveCount(0);
    const hrefs = await section(page)
      .locator("a")
      .evaluateAll((as) => as.map((a) => a.getAttribute("href")));
    for (const href of hrefs) {
      expect([`mailto:${EMAIL}`, GITHUB, LINKEDIN, "/#home"]).toContain(href);
    }
  });

  test("Send Me an Email opens the mail app; Back to Top targets Home", async ({
    page,
  }) => {
    await page.goto("/#contact");
    const send = section(page).getByRole("link", { name: /^Send Me an Email/ });
    await expect(send).toHaveAttribute("href", `mailto:${EMAIL}`);
    await expect(send).toHaveAccessibleName(`Send Me an Email at ${EMAIL}`);
    await expect(send.locator(".pixel-box--primary")).toHaveCount(1);
    const back = section(page).getByRole("link", { name: "Back to Top" });
    await expect(back).toHaveAttribute("href", "/#home");
    await expect(back.locator(".pixel-box--secondary")).toHaveCount(1);
    // Touch targets of at least 44px, cards included.
    for (const target of [send, back, ...(await cards(page).all())]) {
      const box = await target.boundingBox();
      expect(box?.height ?? 0).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe("navigation", () => {
  test("the header has exactly five section links and no Contact link", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) {
      await page.getByRole("button", { name: "Open menu" }).click();
    }
    const nav = isMobile
      ? page.getByRole("dialog", { name: "Site menu" }).getByRole("navigation")
      : page.getByRole("navigation", { name: "Primary" });
    await expect(nav.getByRole("link")).toHaveText(SECTION_LINKS);
    await expect(
      page
        .getByRole("banner")
        .getByRole("link", { name: "Contact", exact: true }),
    ).toHaveCount(0);
    // Let's Build is the one way to Contact from the header (or menu).
    const lets = page
      .getByRole("banner")
      .getByRole("link", { name: "Let’s Build" });
    await expect(lets).toHaveCount(1);
    await expect(lets).toBeVisible();
    await expect(lets).toHaveAttribute("href", "/#contact");
  });

  test("Let's Build scrolls to Contact and shows Contact's active state", async ({
    page,
    isMobile,
  }) => {
    await page.goto("/");
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await cta(page).click();
    await expect(page).toHaveURL("/#contact");
    await expect.poll(() => contactSettled(page)).toBe(true);
    await expect(page.locator("#contact-heading")).toBeInViewport();
    // Focus moved to the section, for keyboard users.
    await expect(page.locator("#contact")).toBeFocused();

    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await expect(cta(page)).toHaveAttribute("aria-current", "page");
    // Exactly one location indicator: no section link is current.
    await expect(
      page.getByRole("banner").locator('nav [aria-current="page"]'),
    ).toHaveCount(0);
    // Not colour alone: the button is drawn pressed in and underlined.
    const look = await cta(page).evaluate((el) => {
      const label = el.querySelector(".pixel-button__label");
      const box = el.querySelector(".pixel-box");
      return {
        underline: label ? getComputedStyle(label).textDecorationLine : "",
        transform: box ? getComputedStyle(box).transform : "",
      };
    });
    expect(look.underline).toBe("underline");
    expect(look.transform).not.toBe("none");
  });

  test("the active state follows scrolling in and out of Contact", async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "the header CTA is inside the menu on phones");
    await page.goto("/");
    await expect(cta(page)).not.toHaveAttribute("aria-current", /.+/);
    const top = await page
      .locator("#contact")
      .evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await scrollToY(page, top);
    await expect(cta(page)).toHaveAttribute("aria-current", "page");
    const achievements = await page
      .locator("#achievements")
      .evaluate((el) => el.getBoundingClientRect().top + window.scrollY);
    await scrollToY(page, achievements);
    await expect(cta(page)).not.toHaveAttribute("aria-current", /.+/);
    await expect(
      page
        .getByRole("navigation", { name: "Primary" })
        .getByRole("link", { name: "Achievements" }),
    ).toHaveAttribute("aria-current", "page");
  });

  test("Let's Build works from another route", async ({ page, isMobile }) => {
    await page.goto("/this-route-does-not-exist");
    if (isMobile) await page.getByRole("button", { name: "Open menu" }).click();
    await cta(page).click();
    await expect(page).toHaveURL("/#contact");
    await expect(page.locator("#contact-heading")).toBeInViewport();
  });

  test("a direct /#contact URL opens at the section", async ({ page }) => {
    await page.goto("/#contact");
    await expect.poll(() => contactSettled(page)).toBe(true);
  });

  test("/contact redirects permanently to the Contact section", async ({
    page,
  }) => {
    const response = await page.request.get("/contact", { maxRedirects: 0 });
    expect(response.status()).toBe(308);
    expect(response.headers()["location"]).toBe("/#contact");
    await page.goto("/contact");
    await expect(page).toHaveURL("/#contact");
    await expect(page.locator("#contact-heading")).toBeInViewport();
  });

  test("scrolling down from Achievements reaches Contact naturally", async ({
    page,
  }) => {
    await page.goto("/#achievements");
    const heading = page.locator("#contact-heading");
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
    await expect(page.locator("header")).toHaveCount(1);
    await expect(page.locator(".site-frame")).toHaveCount(1);
    expect(
      await page.evaluate(
        () => getComputedStyle(document.documentElement).scrollSnapType,
      ),
    ).toBe("none");
    // Contact is the last section, directly after Achievements.
    const order = await page.evaluate(() =>
      [...document.querySelectorAll("[data-section]")].map((el) => el.id),
    );
    expect(order).toEqual([
      "home",
      "about",
      "projects",
      "experience",
      "achievements",
      "contact",
    ]);
  });

  test("Back to Top returns to Home and moves focus there", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await finalLayout(page);
    await expect.poll(() => contactSettled(page)).toBe(true);
    await section(page).getByRole("link", { name: "Back to Top" }).click();
    await expect(page).toHaveURL("/#home");
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator("#home")).toBeFocused();
  });

  test("Back to Top is instant with reduced motion", async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: "reduce" });
    const page = await context.newPage();
    await page.goto("/#contact");
    await expect.poll(() => contactSettled(page)).toBe(true);
    await section(page).getByRole("link", { name: "Back to Top" }).click();
    // No glide: already at the top on the next frames.
    await page.waitForTimeout(80);
    expect(await page.evaluate(() => window.scrollY)).toBe(0);
    await context.close();
  });
});

test.describe("keyboard", () => {
  test.skip(({ isMobile }) => isMobile, "keyboard walkthrough on desktop");

  test("cards and actions are reached in order with a visible focus ring", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await expect.poll(() => contactSettled(page)).toBe(true);
    // Focus is on the section; Tab continues inside it.
    await page.locator("#contact").focus();
    const expected = [
      `Get in touch ${EMAIL} (email)`,
      "Explore my code ARYANBUILDS707 (GitHub profile, opens in a new tab)",
      "Let’s connect Aryan Singh (LinkedIn profile, opens in a new tab)",
      `Send Me an Email at ${EMAIL}`,
      "Back to Top",
    ];
    for (const name of expected) {
      await page.keyboard.press("Tab");
      const focused = page.locator(":focus");
      await expect(focused).toHaveAccessibleName(name);
      const outline = await focused.evaluate((el) => {
        const cs = getComputedStyle(el);
        return { style: cs.outlineStyle, width: parseFloat(cs.outlineWidth) };
      });
      expect(outline.style).toBe("solid");
      expect(outline.width).toBeGreaterThanOrEqual(2);
    }
  });
});

test.describe("artwork", () => {
  test("the portal is the derived scene, decorative, never the mockup", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await page.waitForLoadState("networkidle");
    const scene = page.locator(".contact-scene");
    await expect(scene).toHaveAttribute("aria-hidden", "true");
    const img = scene.locator("img");
    await expect(img).toHaveAttribute("alt", "");
    await expect(img).toHaveAttribute("src", /contact-portal-scene/);
    // Optimised by next/image, and fully loaded.
    await expect(img).toHaveAttribute("src", /\/_next\/image/);
    expect(
      await img.evaluate(
        (el) =>
          (el as HTMLImageElement).complete &&
          (el as HTMLImageElement).naturalWidth > 0,
      ),
    ).toBe(true);
    // The full UI mockup is never shown or used as a background.
    await expect(page.locator('img[src*="contact-portal.png"]')).toHaveCount(0);
    const backgrounds = await page.evaluate(() =>
      [...document.querySelectorAll("*")]
        .map((el) => getComputedStyle(el).backgroundImage)
        .filter((bg) => bg.includes("contact-portal")),
    );
    expect(backgrounds).toEqual([]);
    // Every heading, card and button is real text, not part of an image.
    await expect(section(page).getByRole("heading", { level: 2 })).toHaveText(
      contactSection.heading,
    );
  });

  test("the scene has no rectangular edge (its crop edges dissolve)", async ({
    page,
  }) => {
    await page.goto("/#contact");
    const mask = await page
      .locator(".contact-scene__img")
      .evaluate((el) => getComputedStyle(el).maskImage);
    // Vertical (canopy top, cliff bottom) and horizontal (cliff end) fades.
    expect(mask.match(/linear-gradient/g)?.length).toBe(2);
    // Fades reach full transparency (serialised as rgba(0, 0, 0, 0)).
    expect(mask).toContain("rgba(0, 0, 0, 0)");
  });
});

test.describe("footer", () => {
  test("the footer closes the page inside the frame, in the landscape", async ({
    page,
  }) => {
    await page.goto("/");
    await finalLayout(page);
    const footer = page.getByRole("contentinfo");
    await expect(footer).toHaveCount(1);
    await expect(footer).toContainText(site.footer.credit);
    await expect(footer).toContainText("Build. Break. Debug. Ship. Repeat.");
    expect(site.footer.credit).toBe("Designed & Built by Aryan Singh");
    // No redundant links in the footer.
    await expect(footer.getByRole("link")).toHaveCount(0);

    await scrollToY(page, 1e6);
    await expect(footer).toBeInViewport();
    const geo = await page.evaluate(() => {
      const r = (sel: string) =>
        document.querySelector(sel)?.getBoundingClientRect();
      const f = r("footer");
      const frame = r(".site-frame");
      const land = r("#contact .landscape-footer");
      const contact = r("#contact");
      if (!f || !frame || !land || !contact) throw new Error("missing");
      return {
        footerTop: f.top,
        footerBottom: f.bottom,
        frameBottom: frame.bottom,
        landBottom: land.bottom,
        contactBottom: contact.bottom,
      };
    });
    // Directly after Contact, ending at the frame's (inner) bottom.
    expect(Math.abs(geo.footerTop - geo.contactBottom)).toBeLessThanOrEqual(1);
    expect(Math.abs(geo.frameBottom - geo.footerBottom)).toBeLessThanOrEqual(3);
    // Contact's landscape reaches down under the footer to the frame bottom.
    expect(Math.abs(geo.landBottom - geo.footerBottom)).toBeLessThanOrEqual(1);
  });

  test("footer text keeps AA contrast over the landscape", async ({ page }) => {
    // Measured with the footer text hidden, so only the real background
    // (landscape + shade pool) behind each line is sampled.
    await page.goto("/");
    await finalLayout(page);
    await page.evaluate(() => {
      for (const img of document.querySelectorAll("img[loading=lazy]")) {
        (img as HTMLImageElement).loading = "eager";
      }
    });
    await page.waitForLoadState("networkidle");
    await scrollToY(page, 1e6);
    await page.waitForTimeout(200);
    const boxes = await page.evaluate(() =>
      [
        ...document.querySelectorAll(
          ".site-footer p > span, .site-footer__motto",
        ),
      ].map((el) => {
        const r = el.getBoundingClientRect();
        return { x: r.x, y: r.y, width: r.width, height: r.height };
      }),
    );
    expect(boxes).toHaveLength(2);
    await page.addStyleTag({
      content:
        ".site-footer p{color:transparent!important;text-shadow:none!important}",
    });
    for (const clip of boxes) {
      const shot = await page.screenshot({ clip, scale: "css" });
      const worst = await page.evaluate(async (b64) => {
        const img = new Image();
        img.src = `data:image/png;base64,${b64}`;
        await img.decode();
        const c = document.createElement("canvas");
        c.width = img.width;
        c.height = img.height;
        const g = c.getContext("2d");
        if (!g) throw new Error("no canvas");
        g.drawImage(img, 0, 0);
        const d = g.getImageData(0, 0, img.width, img.height).data;
        const lin = (v: number) => {
          const s = v / 255;
          return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
        };
        const lum = (r: number, gr: number, b: number) =>
          0.2126 * lin(r) + 0.7152 * lin(gr) + 0.0722 * lin(b);
        const lums: number[] = [];
        for (let i = 0; i < d.length; i += 4) {
          lums.push(lum(d[i] ?? 0, d[i + 1] ?? 0, d[i + 2] ?? 0));
        }
        lums.sort((a, b) => a - b);
        // 99th percentile: ignores single anti-aliased pixels only.
        return lums[Math.floor(lums.length * 0.99)] ?? 1;
      }, shot.toString("base64"));
      const cream =
        0.2126 * 1 +
        0.7152 * ((245 / 255 + 0.055) / 1.055) ** 2.4 +
        0.0722 * ((206 / 255 + 0.055) / 1.055) ** 2.4;
      const ratio = (cream + 0.05) / (worst + 0.05);
      expect(
        ratio,
        "cream footer text vs its brightest background",
      ).toBeGreaterThanOrEqual(4.5);
    }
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
    test(`${width}×${height}: portal left, cards right, footer in view`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height });
      await page.goto("/#contact");
      await finalLayout(page);
      await expect.poll(() => contactSettled(page)).toBe(true);
      await page.waitForLoadState("networkidle");
      const m = await page.evaluate(() => {
        const r = (sel: string) => {
          const el = document.querySelector(sel);
          if (!el) throw new Error(`missing ${sel}`);
          return el.getBoundingClientRect();
        };
        const scene = r(".contact-scene");
        return {
          scene: { left: scene.left, right: scene.right, width: scene.width },
          // The portal itself ends at ~78% of the scene's width (its cliff
          // continues, dissolving, under the cards' lower edge).
          portalRight: scene.left + scene.width * 0.78,
          body: r(".contact-body"),
          cards: r(".contact-cards"),
          actions: r(".contact-actions"),
          footer: r("footer"),
          frame: r(".site-frame"),
          heading: r("#contact-heading"),
          vh: window.innerHeight,
        };
      });
      // Portal on the left, starting at the frame edge.
      expect(m.scene.left).toBeLessThanOrEqual(m.frame.left + 3);
      // Cards on the right half, clear of the portal.
      expect(m.cards.left).toBeGreaterThan(
        m.frame.left + m.frame.width / 2 - 60,
      );
      expect(m.cards.left).toBeGreaterThanOrEqual(m.portalRight);
      expect(m.cards.right).toBeLessThanOrEqual(m.frame.right);
      // Both actions on one row, under the cards.
      expect(m.actions.top).toBeGreaterThan(m.cards.bottom);
      expect(m.actions.height).toBeLessThan(90);
      // Heading above the cards; footer below; all in one viewport.
      expect(m.heading.bottom).toBeLessThan(m.cards.top);
      expect(m.actions.bottom).toBeLessThanOrEqual(m.footer.top);
      expect(m.footer.bottom).toBeLessThanOrEqual(m.vh + 1);
      await noHorizontalOverflow(page);
    });
  }

  test("768×1024: cards, then actions, then the portal, stacked", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto("/#contact");
    await finalLayout(page);
    const m = await page.evaluate(() => {
      const r = (sel: string) => {
        const el = document.querySelector(sel);
        if (!el) throw new Error(`missing ${sel}`);
        return el.getBoundingClientRect();
      };
      return {
        cards: r(".contact-cards"),
        actions: r(".contact-actions"),
        scene: r(".contact-scene"),
      };
    });
    expect(m.actions.top).toBeGreaterThan(m.cards.bottom);
    expect(m.scene.top).toBeGreaterThan(m.cards.bottom);
    await noHorizontalOverflow(page);
  });
});

test.describe("phones", () => {
  test.skip(({ isMobile }) => !isMobile, "mobile only");

  test("everything stacks; actions full width; the email never overflows", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await finalLayout(page);
    const m = await page.evaluate(() => {
      const r = (el: Element | null) => {
        if (!el) throw new Error("missing");
        return el.getBoundingClientRect();
      };
      const actions = [
        ...document.querySelectorAll(".contact-actions > a"),
      ].map((a) => r(a));
      const card = r(document.querySelector(".contact-card"));
      const detail = r(document.querySelector(".contact-card__detail"));
      return {
        actions,
        cards: r(document.querySelector(".contact-cards")),
        scene: r(document.querySelector(".contact-scene")),
        card,
        detail,
      };
    });
    // The two actions stack, each the width of the cards.
    expect(m.actions).toHaveLength(2);
    const [send, back] = m.actions;
    expect(back!.top).toBeGreaterThan(send!.bottom);
    expect(Math.abs(send!.width - m.cards.width)).toBeLessThanOrEqual(1);
    // The portal follows the content.
    expect(m.scene.top).toBeGreaterThan(m.cards.bottom);
    // The email address stays inside its card.
    expect(m.detail.right).toBeLessThanOrEqual(m.card.right);
    await noHorizontalOverflow(page);
  });

  test("the email address wraps safely at 320px", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 640 });
    await page.goto("/#contact");
    await finalLayout(page);
    const fits = await page.evaluate(() => {
      const card = document
        .querySelector(".contact-card")
        ?.getBoundingClientRect();
      const detail = document
        .querySelector(".contact-card__detail")
        ?.getBoundingClientRect();
      return card && detail ? detail.right <= card.right : false;
    });
    expect(fits).toBe(true);
    await noHorizontalOverflow(page);
  });
});

test.describe("accessibility", () => {
  test("Contact and the footer have no WCAG A/AA axe violations", async ({
    page,
  }) => {
    await page.goto("/#contact");
    await settle(page);
    const results = await new AxeBuilder({ page })
      .include("#contact")
      .include("footer")
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });

  test("the 404 page (header and footer) has no axe violations", async ({
    page,
  }) => {
    const response = await page.goto("/this-route-does-not-exist");
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("contentinfo")).toBeVisible();
    await settle(page);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    expect(results.violations).toEqual([]);
  });
});
