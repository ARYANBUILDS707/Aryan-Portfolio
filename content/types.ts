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
