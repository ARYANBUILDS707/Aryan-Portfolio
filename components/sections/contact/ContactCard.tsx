import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { FaGithub, FaLinkedin } from "react-icons/fa6";
import type {
  ContactCard as ContactCardContent,
  SocialKind,
} from "@/content/types";

const ICONS: Record<SocialKind, ReactNode> = {
  email: <Mail aria-hidden="true" focusable="false" strokeWidth={1.75} />,
  github: <FaGithub aria-hidden="true" focusable="false" />,
  linkedin: <FaLinkedin aria-hidden="true" focusable="false" />,
};

interface ContactCardProps {
  card: ContactCardContent;
}

/*
 * One contact card (ref: dark-blue panel, thin sky-blue outline, softly
 * rounded; icon, a short vertical rule, then the title over the detail). The
 * whole card is the link. Email opens the visitor's mail app (mailto:, same
 * tab); GitHub and LinkedIn open in a new tab with noopener noreferrer.
 * Its accessible name is its visible text plus the service, e.g. "Explore my
 * code ARYANBUILDS707 (GitHub profile, opens in a new tab)": computed from
 * the content (no aria-label), so the visible label is always in the name.
 */
export function ContactCard({ card }: ContactCardProps) {
  const { kind, title, detail, href, service } = card;
  const external = !href.startsWith("mailto:");
  return (
    <a
      href={href}
      className="contact-card"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      <span aria-hidden="true" className="contact-card__icon">
        {ICONS[kind]}
      </span>
      <span aria-hidden="true" className="contact-card__rule" />
      <span className="contact-card__text">
        <span className="contact-card__title">{title}</span>{" "}
        <span className="contact-card__detail">{detail}</span>
        <span className="sr-only">
          {` (${service}${external ? ", opens in a new tab" : ""})`}
        </span>
      </span>
    </a>
  );
}
