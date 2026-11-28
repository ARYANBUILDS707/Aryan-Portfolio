import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { revealAttrs, type RevealProps } from "@/lib/reveal";

type Level = 1 | 2 | 3;
type Size = "display" | "page" | "feature" | "title" | "section" | "card";

interface PixelHeadingProps extends RevealProps {
  level?: Level;
  size?: Size;
  children: ReactNode;
  className?: string;
  /**
   * Uppercase the text (default). Pass `false` for mixed-case headings such
   * as About's "A Curious Builder"; Press Start 2P has true lowercase glyphs.
   */
  uppercase?: boolean;
}

/*
 * Reference: the hero name is 88px Press Start 2P at 1672px (11px glyph
 * pixels; cap ~85px incl. faux-bold stroke + outline) with ~0.08em line gap. Sizes are reference px × --u; the display size is the --text-display token (styles/tokens.css), which follows the window width where the portrait scene is used.
 */
const sizeClasses: Record<Size, string> = {
  display: "text-[length:var(--text-display)] leading-[1.12]",
  page: "text-[max(28px,calc(var(--u)*60))] leading-[1.15]",
  /* Projects heading (ref "Things I've Built", 03-projects.png): 44u. */
  feature: "text-[max(24px,calc(var(--u)*44))] leading-[1.2]",
  /* About heading (ref "A Curious Builder", 02-about.png): 40u, two lines on phones. */
  title: "text-[max(26px,calc(var(--u)*40))] leading-[1.25]",
  section: "text-[max(20px,calc(var(--u)*34))] leading-[1.2]",
  /* Experience role (ref "Full-Stack Developer Intern", 04-experience.png): 30u. */
  card: "text-[max(20px,calc(var(--u)*30))] leading-[1.25]",
};

/** Cream pixel heading with ink outline and green dimensional extrusion. */
export function PixelHeading({
  level = 1,
  size = "page",
  children,
  className,
  uppercase = true,
  reveal,
  intro,
}: PixelHeadingProps) {
  const Tag = `h${level}` as const;
  return (
    <Tag
      {...revealAttrs({ reveal, intro })}
      className={cn(
        "text-pixel-3d pb-[0.15em] pr-[0.15em]",
        uppercase && "uppercase",
        sizeClasses[size],
        className,
      )}
    >
      {children}
    </Tag>
  );
}
