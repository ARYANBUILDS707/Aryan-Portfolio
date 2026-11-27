import type { PageCopy, PageKey } from "./types";

/**
 * Titles and h1s for the routes not yet on the continuous page
 * (docs/CONTENT.md). About moved onto the root page in M3. Headings follow
 * the approved copy; each page's milestone may refine them against its
 * reference mockup once that copy is approved in CONTENT.md.
 */
export const pages: Record<PageKey, PageCopy> = {
  projects: { title: "Projects", heading: "Projects" },
  experience: { title: "Experience", heading: "Experience" },
  achievements: { title: "Achievements", heading: "Achievements" },
  contact: { title: "Contact", heading: "Let’s Build Together" },
};
