"use client";

import { usePathname } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

const ActiveSectionContext = createContext<string | null>(null);

/** The id of the portfolio section currently in view (root page only). */
export function useActiveSection(): string | null {
  return useContext(ActiveSectionContext);
}

/**
 * Tracks which `[data-section]` block of the root page is in view with one
 * IntersectionObserver whose root margin leaves a 1px line at 40% of the
 * viewport height: the section crossing that line is the active one. On
 * other routes there are no sections and nothing is observed.
 */
export function ActiveSectionProvider({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  // Remember which route the reading belongs to, so a stale section never
  // shows as active after navigating away (derived, no reset effect needed).
  const [seen, setSeen] = useState<{ path: string; id: string } | null>(null);
  const active = seen && seen.path === pathname ? seen.id : null;

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section]"),
    );
    if (sections.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = (entry.target as HTMLElement).dataset.section;
          if (entry.isIntersecting && id) setSeen({ path: pathname, id });
        }
      },
      { rootMargin: "-40% 0px -60% 0px", threshold: 0 },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <ActiveSectionContext.Provider value={active}>
      {children}
    </ActiveSectionContext.Provider>
  );
}
