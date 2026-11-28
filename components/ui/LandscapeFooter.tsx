import Image from "next/image";
import landscape from "@/public/images/shared/landscape-footer.png";
import { cn } from "@/lib/cn";

interface LandscapeFooterProps {
  /**
   * Dissolve the bottom too (`.env-fade`, --seam-fade): for a section that
   * another section follows, so its grassy foreground never meets the next
   * section with a hard edge.
   */
  fadeBottom?: boolean;
  /** Mirror horizontally, so a second use on the page is not a repeat. */
  mirror?: boolean;
  /**
   * Wider, right-anchored crop (the central mountain slides left, under a
   * section's own foreground art), for a third use on the page.
   */
  wide?: boolean;
  /**
   * Reach down under the site footer (--footer-h) to the frame's rounded
   * bottom, so the footer sits in this landscape: for the last section only.
   */
  underFooter?: boolean;
  className?: string;
}

/*
 * Decorative lower environment for inner pages (docs/ASSETS.md,
 * landscape-footer.png, 2172×724): snowy mountains, forest, clouds and a
 * grassy foreground. Place it as the first child of a `relative` page wrapper
 * that fills <main>: it spans the full frame width at its own aspect ratio,
 * sits on the frame's bottom edge (the frame clips the corners) and its sky
 * fades into the page gradient over the top 40% (`.env-fade`, length set in
 * `.landscape-footer img`), so it never reads as a separate banner. Page content must be
 * `relative z-10` to sit above it. Not used on Home.
 */
export function LandscapeFooter({
  fadeBottom = false,
  mirror = false,
  wide = false,
  underFooter = false,
  className,
}: LandscapeFooterProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        // Bottom offset in CSS (.landscape-footer), so a modifier can move it.
        "landscape-footer pointer-events-none absolute inset-x-0 z-0",
        fadeBottom && "landscape-footer--fade-bottom",
        mirror && "landscape-footer--mirror",
        wide && "landscape-footer--wide",
        underFooter && "landscape-footer--under-footer",
        className,
      )}
    >
      <Image
        src={landscape}
        alt=""
        sizes="100vw"
        className="env-fade h-auto w-full"
      />
    </div>
  );
}
