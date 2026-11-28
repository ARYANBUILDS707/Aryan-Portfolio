import { BedDouble, Code, Database, Search, Sparkles } from "lucide-react";
import type { ReactNode } from "react";
import type { ExperienceTag as Tag, ExperienceTagIcon } from "@/content/types";

const ICONS: Record<ExperienceTagIcon, ReactNode> = {
  stays: <BedDouble aria-hidden="true" className="size-[1.2em] shrink-0" />,
  search: <Search aria-hidden="true" className="size-[1.15em] shrink-0" />,
  sparkles: <Sparkles aria-hidden="true" className="size-[1.15em] shrink-0" />,
  code: <Code aria-hidden="true" className="size-[1.2em] shrink-0" />,
  database: <Database aria-hidden="true" className="size-[1.15em] shrink-0" />,
};

/** One outlined work/contribution tag with its icon (ref 04-experience.png). */
export function ExperienceTag({ tag }: { tag: Tag }) {
  return (
    <li
      data-reveal="up-sm"
      className="experience-tag inline-flex items-center gap-[max(8px,calc(var(--u)*12))] font-sans text-[max(15px,calc(var(--u)*20))] leading-tight font-semibold text-cream"
    >
      {ICONS[tag.icon]}
      <span>{tag.label}</span>
    </li>
  );
}
