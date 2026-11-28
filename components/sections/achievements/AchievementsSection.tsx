import { achievementsSection } from "@/content/achievements";
import { LandscapeFooter } from "@/components/ui/LandscapeFooter";
import { PixelDivider } from "@/components/ui/PixelDivider";
import { PixelHeading } from "@/components/ui/PixelHeading";
import { AchievementCard } from "./AchievementCard";
import { PixelClouds } from "./PixelClouds";

/*
 * Achievements block of the continuous page (M6, references/05-achievements.png).
 * Centred heading group and pixel divider, then the single achievement card;
 * pixel clouds sit beside the heading on desktop and the shared landscape
 * (mountains, forest, grass) runs along the bottom, dissolving at its top
 * into the page sky, and at its bottom too since Contact follows (M7).
 */
export function AchievementsSection() {
  const { eyebrow, heading, achievement } = achievementsSection;
  return (
    <>
      <LandscapeFooter fadeBottom />
      <PixelClouds />
      <section
        aria-labelledby="achievements-heading"
        data-reveal-group="achievements"
        className="relative z-10 mx-auto w-full max-w-[calc(var(--u)*1436+2*var(--frame-pad-x))] px-[var(--frame-pad-x)] pt-[max(16px,calc(var(--u)*14))] pb-[max(48px,calc(var(--u)*56))] lg:pb-[max(32px,calc(var(--u)*190))]"
      >
        <div data-reveal="up" className="text-center">
          <p className="font-sans text-[max(14px,calc(var(--u)*19))] leading-none font-bold tracking-[0.3em] uppercase">
            {eyebrow}
          </p>
          <PixelHeading
            level={2}
            size="feature"
            uppercase={false}
            className="mt-[max(12px,calc(var(--u)*14))]"
          >
            <span id="achievements-heading">{heading}</span>
          </PixelHeading>
          <PixelDivider className="mx-auto mt-[max(14px,calc(var(--u)*30))] w-[min(100%,calc(var(--u)*620))] min-w-[200px]" />
        </div>

        <div
          data-reveal="up"
          data-reveal-group="achievement"
          className="achievement-card-slot mt-[max(24px,calc(var(--u)*46))]"
        >
          <AchievementCard achievement={achievement} />
        </div>
      </section>
    </>
  );
}
