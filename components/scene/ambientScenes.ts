/*
 * Ambient effects per painting (M8.3), in ARTWORK-RELATIVE coordinates: every
 * rect is a percentage of the painting it sits on (x/y from its top-left,
 * w/h of its size), measured on the production assets (grid overlays and
 * pixel classification of water, purple energy and light). Movement is in
 * container units of the painting (cqw/cqh). So each effect stays on its
 * painted object at every window size, as long as the layer box is the
 * painting's own box (SceneAmbient's contract).
 *
 * `desktopOnly` items are dropped below md, so phones animate fewer
 * elements. Counts here are the particle limits.
 */

/** A rectangle in percent of the painting. */
export interface ArtRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type GlowTone = "warm" | "cyan" | "purple" | "gold";

export interface GlowSpec extends ArtRect {
  tone: GlowTone;
  /** flicker: irregular firelight; breathe: slow swell. */
  mode: "flicker" | "breathe";
  /** Seconds into the loop, so neighbouring lights never pulse in step. */
  delay?: number;
}

export interface ParticleSpec {
  /** Start point, percent of the painting. */
  x: number;
  y: number;
  /** Travel over one loop, in container units (cqw / cqh); dy < 0 rises. */
  dx: number;
  dy: number;
  /** Size in cqw. */
  size: number;
  duration: number;
  delay: number;
  desktopOnly?: boolean;
}

export interface ParticleGroupSpec {
  kind: "petal" | "ember" | "mote" | "spark";
  items: readonly ParticleSpec[];
}

export interface SparkleSpec {
  x: number;
  y: number;
  size: number;
  delay: number;
}

export interface SceneSpec {
  glows?: readonly GlowSpec[];
  /** Waterfall highlight streams, clipped to each fall. */
  streams?: readonly ArtRect[];
  particles?: readonly ParticleGroupSpec[];
  sparkles?: readonly SparkleSpec[];
  /** A light sweep clipped to this rect and masked by the painting's alpha. */
  sweep?: ArtRect;
  /** Portal energy: a slow swirl clipped to this rect. */
  swirl?: ArtRect;
}

export type SceneKey =
  | "home"
  | "homePortrait"
  | "cabin"
  | "kavach"
  | "digivault"
  | "paysetu"
  | "lantern"
  | "trophy"
  | "crown"
  | "portal";

export const AMBIENT_SCENES: Record<SceneKey, SceneSpec> = {
  /* home-scene.png 1672×941: waterfalls measured at x 55.1–57.4% / y 47.1–82.3%
     and x 64.5–65.7% / y 46.6–67.4%; cherry canopy x 72–100%, y 0–27%. */
  home: {
    streams: [
      { x: 55.1, y: 47.4, w: 2.3, h: 34.6 },
      { x: 64.5, y: 47, w: 1.25, h: 20 },
    ],
    particles: [
      {
        kind: "petal",
        items: [
          { x: 79, y: 22, dx: -7, dy: 30, size: 0.5, duration: 13, delay: 0 },
          { x: 86, y: 25, dx: -9, dy: 34, size: 0.42, duration: 15, delay: -5 },
          { x: 92, y: 20, dx: -6, dy: 36, size: 0.5, duration: 12, delay: -9 },
          {
            x: 96,
            y: 26,
            dx: -10,
            dy: 31,
            size: 0.4,
            duration: 16,
            delay: -2,
            desktopOnly: true,
          },
          {
            x: 83,
            y: 18,
            dx: -5,
            dy: 38,
            size: 0.46,
            duration: 14,
            delay: -11,
            desktopOnly: true,
          },
        ],
      },
    ],
  },
  /* home-scene-mobile.png 1007×1562: waterfalls x 39.3–42.6% / y 51.7–77.6%
     and x 53.6–55.6% / y 51.7–69.3%; canopy x 55–100%, y 19–41%. */
  homePortrait: {
    streams: [
      { x: 39.4, y: 52, w: 3.2, h: 25.4 },
      { x: 53.7, y: 52, w: 1.8, h: 17 },
    ],
    particles: [
      {
        kind: "petal",
        items: [
          { x: 74, y: 39, dx: -9, dy: 18, size: 1.1, duration: 13, delay: 0 },
          {
            x: 88,
            y: 41,
            dx: -11,
            dy: 20,
            size: 0.95,
            duration: 15,
            delay: -7,
          },
          { x: 96, y: 37, dx: -8, dy: 22, size: 1, duration: 14, delay: -11 },
        ],
      },
    ],
  },
  /* about-cabin.png 1672×941: lit windows and the two wall lanterns. */
  cabin: {
    glows: [
      {
        x: 29.2,
        y: 45.5,
        w: 6,
        h: 16,
        tone: "warm",
        mode: "flicker",
        delay: 0,
      },
      {
        x: 48.2,
        y: 44.5,
        w: 8.6,
        h: 14,
        tone: "warm",
        mode: "flicker",
        delay: -1.4,
      },
      {
        x: 66.8,
        y: 46.5,
        w: 5.5,
        h: 15,
        tone: "warm",
        mode: "flicker",
        delay: -2.6,
      },
      {
        x: 40.6,
        y: 44,
        w: 5.4,
        h: 13,
        tone: "warm",
        mode: "flicker",
        delay: -0.7,
      },
      {
        x: 58.4,
        y: 44,
        w: 5.6,
        h: 13,
        tone: "warm",
        mode: "flicker",
        delay: -2,
      },
    ],
  },
  /* kavach.png: the cyan shield and padlock (x 46.5–65.5%, y 34–75%). */
  kavach: {
    glows: [
      { x: 45, y: 31, w: 22, h: 47, tone: "cyan", mode: "breathe", delay: 0 },
    ],
  },
  /* digivault.png: the lit doorway and the two lanterns. */
  digivault: {
    glows: [
      { x: 47, y: 48.5, w: 11, h: 24, tone: "warm", mode: "flicker", delay: 0 },
      {
        x: 30.6,
        y: 56.5,
        w: 6.4,
        h: 11,
        tone: "warm",
        mode: "flicker",
        delay: -1.2,
      },
      {
        x: 73.6,
        y: 56.5,
        w: 6.4,
        h: 11,
        tone: "warm",
        mode: "flicker",
        delay: -2.3,
      },
    ],
  },
  /* paysetu.png: the three lit shopfront panes. */
  paysetu: {
    glows: [
      { x: 34.5, y: 51, w: 10, h: 17, tone: "warm", mode: "flicker", delay: 0 },
      {
        x: 46.5,
        y: 51,
        w: 8.2,
        h: 19,
        tone: "warm",
        mode: "flicker",
        delay: -1.6,
      },
      {
        x: 57.6,
        y: 51,
        w: 11,
        h: 17,
        tone: "warm",
        mode: "flicker",
        delay: -2.9,
      },
    ],
  },
  /* experience-scene.png 1122×1402: the hanging lantern (x 25–35%, y 32–42%). */
  lantern: {
    glows: [
      { x: 21, y: 29, w: 18, h: 16, tone: "warm", mode: "flicker", delay: 0 },
    ],
    particles: [
      {
        kind: "ember",
        items: [
          { x: 29, y: 40, dx: 2, dy: -9, size: 0.7, duration: 6.5, delay: 0 },
          {
            x: 31.5,
            y: 41,
            dx: -1.5,
            dy: -11,
            size: 0.55,
            duration: 7.5,
            delay: -3,
          },
          {
            x: 28,
            y: 39,
            dx: 3,
            dy: -10,
            size: 0.5,
            duration: 8,
            delay: -5.2,
            desktopOnly: true,
          },
        ],
      },
    ],
  },
  /* trophy-scene.png 619×423: the cup (x 26–55%, y 15–41%). */
  trophy: {
    sweep: { x: 25, y: 14, w: 31, h: 28 },
    sparkles: [
      { x: 20, y: 20, size: 3.2, delay: 0 },
      { x: 61, y: 13, size: 2.6, delay: -2.4 },
      { x: 64, y: 44, size: 2.2, delay: -4.8 },
    ],
  },
  /* AwardRibbon's crown: x 42.9–57.1%, y 0–31% of the ribbon. */
  crown: {
    glows: [
      { x: 38, y: -12, w: 24, h: 52, tone: "gold", mode: "breathe", delay: 0 },
    ],
  },
  /* contact-portal-scene.png 770×753: purple energy measured at x 39.4–57.0%,
     y 49.5–75.6%; frame lanterns at about (32%, 56%) and (69.5%, 59%). */
  portal: {
    swirl: { x: 39.4, y: 49.5, w: 17.6, h: 26.1 },
    glows: [
      {
        x: 33,
        y: 43,
        w: 30.5,
        h: 40,
        tone: "purple",
        mode: "breathe",
        delay: 0,
      },
      {
        x: 28.4,
        y: 50.5,
        w: 7.6,
        h: 11.5,
        tone: "warm",
        mode: "flicker",
        delay: -0.8,
      },
      {
        x: 66,
        y: 54,
        w: 7.6,
        h: 11.5,
        tone: "warm",
        mode: "flicker",
        delay: -2.1,
      },
    ],
    particles: [
      {
        kind: "spark",
        items: [
          { x: 42, y: 74, dx: -1.5, dy: -20, size: 0.8, duration: 6, delay: 0 },
          {
            x: 47,
            y: 72,
            dx: 1,
            dy: -24,
            size: 0.65,
            duration: 7,
            delay: -2.2,
          },
          {
            x: 52,
            y: 75,
            dx: 1.8,
            dy: -19,
            size: 0.75,
            duration: 6.4,
            delay: -4.1,
          },
          {
            x: 55.5,
            y: 70,
            dx: 2.5,
            dy: -16,
            size: 0.6,
            duration: 5.6,
            delay: -1.3,
          },
          {
            x: 44.5,
            y: 66,
            dx: -2.4,
            dy: -15,
            size: 0.55,
            duration: 5.2,
            delay: -3.4,
            desktopOnly: true,
          },
          {
            x: 50,
            y: 64,
            dx: 0.5,
            dy: -18,
            size: 0.7,
            duration: 6.8,
            delay: -5.3,
            desktopOnly: true,
          },
          {
            x: 58.5,
            y: 62,
            dx: 3,
            dy: -12,
            size: 0.5,
            duration: 5.8,
            delay: -0.6,
            desktopOnly: true,
          },
          {
            x: 38.5,
            y: 60,
            dx: -3,
            dy: -13,
            size: 0.5,
            duration: 6.2,
            delay: -4.6,
            desktopOnly: true,
          },
        ],
      },
    ],
  },
};
