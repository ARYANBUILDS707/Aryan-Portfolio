/**
 * Visual-review screenshots from the PRODUCTION build.
 *
 *   npm run screenshots              -> docs/screenshots/latest/
 *   SHOT_LABEL=m2 npm run screenshots -> docs/screenshots/m2/
 *   SHOT_SET=mobile-tablet ...           -> the phone/tablet review set
 *   SHOT_SET=pages SHOT_PATH=/about ...  -> inner-page review set for a route
 *   SHOT_SECTIONS=home,about ...         -> plus one shot per page section
 *   SHOT_TRANSITIONS=home ...            -> plus the home→next seam, mid-viewport
 *   SHOT_DIALOG="View Project: KAVACH 2.0" -> plus that dialog, opened
 *   SHOT_END=1 ...                       -> plus the end of the page (footer)
 *
 * `npm run screenshots` runs `next build` first, then this script starts
 * `next start` on a private port, captures each viewport and shuts it down.
 */
import { spawn } from "node:child_process";
import { mkdir } from "node:fs/promises";
import { chromium, devices } from "@playwright/test";

const PORT = 3300;
const BASE = `http://localhost:${PORT}`;
const OUT = `docs/screenshots/${process.env.SHOT_LABEL ?? "latest"}`;

const DESKTOP_VIEWPORTS = [
  ["desktop-2560x1440", { viewport: { width: 2560, height: 1440 } }],
  ["desktop-1920x1080", { viewport: { width: 1920, height: 1080 } }],
  ["desktop-1672x941", { viewport: { width: 1672, height: 941 } }], // reference
  ["laptop-1512x982", { viewport: { width: 1512, height: 982 } }], // MBP 14"
  ["laptop-1440x900", { viewport: { width: 1440, height: 900 } }],
  ["laptop-1366x768", { viewport: { width: 1366, height: 768 } }],
  ["laptop-1280x800", { viewport: { width: 1280, height: 800 } }],
  ["laptop-1280x720", { viewport: { width: 1280, height: 720 } }],
  ["desktop-1280x1024", { viewport: { width: 1280, height: 1024 } }], // 5:4
  ["tablet-1024x768", { viewport: { width: 1024, height: 768 } }],
  ["mobile-390x844", { ...devices["iPhone 13"] }],
];

// Phones and tablets use the touch emulation of a real device of that size.
const touch = { isMobile: true, hasTouch: true };
const MOBILE_TABLET_VIEWPORTS = [
  [
    "mobile-360x800",
    { viewport: { width: 360, height: 800 }, deviceScaleFactor: 3, ...touch },
  ],
  ["mobile-390x844", { ...devices["iPhone 13"] }],
  [
    "mobile-430x932",
    { viewport: { width: 430, height: 932 }, deviceScaleFactor: 3, ...touch },
  ],
  [
    "tablet-768x1024",
    { viewport: { width: 768, height: 1024 }, deviceScaleFactor: 2, ...touch },
  ],
  [
    "tablet-820x1180",
    { viewport: { width: 820, height: 1180 }, deviceScaleFactor: 2, ...touch },
  ],
  [
    "tablet-1024x768",
    { viewport: { width: 1024, height: 768 }, deviceScaleFactor: 2, ...touch },
  ],
  [
    "tablet-1180x820",
    { viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2, ...touch },
  ],
  ["laptop-1280x800", { viewport: { width: 1280, height: 800 } }],
  ["laptop-1512x982", { viewport: { width: 1512, height: 982 } }],
  ["desktop-1920x1080", { viewport: { width: 1920, height: 1080 } }],
];

// Inner pages (M3+): desktop, laptop, tablet and phone sizes.
const PAGE_VIEWPORTS = [
  ["desktop-1920x1080", { viewport: { width: 1920, height: 1080 } }],
  ["desktop-1672x941", { viewport: { width: 1672, height: 941 } }],
  ["laptop-1512x982", { viewport: { width: 1512, height: 982 } }],
  ["laptop-1440x900", { viewport: { width: 1440, height: 900 } }],
  ["laptop-1280x800", { viewport: { width: 1280, height: 800 } }],
  [
    "tablet-1024x768",
    {
      viewport: { width: 1024, height: 768 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
  ],
  [
    "tablet-768x1024",
    {
      viewport: { width: 768, height: 1024 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    },
  ],
  ["mobile-390x844", { ...devices["iPhone 13"] }],
  [
    "mobile-360x800",
    {
      viewport: { width: 360, height: 800 },
      deviceScaleFactor: 3,
      isMobile: true,
      hasTouch: true,
    },
  ],
];

const ROUTE = process.env.SHOT_PATH ?? "/";
// Sections of the continuous page to capture one by one, e.g. "home,about".
const SECTIONS = (process.env.SHOT_SECTIONS ?? "").split(",").filter(Boolean);
// Section seams to capture with the viewport centred between a section and
// the next one, e.g. "home" → <name>-transition-home-about.png.
const TRANSITIONS = (process.env.SHOT_TRANSITIONS ?? "")
  .split(",")
  .filter(Boolean);
// Accessible name of a button that opens a dialog to capture, e.g.
// "View Project: KAVACH 2.0" → <name>-dialog.png (+ -dialog-end.png).
const DIALOG = process.env.SHOT_DIALOG ?? "";

/** Waits until every image currently in the viewport is loaded and decoded. */
async function waitForVisibleImages(page) {
  const inView = () =>
    Array.from(document.images).filter((img) => {
      const r = img.getBoundingClientRect();
      return (
        img.offsetParent !== null && r.bottom > 0 && r.top < window.innerHeight
      );
    });
  await page.waitForFunction(
    (src) =>
      new Function(`return (${src})()`)().every(
        (img) => img.complete && img.naturalWidth > 1,
      ),
    inView.toString(),
  );
  await page.evaluate(
    (src) =>
      Promise.all(
        new Function(`return (${src})()`)().map((img) =>
          img.decode().catch(() => undefined),
        ),
      ),
    inView.toString(),
  );
}
// File suffix: "home" for /, otherwise the route slug (e.g. "about").
const SLUG =
  ROUTE === "/" ? "home" : ROUTE.replace(/^\/+|\/+$/g, "").replace(/\//g, "-");

const VIEWPORTS =
  process.env.SHOT_SET === "mobile-tablet"
    ? MOBILE_TABLET_VIEWPORTS
    : process.env.SHOT_SET === "pages"
      ? PAGE_VIEWPORTS
      : DESKTOP_VIEWPORTS;

async function waitForServer(url, timeoutMs = 60_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // not up yet
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error(`Server did not start at ${url}`);
}

const server = spawn("node_modules/.bin/next", ["start", "-p", String(PORT)], {
  stdio: "ignore",
  env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
});

try {
  await waitForServer(BASE);
  await mkdir(OUT, { recursive: true });
  const browser = await chromium.launch();

  for (const [name, options] of VIEWPORTS) {
    const context = await browser.newContext({
      ...options,
      reducedMotion: "reduce",
    });
    const page = await context.newPage();
    await page.goto(`${BASE}${ROUTE}`);
    await page.evaluate(() => document.fonts.ready);
    await waitForVisibleImages(page);
    await page.screenshot({ path: `${OUT}/${name}-${SLUG}.png` });

    // Continuous page: one view per section, scrolled to its anchor offset.
    for (const id of SECTIONS) {
      await page.evaluate((target) => {
        document.getElementById(target)?.scrollIntoView();
      }, id);
      await page.waitForTimeout(150);
      await waitForVisibleImages(page);
      await page.screenshot({ path: `${OUT}/${name}-section-${id}.png` });
    }

    // Seams: both sections visible at once, the boundary mid-viewport.
    for (const id of TRANSITIONS) {
      await page.evaluate(() => {
        for (const img of document.querySelectorAll("img[loading=lazy]")) {
          img.loading = "eager";
        }
      });
      const next = await page.evaluate((target) => {
        const sections = [...document.querySelectorAll("[data-section]")];
        const i = sections.findIndex((el) => el.id === target);
        const a = sections[i];
        const b = sections[i + 1];
        if (!a || !b) return null;
        const mid =
          (a.getBoundingClientRect().bottom + b.getBoundingClientRect().top) /
            2 +
          window.scrollY;
        window.scrollTo({
          top: mid - window.innerHeight / 2,
          behavior: "instant",
        });
        return b.id;
      }, id);
      if (!next) continue;
      await page.waitForTimeout(150);
      await waitForVisibleImages(page);
      await page.screenshot({
        path: `${OUT}/${name}-transition-${id}-${next}.png`,
      });
    }

    // The end of the page (last section, footer, the frame's rounded bottom).
    if (process.env.SHOT_END) {
      await page.evaluate(() => {
        for (const img of document.querySelectorAll("img[loading=lazy]")) {
          img.loading = "eager";
        }
        window.scrollTo({
          top: document.documentElement.scrollHeight,
          behavior: "instant",
        });
      });
      await page.waitForTimeout(150);
      await waitForVisibleImages(page);
      await page.screenshot({ path: `${OUT}/${name}-${SLUG}-end.png` });
    }

    if (DIALOG) {
      const trigger = page.getByRole("button", { name: DIALOG });
      await trigger.scrollIntoViewIfNeeded();
      await trigger.click();
      const dialog = page.getByRole("dialog");
      await dialog.waitFor();
      await page.waitForTimeout(200);
      await waitForVisibleImages(page);
      await page.screenshot({ path: `${OUT}/${name}-dialog.png` });
      // Short screens: also the end of the dialog (its panel scrolls).
      const scrolled = await page.evaluate(() => {
        const panel = document.querySelector("dialog[open] > div");
        if (!panel || panel.scrollHeight <= panel.clientHeight) return false;
        panel.scrollTop = panel.scrollHeight;
        return true;
      });
      if (scrolled) {
        await page.waitForTimeout(150);
        await page.screenshot({ path: `${OUT}/${name}-dialog-end.png` });
      }
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
    }

    // Pages that scroll also get a full-page shot (lazy images forced in).
    const scrolls = await page.evaluate(
      () => document.documentElement.scrollHeight > window.innerHeight,
    );
    if (scrolls) {
      await page.evaluate(() => {
        for (const img of document.querySelectorAll("img[loading=lazy]")) {
          img.loading = "eager";
        }
        window.scrollTo(0, 0);
      });
      await page.waitForFunction(() =>
        Array.from(document.images).every(
          (img) =>
            img.offsetParent === null || (img.complete && img.naturalWidth > 1),
        ),
      );
      await page.waitForTimeout(150);
      await page.screenshot({
        path: `${OUT}/${name}-${SLUG}-full.png`,
        fullPage: true,
      });
      await page.evaluate(() => window.scrollTo(0, 0));
    }

    const menu = page.getByRole("button", { name: "Open menu" });
    if (await menu.isVisible()) {
      await menu.click();
      await page.screenshot({ path: `${OUT}/${name}-${SLUG}-menu.png` });
    }
    await context.close();
  }

  await browser.close();
  console.log(`Screenshots written to ${OUT}/`);
} finally {
  server.kill();
}
