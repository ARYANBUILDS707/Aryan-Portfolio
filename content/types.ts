export type InternalHref = `/${string}`;
export type ExternalHref = `https://${string}` | `mailto:${string}`;

export interface NavItem {
  label: string;
  href: InternalHref;
}

export type SocialKind = "github" | "linkedin" | "email";

export interface SocialLink {
  kind: SocialKind;
  /** Visible/accessible name, e.g. "GitHub". */
  label: string;
  href: ExternalHref;
}

export interface SiteFooterContent {
  /** Credit line, e.g. "Designed & Built by Aryan Singh". */
  credit: string;
  /** The signature motto under the credit. */
  motto: string;
}

export interface SiteContent {
  brand: string;
  name: string;
  role: string;
  tagline: string;
  description: string;
  /** The five section links (Contact is reached only through `cta`). */
  nav: readonly NavItem[];
  /** "Let's Build": the header's only route to the Contact section. */
  cta: NavItem;
  social: readonly SocialLink[];
  /** Omitted until the PDF exists — the "View Resume" button is not rendered. */
  resumeHref?: InternalHref;
  footer: SiteFooterContent;
}

export interface HomeContent {
  /** Small line above the name, e.g. "Hello, I'm". */
  eyebrow: string;
  /** Label of the primary CTA; its target is `site.resumeHref`. */
  resumeLabel: string;
  /** Secondary CTA into the rest of the site. */
  explore: NavItem;
}

/** Logos available for tech tiles (components/sections/about/TechLogo.tsx). */
export type TechLogoKey =
  | "typescript"
  | "react"
  | "nextjs"
  | "nodejs"
  | "postgresql"
  | "prisma"
  | "redis"
  | "fastapi"
  | "tailwindcss"
  | "playwright";

export interface TechItem {
  /** Visible label, exactly as approved in docs/CONTENT.md. */
  name: string;
  logo: TechLogoKey;
}

export interface AboutContent {
  eyebrow: string;
  /** Page h1, rendered in mixed case. */
  heading: string;
  paragraphs: readonly string[];
  signature: string;
  /** Alt text for the cabin illustration. */
  cabinAlt: string;
  techHeading: string;
  /**
   * Featured technologies on About, in display order: the first five form the
   * upper row, the last five the offset lower row on wider screens.
   */
  featuredTech: readonly TechItem[];
}

/** Category icons for project cards (components/sections/projects). */
export type ProjectIconKey = "shield" | "layers" | "card";

export interface ProjectDetails {
  /** One or two sentences: what it is. */
  overview: string;
  /** The problem it addresses, when the project documents one. */
  problem?: string;
  /** Verified, built capabilities (from the project's own README). */
  features: readonly string[];
  /** Verified technologies (from the README's stack table or setup). */
  stack: readonly string[];
  /** Honest status, limits and attribution notes. */
  notes: readonly string[];
}

export interface Project {
  /** Stable id; also the artwork key. */
  slug: "kavach" | "digivault" | "paysetu";
  name: string;
  category: string;
  icon: ProjectIconKey;
  description: string;
  /** Alt text for the project illustration. */
  imageAlt: string;
  /** Public repository, verified accessible to anonymous visitors. */
  github: ExternalHref;
  /** Set when the repository belongs to a team (shown in the details). */
  teamRepository?: { owner: string };
  details: ProjectDetails;
}

export interface ProjectsSectionContent {
  eyebrow: string;
  /** Section heading (h2), rendered in mixed case. */
  heading: string;
  subtitle: string;
  projects: readonly Project[];
}

/** Icons for experience tags (components/sections/experience). */
export type ExperienceTagIcon =
  "stays" | "search" | "sparkles" | "code" | "database";

export interface ExperienceTag {
  label: string;
  icon: ExperienceTagIcon;
}

export interface Internship {
  role: string;
  company: string;
  /** Displayed period ends, each with a machine-readable month (YYYY-MM). */
  period: {
    start: { label: string; dateTime: string };
    end: { label: string; dateTime: string };
  };
  /** Work and contribution areas, exactly as approved. */
  tags: readonly ExperienceTag[];
  /**
   * The internship certificate PDF in /public. Omit it while the file is
   * missing or its publication is not approved: the "View Certificate"
   * button is then not rendered (no placeholder links).
   */
  certificate?: {
    href: InternalHref;
    label: string;
    /** Full link name; "(opens in a new tab)" is appended automatically. */
    accessibleName: string;
  };
}

export interface ExperienceSectionContent {
  eyebrow: string;
  /** Section heading (h2), rendered in mixed case. */
  heading: string;
  subtitle: string;
  internship: Internship;
}

export interface Achievement {
  /** Placement, shown on the golden ribbon. */
  award: string;
  event: string;
  /** The track the placement was won in (never an overall win). */
  track: string;
  /** Host venue, shown in the location badge. */
  location: string;
  /** Event days: two machine-readable days sharing one display string. */
  date: {
    start: { label: string; dateTime: string };
    end: { label: string; dateTime: string };
    /** Separator between the two, e.g. an en dash. */
    separator: string;
  };
  /**
   * The original certificate in /public. Omit it while the file is missing
   * or its publication is not approved: "View Certificate" is then not
   * rendered (no placeholder links).
   */
  certificate?: {
    href: InternalHref;
    label: string;
    /** Full link name; "(opens in a new tab)" is appended automatically. */
    accessibleName: string;
  };
}

export interface AchievementsSectionContent {
  eyebrow: string;
  heading: string;
  achievement: Achievement;
}

/** One clickable contact card (components/sections/contact/ContactCard). */
export interface ContactCard {
  /** Which service it is; also picks the icon. */
  kind: SocialKind;
  /** Visible title, e.g. "Get in touch". */
  title: string;
  /** Visible detail under the title, e.g. the address or the handle. */
  detail: string;
  href: ExternalHref;
  /** Spoken after the visible text, e.g. "GitHub profile". */
  service: string;
}

export interface ContactSectionContent {
  eyebrow: string;
  /** Section heading (h2), rendered in mixed case. */
  heading: string;
  subtitle: string;
  cards: readonly ContactCard[];
  /** Primary action: opens the visitor's email app. */
  emailAction: {
    label: string;
    href: `mailto:${string}`;
    /** Full link name (starts with the visible label). */
    accessibleName: string;
  };
  /** Secondary action: back to the top of the continuous page. */
  backToTop: { label: string; href: InternalHref };
}
