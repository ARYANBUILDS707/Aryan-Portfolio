import type { InternalHref } from "@/content/types";

/*
 * Primary portfolio sections live on the root page and are linked as
 * `/#<id>` (docs/ARCHITECTURE.md). Sections that are not built yet keep a
 * route href (e.g. `/projects`) until they move onto the page.
 */

/** The section id a nav href points at, or null for a plain route. */
export function sectionIdOf(href: InternalHref): string | null {
  return href.startsWith("/#") ? href.slice(2) : null;
}
