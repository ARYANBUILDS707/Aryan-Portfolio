import { site } from "./site";
import type { ContactSectionContent, ExternalHref, SocialKind } from "./types";

/** The verified address of a service, from the one list in content/site.ts. */
function hrefOf(kind: SocialKind): ExternalHref {
  const link = site.social.find((s) => s.kind === kind);
  if (!link) throw new Error(`content/site.ts has no ${kind} link`);
  return link.href;
}

function isMailto(href: ExternalHref): href is `mailto:${string}` {
  return href.startsWith("mailto:");
}

const emailHref = hrefOf("email");
if (!isMailto(emailHref)) throw new Error("the email link must be mailto:");

/*
 * Mirrors docs/CONTENT.md (Contact), approved by Aryan for M7 (28 Nov 2026).
 * The URLs are not repeated here: they come from `site.social`, so the
 * header menu, Home and Contact can never disagree. No phone number, no
 * education and no other accounts.
 */
export const contactSection: ContactSectionContent = {
  eyebrow: "Contact",
  heading: "Let’s Build Together",
  subtitle: "Have an idea, a role or a problem worth solving? Let’s talk.",
  cards: [
    {
      kind: "email",
      title: "Get in touch",
      detail: emailHref.replace("mailto:", ""),
      href: emailHref,
      service: "email",
    },
    {
      kind: "github",
      title: "Explore my code",
      detail: "ARYANBUILDS707",
      href: hrefOf("github"),
      service: "GitHub profile",
    },
    {
      kind: "linkedin",
      title: "Let’s connect",
      detail: site.name,
      href: hrefOf("linkedin"),
      service: "LinkedIn profile",
    },
  ],
  emailAction: {
    label: "Send Me an Email",
    href: emailHref,
    accessibleName: `Send Me an Email at ${emailHref.replace("mailto:", "")}`,
  },
  backToTop: { label: "Back to Top", href: "/#home" },
};
