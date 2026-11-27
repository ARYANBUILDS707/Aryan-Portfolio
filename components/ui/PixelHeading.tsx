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
 * pixels; cap ~85px incl. faux-bold stroke + outline) with ~0.08em line gap. Sizes are reference px × --u; the display size is the --text-display token (styles/tokens.css), which follows the window width where the portrait scene is used.
 */
const sizeClasses: Record<Size, string> = {
  display: "text-[length:var(--text-display)] leading-[1.12]",
  page: "text-[max(28px,calc(var(--u)*60))] leading-[1.15]",
  section: "text-[max(20px,calc(var(--u)*34))] leading-[1.2]",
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
