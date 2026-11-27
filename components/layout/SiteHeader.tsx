import { ArrowRight } from "lucide-react";
import { site } from "@/content/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { PixelButton } from "@/components/ui/PixelButton";
import { MobileMenu } from "./MobileMenu";
import { NavLinks } from "./NavLinks";

/*
 * Reference (1672px): brand at frame-inset 61px, a 1px cream divider 50px
 * after the wordmark, nav centred in the remaining space, Let's Build
 * (218×61) at the right inset. Nav labels sit 8u above the CTA's centre line
 * (ref: label caps y 63–79 vs CTA centre 78). Six items fit from xl (1280px) up; below that
 * the nav collapses into MobileMenu.
 *
 * One sticky header for the whole continuous page; its height is the
 * --header-h token (tokens.css), which Home and anchor offsets rely on.
 */
export function SiteHeader() {
  return (
    <header className="site-header sticky top-0 z-30 flex h-[var(--header-h)] items-center gap-4 px-[var(--frame-pad-x)] pt-[var(--header-pad-top)]">
      <BrandMark />

      <span
        aria-hidden="true"
        className="ml-[max(16px,calc(var(--u)*50))] hidden h-[max(22px,calc(var(--u)*30))] w-px bg-cream/40 xl:block"
      />

      <nav
        aria-label="Primary"
        className="hidden flex-1 justify-center xl:flex xl:-translate-y-[calc(var(--u)*8)]"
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
