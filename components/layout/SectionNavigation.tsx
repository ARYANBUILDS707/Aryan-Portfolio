"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * In-page section links on the continuous root page (`/#home`, `/#about`,
 * from the nav, the logo, Explore My World or anywhere else).
 *
 * Next's own same-page hash handling skips the scroll when the target is
 * already partly visible (e.g. Home peeking out under the sticky header) or
 * when the URL already has that hash, so plain clicks on such links are
 * handled here instead: the hash is pushed with the native History API (which
 * Next's router stays in sync with, and which back/forward restore), the
 * section is scrolled into view (honouring scroll-margin-top and the
 * reduced-motion `scroll-behavior`), and focus moves to the section so
 * keyboard users continue from there. A link inside the open mobile menu
 * closes the menu first. On other routes Next's normal navigation applies.
 */
export function SectionNavigation() {
  const pathname = usePathname();

  useEffect(() => {
    if (pathname !== "/") return;

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      const link = (event.target as Element | null)?.closest?.("a");
      const href = link?.getAttribute("href");
      if (!link || !href?.startsWith("/#") || link.target === "_blank") return;
      const section = document.getElementById(href.slice(2));
      if (!section) return;

      event.preventDefault();
      if (window.location.hash !== href.slice(1)) {
        window.history.pushState({ ...window.history.state }, "", href);
      }
      const menu = link.closest("dialog");
      if (menu?.open) menu.close();
      // After the menu's close handling (which refocuses its toggle).
      window.setTimeout(() => {
        section.scrollIntoView({ block: "start" });
        section.focus({ preventScroll: true });
      }, 0);
    };

    // Capture phase: runs before React's handlers, so Next's <Link> sees the
    // event as already handled and does not navigate.
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [pathname]);

  return null;
}
