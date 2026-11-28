import { ArrowUpRight, CalendarDays, FileBadge } from "lucide-react";
import Image from "next/image";
import type { Internship } from "@/content/types";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelHeading } from "@/components/ui/PixelHeading";
import logo from "@/public/images/experience/dhyana-logo-transparent.png";
import tile from "@/public/images/experience/experience-tile-trimmed.png";
import { ExperienceTag } from "./ExperienceTag";

interface InternshipCardProps {
  internship: Internship;
}

/*
 * The single Experience card (ref 04-experience.png, internship card): a
 * notched pixel panel with a thin sky-blue line (`.experience-card`, the
 * shared `.pixel-box` shape). Header: the grass-topped tile with the Dhyana
 * emblem set into its stone face (a transparent derivative of the original
 * logo, lit by a soft local glow, no backing box), a divider, then role
 * (pixel type, mixed case), company and dates. Below a rule, the five
 * outlined contribution tags wrap and centre, then View Certificate when the
 * approved PDF is configured.
 */
export function InternshipCard({ internship }: InternshipCardProps) {
  const { role, company, period, tags, certificate } = internship;
  return (
    <article
      aria-labelledby="internship-role"
      className="pixel-box experience-card"
    >
      <div className="experience-card__body">
        <div className="flex flex-col items-center gap-[max(16px,calc(var(--u)*30))] text-center sm:flex-row sm:text-left">
          <div className="relative aspect-[480/485] w-[max(104px,calc(var(--u)*150))] shrink-0">
            <Image
              src={tile}
              alt=""
              fill
              sizes="(min-width: 1280px) 10vw, 150px"
              className="experience-tile__art"
            />
            {/* Stone face: below the grass and inside the rim. */}
            <div className="experience-logo absolute inset-x-[17%] top-[31%] bottom-[13%]">
              <Image
                src={logo}
                alt=""
                sizes="(min-width: 1280px) 7vw, 96px"
                className="experience-logo__img"
              />
            </div>
          </div>

          <span
            aria-hidden="true"
            className="hidden w-[2px] self-stretch bg-cream/40 sm:block"
          />

          <div className="min-w-0">
            <PixelHeading level={3} size="card" uppercase={false}>
              <span id="internship-role">{role}</span>
            </PixelHeading>
            <p className="mt-[max(8px,calc(var(--u)*10))] font-sans text-[max(17px,calc(var(--u)*24))] leading-tight font-semibold text-cream">
              {company}
            </p>
            <p className="experience-period mt-[max(10px,calc(var(--u)*14))] inline-flex items-center gap-[max(8px,calc(var(--u)*10))] font-sans text-[max(15px,calc(var(--u)*20))] leading-tight font-semibold text-cream">
              <CalendarDays aria-hidden="true" className="size-[1.15em]" />
              <span>
                <time dateTime={period.start.dateTime}>
                  {period.start.label}
                </time>
                {" – "}
                <time dateTime={period.end.dateTime}>{period.end.label}</time>
              </span>
            </p>
          </div>
        </div>

        <hr className="my-[max(18px,calc(var(--u)*26))] border-0 border-t-2 border-cream/25" />

        <ul
          aria-label="Work and contributions"
          data-reveal-group="tags"
          className="flex flex-wrap justify-center gap-[max(10px,calc(var(--u)*16))]"
        >
          {tags.map((tag) => (
            <ExperienceTag key={tag.label} tag={tag} />
          ))}
        </ul>

        {certificate ? (
          <div className="mt-[max(20px,calc(var(--u)*28))] flex justify-center">
            <PixelButton
              href={certificate.href}
              size="sm"
              newTab
              accessibleName={certificate.accessibleName}
              iconStart={
                <FileBadge aria-hidden="true" className="size-[1.15em]" />
              }
              iconEnd={
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-[1.05em]"
                  strokeWidth={2.5}
                />
              }
            >
              {certificate.label}
            </PixelButton>
          </div>
        ) : null}
      </div>
    </article>
  );
}
