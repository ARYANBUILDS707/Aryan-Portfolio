import { about } from "./about";
import type { SiteContent } from "./types";

/** Mirrors docs/CONTENT.md (Identity, Navigation, Home, Footer). */
export const site: SiteContent = {
  brand: "ARYAN.DEV",
  name: "Aryan Singh",
  role: "Full-Stack Developer",
  tagline: "Turning ideas into things that actually work.",
  description:
    "Aryan Singh is a full-stack developer turning ideas into things that actually work.",
  // Sections of the continuous root page (docs/ARCHITECTURE.md). Contact is
  // deliberately not listed: the "Let's Build" CTA is its only header link
  // (Aryan's M7 decision, 28 Nov 2026).
  nav: [
    { label: "Home", href: "/#home" },
    { label: "About", href: "/#about" },
    { label: "Projects", href: "/#projects" },
    { label: "Experience", href: "/#experience" },
    { label: "Achievements", href: "/#achievements" },
  ],
  cta: { label: "Let’s Build", href: "/#contact" },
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
  footer: {
    credit: "Designed & Built by Aryan Singh",
    // The same approved motto as About's signature line.
    motto: about.signature,
  },
};
