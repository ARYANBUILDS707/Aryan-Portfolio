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

export interface SiteContent {
  brand: string;
  name: string;
  role: string;
  tagline: string;
  description: string;
  nav: readonly NavItem[];
  cta: NavItem;
  social: readonly SocialLink[];
  /** Omitted until the PDF exists — the "View Resume" button is not rendered. */
  resumeHref?: InternalHref;
}

export interface HomeContent {
  /** Small line above the name, e.g. "Hello, I'm". */
  eyebrow: string;
  /** Label of the primary CTA; its target is `site.resumeHref`. */
  resumeLabel: string;
  /** Secondary CTA into the rest of the site. */
  explore: NavItem;
}

export interface PageCopy {
  /** Document title segment (Metadata API template). */
  title: string;
  /** Visible h1. */
  heading: string;
}

export type PageKey =
  "about" | "projects" | "experience" | "achievements" | "contact";
