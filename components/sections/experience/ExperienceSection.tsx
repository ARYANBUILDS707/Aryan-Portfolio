import { experienceSection } from "@/content/experience";
import { LandscapeFooter } from "@/components/ui/LandscapeFooter";
import { PixelDivider } from "@/components/ui/PixelDivider";
import { PixelHeading } from "@/components/ui/PixelHeading";
import { ExperienceScene } from "./ExperienceScene";
import { InternshipCard } from "./InternshipCard";

/*
 * Experience block of the continuous page (M5, references/04-experience.png,
 * reduced to the single internship card by Aryan's decision). Centred heading
 * group and pixel divider, then one card centred under it; on desktop the
 * lantern scene stands on the left over the shared landscape (wide crop, so
 * it doesn't repeat About's or Projects' framing). Below lg the scene follows
 * the card and the landscape is not used (the scene has its own forest).
 */
export function ExperienceSection() {
  const { eyebrow, heading, subtitle, internship } = experienceSection;
  return (
    <>
      <LandscapeFooter wide fadeBottom className="hidden lg:block" />
      <section
        aria-labelledby="experience-heading"
        data-reveal-group="experience"
        className="relative z-10 mx-auto w-full max-w-[calc(var(--u)*1436+2*var(--frame-pad-x))] px-[var(--frame-pad-x)] pt-[max(16px,calc(var(--u)*14))] lg:pb-[max(32px,calc(var(--u)*90))]"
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
            <span id="experience-heading">{heading}</span>
          </PixelHeading>
          <p className="mx-auto mt-[max(8px,calc(var(--u)*8))] max-w-[40ch] font-sans text-[max(16px,calc(var(--u)*22))] leading-[1.3] text-cream sm:max-w-none">
            {subtitle}
          </p>
          <PixelDivider className="mx-auto mt-[max(14px,calc(var(--u)*18))] w-[min(100%,calc(var(--u)*437))] min-w-[200px]" />
        </div>

        <div
          data-reveal="up"
          className="experience-card-slot mt-[max(24px,calc(var(--u)*34))]"
        >
          <InternshipCard internship={internship} />
        </div>
      </section>
      {/* After the content: in flow below the card on phones and tablets. */}
      <ExperienceScene />
    </>
  );
}
