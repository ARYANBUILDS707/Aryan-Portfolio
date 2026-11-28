"use client";

import { ArrowRight } from "lucide-react";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";
import { PixelButton } from "@/components/ui/PixelButton";
import { sectionIdOf } from "@/lib/sections";
import { useActiveSection } from "./ActiveSectionProvider";

interface HeaderCtaProps {
  className?: string;
}

/**
 * "Let's Build" (header and mobile menu): the only header link to the
 * Contact section, so it carries Contact's active state. While Contact is
 * the section in view on the root page it is marked `aria-current="page"`
 * and drawn pressed in (PixelButton `current`); the five nav links then show
 * no active item, so exactly one location indicator is ever visible.
 * Navigation itself is the shared section-link handling (SectionNavigation
 * on the root page, a normal Next navigation to `/#contact` elsewhere).
 */
export function HeaderCta({ className }: HeaderCtaProps) {
  const pathname = usePathname();
  const activeSection = useActiveSection();
  const section = sectionIdOf(site.cta.href);
  const current =
    pathname === "/" && section !== null && activeSection === section;

  return (
    <PixelButton
      href={site.cta.href}
      current={current}
      iconEnd={
        <ArrowRight
          aria-hidden="true"
          className="size-[1.1em]"
          strokeWidth={2.5}
        />
      }
      className={className}
    >
      {site.cta.label}
    </PixelButton>
  );
}
