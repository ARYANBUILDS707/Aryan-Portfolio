import type { CSSProperties } from "react";
import { cn } from "@/lib/cn";
import { AMBIENT_SCENES, type ArtRect, type SceneKey } from "./ambientScenes";

/** Inline custom properties (artwork-relative numbers, never colours). */
function vars(values: Record<string, string | number>): CSSProperties {
  return values as CSSProperties;
}

const rectVars = ({ x, y, w, h }: ArtRect) => ({
  "--x": `${x}%`,
  "--y": `${y}%`,
  "--w": `${w}%`,
  "--h": `${h}%`,
});

/** Falling-water highlight dashes, one tile (drawn twice for a seamless loop). */
const DASHES: ReadonlyArray<readonly [number, number, number]> = [
  [1, 4, 9],
  [5, 18, 12],
  [8, 9, 7],
  [3, 33, 10],
  [6.5, 44, 13],
  [0.5, 58, 8],
  [4.5, 66, 11],
  [8, 76, 9],
  [2, 86, 10],
];

function StreamTile() {
  return (
    <svg
      viewBox="0 0 10 100"
      preserveAspectRatio="none"
      shapeRendering="crispEdges"
      className="ambient-stream__tile"
    >
      {DASHES.map(([x, y, h]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1.5" height={h} />
      ))}
    </svg>
  );
}

interface SceneAmbientProps {
  scene: SceneKey;
  /**
   * The layer fills its positioned parent, which must be exactly the
   * painting's box; pass a class to position it otherwise (Home desktop).
   */
  className?: string;
  /** Optional mask image (the painting itself) for the shimmer sweep. */
  maskSrc?: string;
}

/*
 * One decorative ambient layer over a painting (M8.3): glows, waterfall
 * streams, particles, sparkles, a shimmer sweep and the portal swirl, all
 * from AMBIENT_SCENES. aria-hidden and pointer-events: none; displayed only
 * when ambient motion is on (lib/ambient.ts), running only while on screen.
 */
export function SceneAmbient({ scene, className, maskSrc }: SceneAmbientProps) {
  const spec = AMBIENT_SCENES[scene];
  return (
    <div
      aria-hidden="true"
      data-ambient-scene={scene}
      className={cn("ambient", className)}
    >
      {spec.glows?.map((g, i) => (
        <span
          key={`g${i}`}
          className={cn(
            "ambient-glow",
            `ambient-glow--${g.tone}`,
            `ambient-glow--${g.mode}`,
          )}
          style={vars({ ...rectVars(g), "--delay": `${g.delay ?? 0}s` })}
        />
      ))}

      {spec.swirl ? (
        <span className="ambient-swirl" style={vars(rectVars(spec.swirl))}>
          <span className="ambient-swirl__energy" />
        </span>
      ) : null}

      {spec.streams?.map((s, i) => (
        <span
          key={`s${i}`}
          className="ambient-stream"
          style={vars({ ...rectVars(s), "--delay": `${-i * 0.55}s` })}
        >
          <span className="ambient-stream__flow">
            <StreamTile />
            <StreamTile />
          </span>
        </span>
      ))}

      {spec.particles?.map((group) =>
        group.items.map((p, i) => (
          <span
            key={`${group.kind}${i}`}
            className={cn(
              "ambient-particle",
              `ambient-particle--${group.kind}`,
              p.desktopOnly && "ambient-particle--desktop",
            )}
            style={vars({
              "--x": `${p.x}%`,
              "--y": `${p.y}%`,
              "--dx": `${p.dx}cqw`,
              "--dy": `${p.dy}cqh`,
              "--size": `${p.size}cqw`,
              "--dur": `${p.duration}s`,
              "--delay": `${p.delay}s`,
            })}
          />
        )),
      )}

      {spec.sparkles?.map((s, i) => (
        <span
          key={`k${i}`}
          className="ambient-sparkle"
          style={vars({
            "--x": `${s.x}%`,
            "--y": `${s.y}%`,
            "--size": `${s.size}cqw`,
            "--delay": `${s.delay}s`,
          })}
        />
      ))}

      {spec.sweep ? (
        <span
          className="ambient-sweep"
          style={vars(
            maskSrc
              ? { ...rectVars(spec.sweep), "--mask": `url("${maskSrc}")` }
              : rectVars(spec.sweep),
          )}
        >
          <span className="ambient-sweep__clip">
            <span className="ambient-sweep__band" />
          </span>
        </span>
      ) : null}
    </div>
  );
}
