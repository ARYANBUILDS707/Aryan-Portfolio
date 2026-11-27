/**
 * Visual-review screenshots from the PRODUCTION build.
 *
 *   npm run screenshots              -> docs/screenshots/latest/
 *   SHOT_LABEL=m2 npm run screenshots -> docs/screenshots/m2/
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

const VIEWPORTS = [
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
    await page.goto(`${BASE}/`);
    await page.evaluate(() => document.fonts.ready);
    // Wait for visible artwork to finish decoding (hidden layers are skipped).
    await page.waitForFunction(() =>
      Array.from(document.images).every(
        (img) =>
          img.complete && (img.offsetParent === null || img.naturalWidth > 1),
      ),
    );
    await page.evaluate(() =>
      Promise.all(
        Array.from(document.images)
          .filter((img) => img.offsetParent !== null)
          .map((img) => img.decode().catch(() => undefined)),
      ),
    );
    await page.screenshot({ path: `${OUT}/${name}-home.png` });

    const menu = page.getByRole("button", { name: "Open menu" });
    if (await menu.isVisible()) {
      await menu.click();
      await page.screenshot({ path: `${OUT}/${name}-menu.png` });
    }
    await context.close();
  }

  await browser.close();
  console.log(`Screenshots written to ${OUT}/`);
} finally {
  server.kill();
}
