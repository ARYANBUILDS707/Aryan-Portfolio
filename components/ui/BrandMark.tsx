import Link from "next/link";
import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/*
 * Pixel code-bracket icon "</>" on a 16×12 grid (≈3.75px per cell at the
 * reference size of 60×45). Each run is [x, y, width, height] in grid cells.
 */
type Cell = readonly [number, number, number, number];
const chevron = (mirror: boolean): Cell[] =>
  [3, 2, 1, 0, 1, 2, 3].map((x, i) => [mirror ? 14 - x : x, 3 + i, 2, 1]);
const BRACKET_CELLS: readonly Cell[] = [
  ...chevron(false), // "<"
  [9, 0, 2, 3], // "/"
  [8, 3, 2, 3],
  [7, 6, 2, 3],
  [6, 9, 2, 3],
  ...chevron(true), // ">"
];

const bracketPath = BRACKET_CELLS.map(
  ([x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}z`,
).join("");

export function BracketIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16.5 12.5"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {/* ink drop edge, then lime face */}
      <path
        d={bracketPath}
        transform="translate(0.5 0.5)"
        fill="var(--color-ink)"
      />
      <path d={bracketPath} fill="var(--color-lime)" />
    </svg>
  );
}

/** Press Start 2P is monospaced; tuck the "." in so it reads ARYAN.DEV. */
function Wordmark({ text }: { text: string }) {
  const [head, tail] = text.split(".");
  if (tail === undefined) return <>{text}</>;
  return (
    <>
      {head}
      <span className="-mx-[0.3em]">.</span>
      {tail}
    </>
  );
}

interface BrandMarkProps {
  className?: string;
  /** Use the compact size inside the mobile menu. */
  compact?: boolean;
}

export function BrandMark({ className, compact = false }: BrandMarkProps) {
  return (
    <Link
      href="/#home"
      aria-label={`${site.brand}, home`}
      className={cn(
        "inline-flex shrink-0 items-center gap-[max(8px,calc(var(--u)*18))]",
        className,
      )}
    >
      <BracketIcon
        className={cn(
          "h-auto",
          compact ? "w-9" : "w-[max(36px,calc(var(--u)*60))]",
        )}
      />
      <span
        className={cn(
          "text-pixel-3d whitespace-nowrap pb-[0.15em]",
          compact ? "text-[15px]" : "text-[max(15px,calc(var(--u)*26))]",
        )}
      >
        <Wordmark text={site.brand} />
      </span>
    </Link>
  );
}
