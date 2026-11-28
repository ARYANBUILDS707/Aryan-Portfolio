import type { TechItem } from "@/content/types";
import { PixelOrnament } from "@/components/ui/PixelDivider";
import { TechTile } from "./TechTile";

interface TechStackProps {
  heading: string;
  items: readonly TechItem[];
}

/*
 * Staggered placement from md up (02-about.png): an 11-column grid where each
 * tile spans two columns. Upper-row tiles start on odd columns, lower-row
 * tiles on even columns, so the lower row sits half a step to the right with
 * no absolute positioning. Small per-tile drops reproduce the reference's
 * gentle arc; with the row gap they keep every pair of tiles apart.
 * Phones: a centred, wrapping row of tiles (no stagger).
 */
const PLACEMENT = [
  "md:col-start-1 md:row-start-1",
  "md:col-start-3 md:row-start-1 md:mt-[calc(var(--u)*8)]",
  "md:col-start-5 md:row-start-1 md:mt-[calc(var(--u)*12)]",
  "md:col-start-7 md:row-start-1 md:mt-[calc(var(--u)*8)]",
  "md:col-start-9 md:row-start-1",
  "md:col-start-2 md:row-start-2 md:mt-[calc(var(--u)*4)]",
  "md:col-start-4 md:row-start-2 md:mt-[calc(var(--u)*10)]",
  "md:col-start-6 md:row-start-2 md:mt-[calc(var(--u)*10)]",
  "md:col-start-8 md:row-start-2 md:mt-[calc(var(--u)*14)]",
  "md:col-start-10 md:row-start-2",
] as const;

export function TechStack({ heading, items }: TechStackProps) {
  return (
    <section
      aria-labelledby="tech-stack-heading"
      className="mt-[max(40px,calc(var(--u)*22))]"
    >
      {/* Ref: 245u rules, pixel ornaments either side of the title. */}
      <div
        data-reveal="up-sm"
        className="flex items-center justify-center gap-[max(12px,calc(var(--u)*50))]"
      >
        <span
          aria-hidden="true"
          className="h-[2px] max-w-[calc(var(--u)*245)] flex-1 bg-cream/90"
        />
        <PixelOrnament className="w-[max(14px,calc(var(--u)*22))] shrink-0" />
        <h3
          id="tech-stack-heading"
          className="font-sans text-[max(16px,calc(var(--u)*22))] leading-none font-bold tracking-[0.3em] whitespace-nowrap uppercase"
        >
          {heading}
        </h3>
        <PixelOrnament className="w-[max(14px,calc(var(--u)*22))] shrink-0" />
        <span
          aria-hidden="true"
          className="h-[2px] max-w-[calc(var(--u)*245)] flex-1 bg-cream/90"
        />
      </div>

      <ul
        data-reveal-group="tiles"
        className="mx-auto mt-[max(24px,calc(var(--u)*16))] flex flex-wrap justify-center gap-x-4 gap-y-5 md:grid md:max-w-[max(700px,calc(var(--u)*1397))] md:grid-cols-11 md:gap-x-0 md:gap-y-[max(12px,calc(var(--u)*12))]"
      >
        {items.map((item, i) => (
          <TechTile
            key={item.name}
            item={item}
            className={`md:col-span-2 md:justify-self-center ${PLACEMENT[i] ?? ""}`}
          />
        ))}
      </ul>
    </section>
  );
}
