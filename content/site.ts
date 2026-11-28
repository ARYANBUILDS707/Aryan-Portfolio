import type { SiteContent } from "./types";

/** Mirrors docs/CONTENT.md (Identity, Navigation, Home). */
export const site: SiteContent = {
  brand: "ARYAN.DEV",
  name: "Aryan Singh",
  role: "Full-Stack Developer",
  tagline: "Turning ideas into things that actually work.",
  description:
    "Aryan Singh is a full-stack developer turning ideas into things that actually work.",
  nav: [
    // Sections on the continuous root page (docs/ARCHITECTURE.md); the rest
    // keep their routes until each section is built onto the page.
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Achievements", href: "/#achievements" },
    { label: "Contact", href: "/contact" },
  ],
  cta: { label: "Let’s Build", href: "/contact" },
  social: [
    {
      kind: "github",
      label: "GitHub",
      href: "https://github.com/ARYANBUILDS707",
    },
    {
      kind: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/aryan-singh-77as/",
    },
    {
      kind: "email",
      label: "Email",
      href: "mailto:aryansingh345as@gmail.com",
    },
  ],
  // Publication approved by Aryan on 27 Nov 2026 (docs/CONTENT.md).
  resumeHref: "/resume/aryan-singh-resume.pdf",
};
