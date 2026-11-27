import type { ExperienceSectionContent } from "./types";

/*
 * Mirrors docs/CONTENT.md (Experience), approved by Aryan for M5
 * (27 Nov 2026). Experience shows only the Dhyana internship; the
 * leadership role is intentionally not shown on the site. The certificate
 * PDF's public distribution, including the company representative's
 * contact details it contains, was approved by Aryan on 28 Nov 2026.
 */
export const experienceSection: ExperienceSectionContent = {
  eyebrow: "Experience",
  heading: "My Journey So Far",
  subtitle: "Building real products, learning through experience.",
  internship: {
    role: "Full-Stack Developer Intern",
    company: "Dhyana Arc Creation LLP",
    period: {
      start: { label: "Jul 2026", dateTime: "2026-07" },
      end: { label: "Sep 2026", dateTime: "2026-09" },
    },
    tags: [
      { label: "Dhyana Stays", icon: "stays" },
      { label: "Discovery Search", icon: "search" },
      { label: "AI Trip Planner", icon: "sparkles" },
      { label: "Backend APIs", icon: "code" },
      { label: "Database Integration", icon: "database" },
    ],
    certificate: {
      href: "/certificates/dhyana-certificate.pdf",
      label: "View Certificate",
      accessibleName:
        "View Certificate: Dhyana Arc Creation LLP internship certificate (PDF)",
    },
  },
};
