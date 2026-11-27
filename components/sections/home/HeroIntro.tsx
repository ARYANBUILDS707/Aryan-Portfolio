import { ArrowRight, ArrowUpRight, FileText, Gamepad2 } from "lucide-react";
import { home } from "@/content/home";
import { site } from "@/content/site";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelDivider } from "@/components/ui/PixelDivider";
import { PixelHeading } from "@/components/ui/PixelHeading";
import { SocialLinks } from "@/components/ui/SocialLinks";

/*
 * Home hero text column. The full-scene artwork (docs/ASSETS.md §2a) is added
 * behind it in M2 once the production files arrive.
 * Reference (1672px): column starts 129px inside the frame, ~500px wide;
 * eyebrow 26px/0.3em, name 88px pixel type on two lines, role 27px/0.28em,
 * tagline 29px/1.22, CTA row 30px gap, socials 64px tiles.
 */
export function HeroIntro() {
  const [first, ...rest] = site.name.split(" ");
  return (
    <section
      aria-labelledby="hero-name"
      className="flex w-full flex-col pt-[clamp(24px,3.4vw,56px)] pb-12 pl-[clamp(20px,7.7vw,129px)] pr-[var(--frame-pad-x)] *:max-w-[clamp(280px,30vw,500px)]"
    >
      <p className="font-sans text-[clamp(15px,1.55vw,26px)] font-bold uppercase leading-none tracking-[0.3em]">
        {home.eyebrow}
      </p>

      <PixelHeading
        level={1}
        size="display"
        className="mt-[clamp(14px,1.5vw,25px)] max-w-none!"
      >
        <span id="hero-name">
          <span className="block">{first}</span>{" "}
          <span className="block">{rest.join(" ")}</span>
        </span>
      </PixelHeading>

      <p className="mt-[clamp(4px,0.5vw,8px)] whitespace-nowrap font-sans text-[clamp(14px,1.62vw,27px)] font-bold uppercase leading-none tracking-[0.28em] max-w-none!">
        {site.role}
      </p>

      <PixelDivider className="mt-[clamp(14px,1.35vw,22px)]" />

      <p className="mt-[clamp(14px,1.35vw,22px)] max-w-[13.6em]! font-sans text-[clamp(18px,1.75vw,29px)] font-normal leading-[1.22] text-cream">
        {site.tagline}
      </p>

      {/*
       * CTA row sized for BOTH buttons (ref: 298 + 30 + 345 = 673px at 1672,
       * x 152→826). One row from sm up; stacks only on narrow phones. The
       * scene artwork must keep this band clear (docs/ASSETS.md §2a).
       */}
      <div className="mt-[clamp(18px,1.8vw,30px)] flex max-w-none! flex-wrap gap-[clamp(14px,1.8vw,30px)] sm:flex-nowrap">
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

      <SocialLinks className="mt-[clamp(16px,1.45vw,24px)]" />
    </section>
  );
}
