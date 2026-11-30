import type { Page } from "@playwright/test";

/**
 * Layout tests measure the approved, settled layout. Scroll reveals (M8.1)
 * only add a temporary transform and opacity, so they are switched off here:
 * every element is shown at once in its final place and Home's load sequence
 * stops. `reveal.spec.ts` checks separately that the naturally revealed state
 * is exactly this layout.
 */
export async function finalLayout(page: Page): Promise<void> {
  await page.evaluate(() => {
    delete document.documentElement.dataset.reveal;
  });
}

/**
 * Waits until no finite CSS animation or transition (reveals, hover and
 * press feedback, dialog fades) is running on the page; the endless ambient
 * loops are ignored. A few
 * frames first, so reveals the observer is about to start (its callback,
 * then one frame) are already running when the check begins.
 */
export async function settle(page: Page): Promise<void> {
  await page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        let frames = 0;
        const tick = () =>
          ++frames >= 4 ? resolve() : requestAnimationFrame(tick);
        requestAnimationFrame(tick);
      }),
  );
  await page.waitForFunction(() =>
    document
      .getAnimations()
      // Ambient loops (M8.3) never end: only finite motion has to settle.
      .filter((a) => a.effect?.getTiming().iterations !== Infinity)
      .every((a) => a.playState !== "running"),
  );
}
