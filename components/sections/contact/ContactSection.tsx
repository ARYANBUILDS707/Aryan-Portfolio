import { ArrowUp, ArrowUpRight } from "lucide-react";
import { contactSection } from "@/content/contact";
import { LandscapeFooter } from "@/components/ui/LandscapeFooter";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelHeading } from "@/components/ui/PixelHeading";
import { ContactCard } from "./ContactCard";
import { ContactDivider } from "./ContactDivider";
import { ContactScene } from "./ContactScene";

/*
 * Contact block of the continuous page (M7, the Contact mockup): the last
 * section. Centred heading group (lime eyebrow with pixel dots, mixed-case
 * pixel heading, supporting line, lime pickaxe divider); then the portal
 * scene on the left and, on the right, three contact cards with two actions
 * under them: Send Me an Email (mailto:) and Back to Top (/#home, smooth, or
 * instant under reduced motion, via SectionNavigation).
 *
 * Environment: the shared landscape, mirrored (Achievements above uses the
 * default framing), runs along the bottom and on down under the site footer
 * to the frame's rounded bottom, so the footer sits in the terrain. Its top
 * dissolves into the page sky like every other section's.
 *
 * Desktop (lg+): one viewport tall together with the footer
 * (`.contact-section`). Below lg: heading, cards and actions, then the scene
 * in flow at full width.
 */
export function ContactSection() {
  const { eyebrow, heading, subtitle, cards, emailAction, backToTop } =
    contactSection;
  return (
    <>
      <LandscapeFooter mirror underFooter className="contact-landscape" />
      <section
        aria-labelledby="contact-heading"
        className="contact-content relative z-10 px-[var(--frame-pad-x)]"
      >
        <div data-reveal="up" className="text-center">
          <p className="contact-eyebrow">
            <span aria-hidden="true" className="contact-eyebrow__dot" />
            {eyebrow}
            <span aria-hidden="true" className="contact-eyebrow__dot" />
          </p>
          <PixelHeading
            level={2}
            size="feature"
            uppercase={false}
            className="mt-[max(12px,calc(var(--u)*16))]"
          >
            <span id="contact-heading">{heading}</span>
          </PixelHeading>
          <p className="contact-subtitle">{subtitle}</p>
          <ContactDivider />
        </div>

        <div className="contact-main">
          <div data-reveal-group="contact-cards" className="contact-body">
            <ul aria-label="Ways to reach me" className="contact-cards">
              {cards.map((card) => (
                <li key={card.kind} data-reveal="up">
                  <ContactCard card={card} />
                </li>
              ))}
            </ul>
            <div data-reveal="up" className="contact-actions">
              <PixelButton
                href={emailAction.href}
                accessibleName={emailAction.accessibleName}
                stretch
                iconEnd={
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-[1.05em]"
                    strokeWidth={2.5}
                  />
                }
              >
                {emailAction.label}
              </PixelButton>
              <PixelButton
                href={backToTop.href}
                variant="secondary"
                stretch
                iconEnd={
                  <ArrowUp
                    aria-hidden="true"
                    className="size-[1.05em]"
                    strokeWidth={2.5}
                  />
                }
              >
                {backToTop.label}
              </PixelButton>
            </div>
          </div>
        </div>
      </section>
      <ContactScene />
    </>
  );
}
