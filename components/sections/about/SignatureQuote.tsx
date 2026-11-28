/*
 * Pixel quotation marks (ref "66 … 99" in lime) on a 9×6 grid: each mark is a
 * 4×3 block with a tail that curls up (opening) or down (closing).
 * Runs are [x, y, width, height].
 */
type Run = readonly [number, number, number, number];
const OPEN: readonly Run[] = [
  [2, 0, 2, 1],
  [1, 1, 2, 1],
  [0, 2, 2, 1],
  [0, 3, 4, 3],
  [7, 0, 2, 1],
  [6, 1, 2, 1],
  [5, 2, 2, 1],
  [5, 3, 4, 3],
];
const CLOSE: readonly Run[] = [
  [0, 0, 4, 3],
  [2, 3, 2, 1],
  [1, 4, 2, 1],
  [0, 5, 2, 1],
  [5, 0, 4, 3],
  [7, 3, 2, 1],
  [6, 4, 2, 1],
  [5, 5, 2, 1],
];
const path = (runs: readonly Run[]) =>
  runs.map(([x, y, w, h]) => `M${x} ${y}h${w}v${h}h-${w}z`).join("");

function Mark({ runs }: { runs: readonly Run[] }) {
  return (
    <svg
      viewBox="0 0 9 6"
      shapeRendering="crispEdges"
      aria-hidden="true"
      focusable="false"
      className="w-[max(16px,calc(var(--u)*32))] shrink-0 text-lime"
    >
      <path d={path(runs)} fill="currentColor" />
    </svg>
  );
}

/**
 * About signature line in an outlined lime pixel frame (ref 02-about.png).
 * Full width on phones (two balanced lines), shrink-to-fit from sm up.
 */
export function SignatureQuote({ text }: { text: string }) {
  return (
    <blockquote
      data-reveal="fade"
      className="signature-quote mt-[max(20px,calc(var(--u)*26))] flex w-full items-center gap-[max(10px,calc(var(--u)*24))] px-[max(14px,calc(var(--u)*24))] py-[max(12px,calc(var(--u)*18))] sm:inline-flex sm:w-auto"
    >
      <Mark runs={OPEN} />
      <p className="flex-1 font-pixel text-[max(10px,calc(var(--u)*15))] leading-[1.7] text-balance text-cream sm:text-[max(11px,calc(var(--u)*15))]">
        {text}
      </p>
      <Mark runs={CLOSE} />
    </blockquote>
  );
}
