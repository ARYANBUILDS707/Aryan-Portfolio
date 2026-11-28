import Image from "next/image";
import type { TechItem } from "@/content/types";
import { cn } from "@/lib/cn";
import tile from "@/public/images/about/tech-tile-trimmed.png";
import { TechLogo } from "./TechLogo";

interface TechTileProps {
  item: TechItem;
  className?: string;
}

/*
 * One grass-topped stone tile (tech-tile-trimmed.png, 480×501, alpha) with a
 * real logo and label over its stone face. Every tile renders the same image
 * with the same `sizes`, so the browser fetches it once. Reference
 * (02-about.png, 1672px): ~136px wide, logo ~36px, label 18px Lexend.
 */
export function TechTile({ item, className }: TechTileProps) {
  return (
    <li data-reveal="up-sm" className={cn("tech-tile relative", className)}>
      <div className="tech-tile__body relative aspect-[480/501] w-[max(100px,calc(var(--u)*136))]">
        <Image
          src={tile}
          alt=""
          fill
          sizes="(min-width: 1280px) 9vw, 112px"
          className="tech-tile__art"
        />
        {/* Stone face: below the grass (31%) and inside the bevelled rim. */}
        <div className="tech-tile__face absolute inset-x-[10%] top-[33%] bottom-[9%] flex flex-col items-center justify-center gap-[max(4px,calc(var(--u)*6))]">
          <TechLogo
            logo={item.logo}
            className="size-[max(28px,calc(var(--u)*38))]"
          />
          <span className="whitespace-nowrap text-center font-sans text-[max(13px,calc(var(--u)*18))] leading-none font-semibold text-cream">
            {item.name}
          </span>
        </div>
      </div>
    </li>
  );
}
