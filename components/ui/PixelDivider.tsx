import { cn } from "@/lib/cn";
import { revealAttrs, type RevealProps } from "@/lib/reveal";

/*
 * Ornamental rule from the reference: two thin cream lines with a pixel
 * four-petal ornament on an 11×11 grid and a navy centre dot.
 * Each run is [x, y, width, height] in grid cells.
 */
const ORNAMENT_CELLS: ReadonlyArray<readonly [number, number, number, number]> =
  [
    // top petal
    [4, 0, 3, 1],
    [3, 1, 5, 2],
    [4, 3, 3, 1],
    // bottom petal
    [4, 7, 3, 1],
    [3, 8, 5, 2],
    [4, 10, 3, 1],
    // left petal
    [0, 4, 1, 3],
    [1, 3, 2, 5],
    [3, 4, 1, 3],
    // right petal
    [7, 4, 1, 3],
    [8, 3, 2, 5],
    [10, 4, 1, 3],
    // centre
    [4, 4, 3, 3],
  ];

const ornamentPath = ORNAMENT_CELLS.map(
  ([x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}z`,
).join("");

/** The four-petal pixel ornament on its own (decorative). */
export function PixelOrnament({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 11 11"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={cn("text-cream", className)}
    >
      <path d={ornamentPath} fill="currentColor" />
      <rect x="5" y="5" width="1" height="1" fill="var(--color-scene-mid)" />
    </svg>
  );
}

interface PixelDividerProps extends RevealProps {
  className?: string;
}

export function PixelDivider({ className, reveal, intro }: PixelDividerProps) {
  return (
    <div
      {...revealAttrs({ reveal, intro })}
      aria-hidden="true"
      className={cn(
        "flex items-center gap-[max(14px,calc(var(--u)*26))]",
        className,
      )}
    >
      <span className="h-[2px] flex-1 bg-cream/90" />
      <svg
        viewBox="0 0 11 11"
        shapeRendering="crispEdges"
        className="w-[max(16px,calc(var(--u)*26))] text-cream"
      >
        <path d={ornamentPath} fill="currentColor" />
        <rect x="5" y="5" width="1" height="1" fill="var(--color-scene-mid)" />
      </svg>
      <span className="h-[2px] flex-1 bg-cream/90" />
    </div>
  );
}
