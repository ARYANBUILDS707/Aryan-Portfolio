import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Level = 1 | 2 | 3;
type Size = "display" | "page" | "section";

interface PixelHeadingProps {
  level?: Level;
  size?: Size;
  children: ReactNode;
  className?: string;
}

/*
 * Reference: the hero name is 88px Press Start 2P at 1672px (11px glyph
 * pixels; cap ~85px incl. faux-bold stroke + outline) with ~0.08em line gap. Sizes scale fluidly below the reference width.
 */
const sizeClasses: Record<Size, string> = {
  display: "text-[clamp(32px,5.263vw,88px)] leading-[1.12]",
  page: "text-[clamp(28px,3.6vw,60px)] leading-[1.15]",
  section: "text-[clamp(20px,2vw,34px)] leading-[1.2]",
};

/** Cream pixel heading with ink outline and green dimensional extrusion. */
export function PixelHeading({
  level = 1,
  size = "page",
  children,
  className,
}: PixelHeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      className={cn(
        "text-pixel-3d uppercase pb-[0.15em] pr-[0.15em]",
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
