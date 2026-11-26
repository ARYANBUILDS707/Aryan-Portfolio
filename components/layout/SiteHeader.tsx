import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { PixelButton } from "@/components/ui/PixelButton";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

/*
 * Reference (1672px): brand at frame-inset 61px, a 1px cream divider 50px
 * after the wordmark, nav centred in the remaining space, Let's Build
 * (218×61) at the right inset. Six items fit from xl (1280px) up; below that
 * the nav collapses into MobileMenu.
 */
export function SiteHeader() {
  return (
    <header className="relative z-20 flex items-center gap-4 px-[var(--frame-pad-x)] pt-[var(--header-pad-top)]">
      <BrandMark />

      <span
        aria-hidden="true"
        className="ml-[clamp(16px,3vw,50px)] hidden h-[clamp(22px,1.8vw,30px)] w-px bg-cream/40 xl:block"
      />

      <nav
        aria-label="Primary"
        className="hidden flex-1 justify-center xl:flex"
      >
        <NavLinks items={site.nav} layout="bar" />
      </nav>

      <div className="ml-auto flex items-center gap-3 xl:ml-0">
        <PixelButton
          href={site.cta.href}
          iconEnd={
            <ArrowRight
              aria-hidden="true"
              className="size-[1.1em]"
              strokeWidth={2.5}
            />
          }
          className="hidden sm:inline-flex"
        >
          {site.cta.label}
        </PixelButton>
        <MobileMenu />
      </div>
    </header>
  );
}
