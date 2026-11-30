/*
 * Scroll-reveal system (M8.1, docs/DESIGN.md §8 and docs/ARCHITECTURE.md).
 *
 * Markup (server components, no client JS of their own):
 *   data-reveal="up" | "up-sm" | "left" | "right" | "fade" | "scale"
 *       revealed once, when it enters the viewport
 *   data-reveal-group="<name>"   on an ancestor: elements of one group that
 *       enter together are staggered in document order (CSS sets the group's
 *       stagger and base delay); an element entering on its own has no delay
 *   data-intro="0".."9"          Home's load sequence (pure CSS animation)
 *
 * The motion itself is CSS (app/globals.css, "Reveal"; timings in
 * styles/tokens.css). This bootstrap only switches it on and marks elements:
 * it runs inline in <head> before first paint, so nothing flashes and nothing
 * waits for React to hydrate. Progressive enhancement throughout:
 * - It turns reveals on (`<html data-reveal="on">`) only when
 *   IntersectionObserver exists and the visitor has not asked for reduced
 *   motion; otherwise every element is simply visible.
 * - If the observer were never set up, a 3s safety timer turns reveals off.
 * - Elements already above the viewport (e.g. after a direct /#contact load)
 *   are shown instantly, without animation.
 * - Focus inside a not-yet-revealed element reveals it (and its revealing
 *   ancestors) instantly, so keyboard focus never lands on invisible content.
 * - Printing reveals everything.
 * - Elements added later (a client navigation back to "/") are observed too.
 * It only touches data-* attributes React does not render, so hydration is
 * unaffected.
 */
function revealBootstrap(): void {
  const root = document.documentElement;
  if (
    !("IntersectionObserver" in window) ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }
  root.dataset.reveal = "on";
  let ready = false;
  window.setTimeout(() => {
    if (!ready) delete root.dataset.reveal;
  }, 3000);

  // `:not(html)`: <html data-reveal="on"> is the switch, never a target.
  const PENDING = "[data-reveal]:not(html):not([data-revealed])";
  const MAX_STEP = 9;

  function init(): void {
    ready = true;
    const show = (el: HTMLElement, instant: boolean): void => {
      if (el.dataset.revealed !== undefined) return;
      el.dataset.revealed = instant ? "instant" : "";
      if (!instant) {
        // Once the transition has run, drop its styles (the element's own
        // transitions, e.g. hover, apply again).
        const ms =
          parseFloat(getComputedStyle(el).transitionDelay) * 1000 +
          parseFloat(getComputedStyle(el).transitionDuration) * 1000;
        window.setTimeout(() => {
          el.dataset.revealed = "done";
        }, ms + 80);
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        const entering: HTMLElement[] = [];
        for (const entry of entries) {
          const el = entry.target as HTMLElement;
          if (entry.isIntersecting) {
            entering.push(el);
            io.unobserve(el);
          } else if (entry.boundingClientRect.bottom <= 0) {
            // Already scrolled past (direct anchor load): no animation.
            show(el, true);
            io.unobserve(el);
          }
        }
        entering.sort((a, b) =>
          a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING
            ? -1
            : 1,
        );
        const steps = new Map<Element, number>();
        for (const el of entering) {
          // The nearest group around the element (not the element itself, which
          // may be a group for its own children).
          const group = el.parentElement?.closest("[data-reveal-group]") ?? el;
          const step = steps.get(group) ?? 0;
          steps.set(group, step + 1);
          el.dataset.revealStep = String(Math.min(step, MAX_STEP));
        }
        // Commit the hidden state with its step first, then reveal on the
        // next frame, so the delay and transition always apply.
        window.requestAnimationFrame(() => {
          for (const el of entering) show(el, false);
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0 },
    );

    const observeWithin = (node: ParentNode): void => {
      if (node instanceof HTMLElement && node.matches(PENDING))
        io.observe(node);
      node
        .querySelectorAll<HTMLElement>(PENDING)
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

    document.addEventListener(
      "focusin",
      (event) => {
        let el =
          event.target instanceof Element
            ? event.target.closest<HTMLElement>(PENDING)
            : null;
        while (el) {
          show(el, true);
          io.unobserve(el);
          el = el.parentElement?.closest<HTMLElement>(PENDING) ?? null;
        }
      },
      true,
    );

    window.addEventListener("beforeprint", () => {
      document
        .querySelectorAll<HTMLElement>(PENDING)
        .forEach((el) => show(el, true));
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
}

/** The bootstrap as an inline script for <head> (app/layout.tsx). */
export const REVEAL_SCRIPT = `(${revealBootstrap.toString()})();`;

/** Entrance variants (the `data-reveal` values styled in globals.css). */
export type RevealKind = "up" | "up-sm" | "left" | "right" | "fade" | "scale";

/** Optional reveal props for shared components. */
export interface RevealProps {
  /** Scroll-triggered entrance. */
  reveal?: RevealKind;
  /** Step in Home's load sequence (0–6). */
  intro?: number;
}

/** The data attributes for RevealProps (undefined values render nothing). */
export function revealAttrs({ reveal, intro }: RevealProps): {
  "data-reveal"?: RevealKind;
  "data-intro"?: number;
} {
  return { "data-reveal": reveal, "data-intro": intro };
}
