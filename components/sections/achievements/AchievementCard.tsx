import { ArrowUpRight, FileBadge, MapPin } from "lucide-react";
import type { Achievement } from "@/content/types";
import { PixelButton } from "@/components/ui/PixelButton";
import { AchievementTrophy } from "./AchievementTrophy";
import { AwardRibbon } from "./AwardRibbon";

interface AchievementCardProps {
  achievement: Achievement;
}

/*
 * The single achievement card (ref 05-achievements.png): a dark navy panel
 * with a thin golden line and stepped pixel corners (the shared `.pixel-box`
 * shape, `.achievement-card`). The trophy scene leads (left from lg, on top
 * below it); the award information follows, centred: ribbon, event, track,
 * location badge, date and View Certificate. The placement is the TRACK's
 * (certificate: "1st place in Web3 & Privacy Track"), so the track label sits
 * directly under the event name and is never dropped.
 */
export function AchievementCard({ achievement }: AchievementCardProps) {
  const { award, event, track, location, date, certificate } = achievement;
  return (
    <article
      aria-labelledby="achievement-title"
      className="pixel-box achievement-card"
    >
      <AchievementTrophy />

      <div data-reveal="up-sm" className="achievement-card__info">
        <AwardRibbon>{award}</AwardRibbon>

        <h3 id="achievement-title" className="achievement-event">
          {event}
        </h3>
        <p className="achievement-track">{track}</p>

        <p className="achievement-location">
          <MapPin aria-hidden="true" className="size-[1.2em] shrink-0" />
          <span>{location}</span>
        </p>

        <p className="achievement-date">
          <time dateTime={date.start.dateTime}>{date.start.label}</time>
          {date.separator}
          <time dateTime={date.end.dateTime}>{date.end.label}</time>
        </p>

        {certificate ? (
          <div className="achievement-card__action">
            <PixelButton
              href={certificate.href}
              size="md"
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
