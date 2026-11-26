import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import type { SocialKind, SocialLink } from "@/content/types";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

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

interface SocialLinksProps {
  links?: readonly SocialLink[];
  className?: string;
}

/** Square pixel-cut icon tiles (64px at reference width, 15px gaps). */
export function SocialLinks({
  links = site.social,
  className,
}: SocialLinksProps) {
  return (
    <ul
      className={cn(
        "flex items-center gap-[clamp(10px,0.9vw,15px)]",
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
              <span className="pixel-box pixel-box--secondary inline-flex size-[clamp(44px,3.83vw,64px)] items-center justify-center text-[clamp(20px,1.8vw,30px)] [&>svg]:size-[1em]">
                {ICONS[link.kind]}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
