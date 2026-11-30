/*
 * Ambient environment (M8.3; docs/DESIGN.md §8c, docs/ARCHITECTURE.md).
 *
 * Decorative layers (components/scene) animate with CSS keyframes only. This
 * bootstrap, inlined in <head> like the reveal bootstrap, decides whether
 * and when they run:
 * - `<html data-ambient="on">` only when the visitor has not asked for
 *   reduced motion. Without JS or with reduced motion the layers are never
 *   displayed, so the approved static artwork is exactly what is seen.
 * - `<html data-motion="paused">` when the visitor chose Pause motion
 *   (MotionToggle, remembered in localStorage): layers are removed again.
 * - Each `.ambient` layer runs only while it is near the viewport
 *   (`data-ambient-active`, one IntersectionObserver), so off-screen
 *   sections cost nothing.
 * - `<html data-tab-hidden>` freezes every layer while the tab is hidden.
 * It only touches data-* attributes React never renders.
 */
function ambientBootstrap(): void {
  const root = document.documentElement;
  try {
    if (window.localStorage.getItem("aryan-dev:motion") === "paused") {
      root.dataset.motion = "paused";
    }
  } catch {
    // Storage blocked (privacy mode): motion simply starts on.
  }
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  root.dataset.ambient = "on";

  const syncTab = (): void => {
    if (document.visibilityState === "hidden") root.dataset.tabHidden = "";
    else delete root.dataset.tabHidden;
  };
  syncTab();
  document.addEventListener("visibilitychange", syncTab);

  if (!("IntersectionObserver" in window)) {
    // No observer: let the layers run (they are few and light).
    root.dataset.ambientNoObserver = "";
    return;
  }

  function init(): void {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) el.dataset.ambientActive = "";
          else delete el.dataset.ambientActive;
        }
      },
      { rootMargin: "120px 0px" },
    );
    const observeWithin = (node: ParentNode): void => {
      if (node instanceof HTMLElement && node.matches(".ambient")) {
        io.observe(node);
      }
      node
        .querySelectorAll<HTMLElement>(".ambient")
        .forEach((el) => io.observe(el));
    };
    observeWithin(document);
    new MutationObserver((records) => {
      for (const record of records) {
        record.addedNodes.forEach((node) => {
          if (node instanceof HTMLElement) observeWithin(node);
        });
      }
    }).observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
}

/** The bootstrap as an inline script for <head> (app/layout.tsx). */
export const AMBIENT_SCRIPT = `(${ambientBootstrap.toString()})();`;

/** localStorage key for the visitor's Pause motion choice. */
export const MOTION_STORAGE_KEY = "aryan-dev:motion";
/** Window event fired whenever the choice changes. */
export const MOTION_EVENT = "aryan-dev:motionchange";

/** Whether ambient motion is currently paused by the visitor. */
export function isMotionPaused(): boolean {
  return document.documentElement.dataset.motion === "paused";
}

/** Pauses or resumes ambient motion and remembers the choice. */
export function setMotionPaused(paused: boolean): void {
  const root = document.documentElement;
  if (paused) root.dataset.motion = "paused";
  else delete root.dataset.motion;
  try {
    if (paused) window.localStorage.setItem(MOTION_STORAGE_KEY, "paused");
    else window.localStorage.removeItem(MOTION_STORAGE_KEY);
  } catch {
    // Storage blocked: the choice lasts for this page view.
  }
  window.dispatchEvent(new Event(MOTION_EVENT));
}
