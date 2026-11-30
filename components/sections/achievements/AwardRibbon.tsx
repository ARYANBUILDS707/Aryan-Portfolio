import type { ReactNode } from "react";
import { SceneAmbient } from "@/components/scene/SceneAmbient";

/** Four-point sparkle centred on 0,0 (radius 5 before scaling). */
const SPARKLE =
  "M0 -5 C0.6 -1.6 1.6 -0.6 5 0 C1.6 0.6 0.6 1.6 0 5 C-0.6 1.6 -1.6 0.6 -5 0 C-1.6 -0.6 -0.6 -1.6 0 -5Z";

/** [cx, cy, scale] in viewBox units (ref 05-achievements.png, measured). */
const SPARKLES: ReadonlyArray<readonly [number, number, number]> = [
  [-7.5, 19, 1],
  [-1.5, 27, 0.55],
  [105.5, 18.5, 1],
  [100, 26.5, 0.55],
];

interface AwardRibbonProps {
  /** The placement, as real text on the ribbon. */
  children: ReactNode;
  className?: string;
}

/*
 * Golden first-place ribbon (ref 05-achievements.png): a swallow-tailed band
 * with a crown on top and a sparkle pair on each side. The artwork is one
 * decorative inline SVG drawn in the shared gold tokens (original pixel-style
 * shapes, not a crop of the mockup); the placement is real, selectable text
 * set over the band. The text size follows the ribbon's own width (container
 * query units), so it always fits the band. Sparkles are static.
 */
export function AwardRibbon({ children, className }: AwardRibbonProps) {
  return (
    <div className={`award-ribbon ${className ?? ""}`}>
      <svg
        aria-hidden="true"
        focusable="false"
        viewBox="-13 0 126 40"
        className="award-ribbon__art"
      >
        {/* Crown */}
        <g transform="translate(41 0)">
          <path
            d="M1 12.5V4l4.6 3.6L9 0.8l3.4 6.8L17 4v8.5z"
            className="fill-gold stroke-gold-deep"
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          <rect
            x="1"
            y="9.6"
            width="16"
            height="2.9"
            className="fill-gold-shade"
          />
          <rect
            x="1"
            y="9.6"
            width="16"
            height="0.9"
            className="fill-gold-light"
          />
          <circle cx="9" cy="1.2" r="0.9" className="fill-gold-light" />
          <circle cx="1.3" cy="4.2" r="0.8" className="fill-gold-light" />
          <circle cx="16.7" cy="4.2" r="0.8" className="fill-gold-light" />
        </g>
        {/* Tails, then the band over them */}
        <polygon
          points="0,18 14,18 14,35 0,35 4.5,26.5"
          className="fill-gold-shade stroke-gold-deep"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
        <polygon
          points="86,18 100,18 95.5,26.5 100,35 86,35"
          className="fill-gold-shade stroke-gold-deep"
          strokeWidth="0.6"
          strokeLinejoin="round"
        />
        <polygon points="9,32 14,32 14,36" className="fill-gold-deep" />
        <polygon points="91,32 86,32 86,36" className="fill-gold-deep" />
        <rect
          x="9"
          y="11"
          width="82"
          height="21"
          className="fill-gold stroke-gold-deep"
          strokeWidth="0.7"
        />
        <rect
          x="9"
          y="11"
          width="82"
          height="2.4"
          className="fill-gold-light"
        />
        <rect
          x="9"
          y="29.6"
          width="82"
          height="2.4"
          className="fill-gold-shade"
        />
        {/* Sparkles */}
        <g className="award-ribbon__sparkles">
          {SPARKLES.map(([cx, cy, s]) => (
            <path
              key={`${cx}-${cy}`}
              d={SPARKLE}
              transform={`translate(${cx} ${cy}) scale(${s})`}
              className="fill-gold-light"
            />
          ))}
        </g>
      </svg>
      <p className="award-ribbon__label">{children}</p>
      {/* A soft glow swelling around the crown. */}
      <SceneAmbient scene="crown" className="ambient--unclipped" />
    </div>
  );
}
