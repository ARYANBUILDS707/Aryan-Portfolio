import { ArrowRight, ArrowUpRight, FileText, Gamepad2 } from "lucide-react";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelDivider } from "@/components/ui/PixelDivider";
import { PixelHeading } from "@/components/ui/PixelHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";

/*
 * Home hero text column, over the full-scene artwork (HomeScene).
 * Every metric is reference px × --u (styles/tokens.css), so the column keeps
 * the mockup's proportions against the art at any window size instead of
 * freezing at 1672px. Reference (1672×941): column 129px inside the frame,
 * ~500px wide; eyebrow 26px/0.3em, name 88px pixel type on two lines, role
 * 27px/0.28em, tagline 28px/1.22, CTAs 72px tall with a 28px gap, socials
 * 66px tiles.
 *
 * Vertical placement: 56u under the header, as in the reference. On windows
 * taller than 16:9 where the desktop scene shows (`scene:`: 1280px+, tablet
 * landscape) the painting is width-fitted
 * and drops by the extra height (--u-slack, see globals.css). The column
 * follows it, lagging by --u-lag (40% of the slack, at most 50u) so the
 * header doesn't float over a tall empty band on laptops. The lag is shared
 * out below: half before the CTAs, a quarter before the socials, a quarter
 * left at the bottom. Capping the lag keeps the reference's clearances on
 * very tall windows (5:4). Horizontal clearance from the islands, castle and
 * waterfall is the reference's own, because text and art share one scale
 * (--u) on those windows.
 *
 * Entrance (M8.1): a short CSS load sequence, `data-intro` 0–6 (eyebrow,
 * name, role, divider, tagline, CTAs, socials), under one second; the
 * scene art and the header are never animated. Controls work throughout.
 */
export function HeroIntro() {
  const [first, ...rest] = site.name.split(" ");
  return (
    <section
      aria-labelledby="hero-name"
      className="relative z-10 flex w-full flex-col pt-[max(24px,calc(var(--u)*56))] pb-12 scene:pt-[calc(var(--u)*56_+_var(--u-slack)_-_var(--u-lag))] pl-[max(20px,calc(var(--u)*129))] pr-[var(--frame-pad-x)] *:max-w-[max(280px,calc(var(--u)*500))]"
    >
      <p
        data-intro={0}
        className="font-sans text-[max(15px,calc(var(--u-text)*26))] font-bold uppercase leading-none tracking-[0.3em]"
      >
        {home.eyebrow}
      </p>

      <PixelHeading
        level={1}
        size="display"
        intro={1}
        className="mt-[max(14px,calc(var(--u)*25))] max-w-none!"
      >
        <span id="hero-name">
          <span className="block">{first}</span>{" "}
          <span className="block">{rest.join(" ")}</span>
        </span>
      </PixelHeading>

      <p
        data-intro={2}
        className="mt-[max(4px,calc(var(--u)*8))] whitespace-nowrap font-sans text-[max(14px,calc(var(--u-text)*27))] font-bold uppercase leading-none tracking-[0.28em] max-w-none!"
      >
        {site.role}
      </p>

      <PixelDivider intro={3} className="mt-[max(14px,calc(var(--u)*19))]" />

      <p
        data-intro={4}
        className="mt-[max(12px,calc(var(--u)*12))] max-w-[13.6em]! font-sans text-[max(18px,calc(var(--u-text)*28))] font-normal leading-[1.22] text-cream"
      >
        {site.tagline}
      </p>

      {/*
       * CTA row sized for BOTH buttons (ref: 302 + 28 + 346 = 676px at 1672,
       * 72px tall). One row from sm up; stacks only on narrow phones. The
       * scene artwork must keep this band clear (docs/ASSETS.md §2a).
       */}
      <div
        data-intro={5}
        className="mt-[max(18px,calc(var(--u)*34))] scene:mt-[calc(var(--u)*34_+_var(--u-lag)*0.5)] flex max-w-none! flex-wrap gap-[max(14px,calc(var(--u)*28))] sm:flex-nowrap"
      >
        {site.resumeHref ? (
          <PixelButton
            href={site.resumeHref}
            size="lg"
            newTab
            iconStart={
              <FileText aria-hidden="true" className="size-[1.15em]" />
            }
            iconEnd={
              <ArrowUpRight
                aria-hidden="true"
                className="size-[1.05em]"
                strokeWidth={2.5}
              />
            }
          >
            {home.resumeLabel}
          </PixelButton>
        ) : null}
        <PixelButton
          href={home.explore.href}
          variant="secondary"
          size="lg"
          iconStart={<Gamepad2 aria-hidden="true" className="size-[1.4em]" />}
          iconEnd={
            <ArrowRight
              aria-hidden="true"
              className="size-[1.05em]"
              strokeWidth={2.5}
            />
          }
        >
          {home.explore.label}
        </PixelButton>
      </div>

      <SocialLinks
        intro={6}
        className="mt-[max(16px,calc(var(--u)*24))] scene:mt-[calc(var(--u)*24_+_var(--u-lag)*0.25)]"
      />
    </section>
  );
}
