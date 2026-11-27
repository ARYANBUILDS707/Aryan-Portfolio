import { getImageProps } from "next/image";
import homeScene from "@/public/images/home/home-scene.png";

/** 1×1 transparent GIF: below `xl` no scene source matches, so nothing loads. */
const EMPTY_IMAGE =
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
 * only matches from `xl` (1280px, where the desktop nav starts). Below that
 * the single 16:9 painting crowds the text column, and the portrait mobile
 * artwork is still to come, so the layer is hidden and the CSS sky remains.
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
    <div aria-hidden="true" className="home-scene hidden xl:block">
      <picture>
        <source
          media="(min-width: 1280px)"
          srcSet={desktopSrcSet}
          sizes="100vw"
        />
        <img {...img} src={EMPTY_IMAGE} alt="" className="home-scene__image" />
      </picture>
    </div>
  );
}
