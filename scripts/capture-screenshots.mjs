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
  ["desktop-1672", { viewport: { width: 1672, height: 941 } }], // reference size
  ["desktop-1440", { viewport: { width: 1440, height: 900 } }],
  ["desktop-1280", { viewport: { width: 1280, height: 800 } }],
  ["tablet-1024", { viewport: { width: 1024, height: 768 } }],
  ["mobile-390", { ...devices["iPhone 13"] }],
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
