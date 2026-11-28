import { site } from "@/content/site";
import { cn } from "@/lib/cn";

/*
 * Pixel grass tuft (ref: a small lime sprout either side of the credit) on a
 * 9×7 grid, original, drawn from the lime tokens. Runs are [x, y, w, h].
 */
const BLADES: ReadonlyArray<readonly [number, number, number, number]> = [
  [4, 0, 1, 5],
  [1, 2, 1, 2],
  [7, 1, 1, 3],
  [2, 3, 1, 2],
  [6, 3, 1, 2],
  [3, 4, 1, 1],
  [5, 4, 1, 1],
];
const BASE: ReadonlyArray<readonly [number, number, number, number]> = [
  [0, 5, 9, 2],
];

function GrassTuft({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 9 7"
      shapeRendering="crispEdges"
      className={cn("site-footer__tuft", className)}
    >
      {BLADES.map(([x, y, w, h]) => (
        <rect
          key={`b${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height={h}
          className="fill-lime"
        />
      ))}
      {BASE.map(([x, y, w, h]) => (
        <rect
          key={`g${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height={h}
          className="fill-lime-shade"
        />
      ))}
    </svg>
  );
}

/*
 * Site footer (the page's `contentinfo` landmark, after <main>): the credit
 * line and the motto, centred. No links (the header has them) and no frame
 * of its own. On the continuous page it sits in the Contact landscape, which
 * reaches down under it to the frame's rounded bottom; a soft, edgeless dark
 * pool behind the text (`.site-footer::before`) keeps cream text readable
 * over the grass. Its height is the --footer-h token, which Contact uses to
 * fit itself and the footer into one viewport on desktop.
 */
export function SiteFooter() {
  const { credit, motto } = site.footer;
  return (
    <footer data-reveal="fade" className="site-footer">
      <p className="site-footer__credit">
        <GrassTuft />
        <span>{credit}</span>
        <GrassTuft className="-scale-x-100" />
      </p>
      <p className="site-footer__motto">{motto}</p>
    </footer>
  );
}
