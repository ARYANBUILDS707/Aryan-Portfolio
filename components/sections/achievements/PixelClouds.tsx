/*
 * Decorative pixel clouds beside the heading (ref 05-achievements.png: two
 * large and one small, white with a periwinkle underside). Original voxel
 * shapes in the cloud tokens, drawn as stepped rectangles; static, desktop
 * only (below lg the heading fills the width). Positioned as a layer behind
 * the section content.
 */
const WHITE: ReadonlyArray<readonly [number, number, number, number]> = [
  [22, 0, 8, 2],
  [18, 2, 16, 2],
  [14, 4, 24, 2],
  [40, 4, 6, 2],
  [10, 6, 38, 2],
  [6, 8, 48, 2],
  [2, 10, 58, 2],
];
const SHADE: ReadonlyArray<readonly [number, number, number, number]> = [
  [0, 12, 64, 2],
  [4, 14, 54, 2],
  [12, 16, 30, 2],
];

function PixelCloud({ className }: { className: string }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 64 18"
      shapeRendering="crispEdges"
      className={className}
    >
      {WHITE.map(([x, y, w, h]) => (
        <rect
          key={`w${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height={h}
          className="fill-cloud"
        />
      ))}
      {SHADE.map(([x, y, w, h]) => (
        <rect
          key={`s${x}-${y}`}
          x={x}
          y={y}
          width={w}
          height={h}
          className="fill-cloud-shade"
        />
      ))}
    </svg>
  );
}

export function PixelClouds() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 hidden lg:block"
    >
      <PixelCloud className="absolute top-[calc(var(--u)*76)] left-[3.4%] w-[calc(var(--u)*250)]" />
      <PixelCloud className="absolute top-[calc(var(--u)*68)] right-[3%] w-[calc(var(--u)*280)]" />
      <PixelCloud className="absolute top-[calc(var(--u)*226)] right-[0.4%] w-[calc(var(--u)*140)]" />
    </div>
  );
}
