import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import type { SocialKind, SocialLink } from "@/content/types";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";
import { revealAttrs, type RevealProps } from "@/lib/reveal";

const ICONS: Record<SocialKind, ReactNode> = {
  github: <FaGithub aria-hidden="true" focusable="false" />,
  linkedin: <FaLinkedinIn aria-hidden="true" focusable="false" />,
  email: <Mail aria-hidden="true" focusable="false" strokeWidth={2} />,
};

function accessibleName(link: SocialLink): string {
  if (link.kind === "email") {
    return `Email ${link.href.replace("mailto:", "")}`;
  }
  return `${link.label} (opens in a new tab)`;
}

interface SocialLinksProps extends RevealProps {
  links?: readonly SocialLink[];
  className?: string;
}

/** Square pixel-cut icon tiles (66px at reference size, 14px gaps; icons 32px). */
export function SocialLinks({
  links = site.social,
  className,
  reveal,
  intro,
}: SocialLinksProps) {
  return (
    <ul
      {...revealAttrs({ reveal, intro })}
      className={cn(
        "flex items-center gap-[max(10px,calc(var(--u)*14))]",
        className,
      )}
    >
      {links.map((link) => {
        const external = link.kind !== "email";
        return (
          <li key={link.kind}>
            <a
              href={link.href}
              aria-label={accessibleName(link)}
              className="pixel-press"
              {...(external
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <span className="pixel-box pixel-box--secondary inline-flex size-[max(44px,calc(var(--u)*66))] items-center justify-center text-[max(20px,calc(var(--u)*32))] [&>svg]:size-[1em]">
                {ICONS[link.kind]}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
