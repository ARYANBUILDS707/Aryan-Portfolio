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
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Achievements", href: "/achievements" },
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
  // resumeHref: "/resume/aryan-singh-resume.pdf", // ❓ add once the PDF exists
};
