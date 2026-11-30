import Image from "next/image";
import grassRight from "@/public/images/achievements/trophy-grass-right.png";
import trophy from "@/public/images/achievements/trophy-scene.png";
import { SceneAmbient } from "@/components/scene/SceneAmbient";

/*
 * Decorative trophy scene of the achievement card (ref 05-achievements.png):
 * the golden voxel trophy with its laurels, stone pedestal and grassy
 * platform, plus the small grass chunk in the card's bottom-right corner.
 * Both are transparent derivatives of the supplied mockup (docs/ASSETS.md,
 * scripts/extract-trophy-art.mjs): only the artwork, never its text or frame,
 * keyed against the card's navy so they sit straight on the card fill with no
 * rectangle. From lg they stand on the card's bottom edge (the trophy on the
 * left, the grass chunk on the right); below lg the trophy leads the card at
 * full width and the grass chunk is not used.
 */
export function AchievementTrophy() {
  return (
    <>
      <div
        aria-hidden="true"
        data-reveal="scale"
        className="achievement-trophy"
      >
        <Image
          src={trophy}
          alt=""
          sizes="(min-width: 1024px) 40vw, 640px"
          className="achievement-trophy__img"
        />
        {/* An occasional shimmer across the cup and a few sparkles. */}
        <SceneAmbient scene="trophy" maskSrc={trophy.src} />
      </div>
      <div aria-hidden="true" className="achievement-grass">
        <Image
          src={grassRight}
          alt=""
          sizes="170px"
          className="achievement-grass__img"
        />
      </div>
    </>
  );
}
