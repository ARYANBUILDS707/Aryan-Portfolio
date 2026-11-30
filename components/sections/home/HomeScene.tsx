import { getImageProps } from "next/image";
import { DESKTOP_SCENE_QUERY } from "@/lib/scene";
import homeScene from "@/public/images/home/home-scene.png";
import { SceneAmbient } from "@/components/scene/SceneAmbient";

/** 1×1 transparent GIF: where no scene source matches, nothing loads. */
export const EMPTY_IMAGE =
  "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/*
 * Home full-scene illustration (docs/ASSETS.md §2a), decorative only.
 *
 * The painting is composed in the reference's full-window coordinates
 * (1672×941), so `.home-scene` extends past the frame border to the gutter
 * edges and the frame clips it: at 1672×941 every subject lands exactly where
 * the reference puts it.
 *
 * Art direction via <picture> (Next 16 `getImageProps`): the desktop source
 * only matches DESKTOP_SCENE_QUERY (1280px+, plus tablet landscape from
 * 1024px). Phones and tablet portrait get HomeScenePortrait instead and never
 * download this file.
 */
export function HomeScene() {
  const {
    props: { srcSet: desktopSrcSet, ...img },
  } = getImageProps({
    src: homeScene,
    alt: "",
    fill: true,
    sizes: "100vw",
    loading: "eager",
    fetchPriority: "high",
  });

  return (
    <div aria-hidden="true" className="home-scene env-fade hidden scene:block">
      <picture>
        <source
          media={DESKTOP_SCENE_QUERY}
          srcSet={desktopSrcSet}
          sizes="100vw"
        />
        <img {...img} src={EMPTY_IMAGE} alt="" className="home-scene__image" />
      </picture>
      {/* Waterfall highlights and cherry petals, on the painting's own box. */}
      <SceneAmbient scene="home" className="ambient--home-art" />
    </div>
  );
}
