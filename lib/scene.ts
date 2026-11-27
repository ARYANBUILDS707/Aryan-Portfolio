/*
 * Which Home scene a window gets (docs/DESIGN.md §6 Home). Keep these in sync
 * with the `scene` custom variant in app/globals.css.
 *
 * - Desktop scene (home-scene.png): every window from 1280px up (the approved,
 *   frozen desktop layout), plus tablet LANDSCAPE from 1024px up.
 * - Portrait scene (home-scene-mobile.png): everything else, i.e. phones
 *   and tablet portrait.
 *
 * The two queries are exact complements, so exactly one artwork is ever
 * requested.
 */
export const DESKTOP_SCENE_QUERY =
  "(min-width: 1280px), (min-width: 1024px) and (orientation: landscape)";

export const PORTRAIT_SCENE_QUERY =
  "(max-width: 1023.98px), (max-width: 1279.98px) and (orientation: portrait)";
