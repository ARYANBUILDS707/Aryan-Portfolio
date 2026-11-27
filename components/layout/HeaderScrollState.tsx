"use client";

import { useEffect } from "react";

/**
 * Sets `data-scrolled` on <html> once the page has scrolled, so the sticky
 * header can show its solid panel (styles in globals.css). Passive listener,
 * one attribute write per change; renders nothing.
 */
export function HeaderScrollState() {
  useEffect(() => {
    const root = document.documentElement;
    let scrolled: boolean | null = null;
    const update = () => {
      const next = window.scrollY > 4;
      if (next === scrolled) return;
      scrolled = next;
      if (next) root.dataset.scrolled = "";
      else delete root.dataset.scrolled;
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("scroll", update);
      delete root.dataset.scrolled;
    };
  }, []);
  return null;
}
