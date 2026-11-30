import { site } from "@/content/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { HeaderCta } from "./HeaderCta";
import { MobileMenu } from "./MobileMenu";
import { MotionToggle } from "./MotionToggle";
import { NavLinks } from "./NavLinks";

/*
 * Reference (1672px): brand at frame-inset 61px, a 1px cream divider 50px
 * after the wordmark, nav centred in the remaining space, Let's Build
 * (218×61) at the right inset. Nav labels sit 8u above the CTA's centre line
 * (ref: label caps y 63–79 vs CTA centre 78). The five section links fit from
 * xl (1280px) up, spaced as in references/06-contact (--nav-gap); below that
 * they collapse into MobileMenu. Contact has no nav link: Let's Build is its
 * only header link and shows its active state (HeaderCta).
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
        <MotionToggle className="hidden sm:inline-flex" />
        <HeaderCta className="hidden sm:inline-flex" />
        <MobileMenu />
      </div>
    </header>
  );
}
