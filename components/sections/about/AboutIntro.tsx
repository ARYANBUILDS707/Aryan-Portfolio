import Image from "next/image";
import { about } from "@/content/about";
import { PixelHeading } from "@/components/ui/PixelHeading";
import cabin from "@/public/images/about/about-cabin.png";
import { SignatureQuote } from "./SignatureQuote";
import { SceneAmbient } from "@/components/scene/SceneAmbient";

/*
 * About upper section (02-about.png, 1672px): cabin card 620u wide at the
 * painting's own 16:9 ratio, rounded 40u, 4u cream border; text column 64u to
 * its right: eyebrow 19u/0.3em, heading 40u mixed case (h2: the page's h1
 * is the Home name), paragraphs 21u/1.24 up to
 * 740u wide (p3 on one line, as in the reference), then the signature frame. Stacks below lg (cabin first).
 */
export function AboutIntro() {
  return (
    <section
      aria-labelledby="about-heading"
      data-reveal-group="about-intro"
      className="grid items-start gap-[max(28px,calc(var(--u)*64))] lg:grid-cols-[calc(var(--u)*620)_1fr]"
    >
      <div
        data-reveal="left"
        className="relative overflow-hidden rounded-[max(20px,calc(var(--u)*40))] border-[max(3px,calc(var(--u)*4))] border-cream shadow-[0_max(4px,calc(var(--u)*8))_max(10px,calc(var(--u)*24))_color-mix(in_srgb,var(--color-ink)_45%,transparent)]"
      >
        <Image
          src={cabin}
          alt={about.cabinAlt}
          sizes="(min-width: 1024px) 39vw, (min-width: 768px) 640px, 92vw"
          loading="eager"
          fetchPriority="high"
          className="block h-auto w-full"
        />
        {/* Warm flicker in the windows and lanterns. */}
        <SceneAmbient scene="cabin" />
      </div>

      <div data-reveal="right" className="min-w-0">
        <p className="font-sans text-[max(14px,calc(var(--u)*19))] leading-none font-bold tracking-[0.3em] uppercase">
          {about.eyebrow}
        </p>
        <PixelHeading
          level={2}
          size="title"
          uppercase={false}
          className="mt-[max(12px,calc(var(--u)*16))]"
        >
          <span id="about-heading">{about.heading}</span>
        </PixelHeading>
        <div className="mt-[max(14px,calc(var(--u)*16))] max-w-[60ch] lg:max-w-[calc(var(--u)*740)] space-y-[max(10px,calc(var(--u)*12))] font-sans text-[max(16px,calc(var(--u)*21))] leading-[1.3] text-cream">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <SignatureQuote text={about.signature} />
      </div>
    </section>
  );
}
