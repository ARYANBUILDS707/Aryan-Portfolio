import { getImageProps } from "next/image";
import { PORTRAIT_SCENE_QUERY } from "@/lib/scene";
import homeSceneMobile from "@/public/images/home/home-scene-mobile.png";
import { EMPTY_IMAGE } from "./HomeScene";
import { SceneAmbient } from "@/components/scene/SceneAmbient";

/*
 * Home portrait scene (docs/ASSETS.md §2a, home-scene-mobile.png, 1007×1562),
 * decorative only, for phones and tablet portrait. It sits in flow under the
 * hero, full frame width, and its plain-sky top slides up behind the end of
 * the hero (`.home-scene-portrait` in globals.css). `mt-auto` keeps it at the
 * bottom of the frame when the window is taller than the content.
 *
 * Its <picture> source only matches PORTRAIT_SCENE_QUERY, so desktop and
 * tablet-landscape windows (which show HomeScene) never download it.
 */
export function HomeScenePortrait() {
  const {
    props: { srcSet, ...img },
  } = getImageProps({
    src: homeSceneMobile,
    alt: "",
    fill: true,
    sizes: "100vw",
    loading: "eager",
  });

  return (
    <div aria-hidden="true" className="mt-auto shrink-0 scene:hidden">
      <div className="home-scene-portrait env-fade">
        <picture>
          <source media={PORTRAIT_SCENE_QUERY} srcSet={srcSet} sizes="100vw" />
          <img {...img} src={EMPTY_IMAGE} alt="" className="object-cover" />
        </picture>
        <SceneAmbient scene="homePortrait" />
      </div>
    </div>
  );
}
