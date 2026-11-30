import Image from "next/image";
import scene from "@/public/images/experience/experience-scene.png";
import { SceneAmbient } from "@/components/scene/SceneAmbient";

/*
 * Decorative Experience scene (experience-scene.png, 1122×1402): the
 * developer under the lantern on a grassy cliff. It must never read as a
 * rectangular panel, so it has no box of its own (`.experience-scene`):
 * - lg+: pinned to the section's bottom-left at the section's full height;
 *   its sky dissolves at the top and its own mountains and forest dissolve to
 *   the right, leaving lantern, avatar and cliff in front of the shared
 *   landscape.
 * - Below lg: in flow after the card at full width, its sky dissolving at the
 *   top (its own forest is the ground there).
 * Its bottom dissolves into the page sky too (`.env-fade`), since the
 * Achievements section follows Experience (M6).
 */
export function ExperienceScene() {
  return (
    <div aria-hidden="true" className="experience-scene env-fade">
      <Image
        src={scene}
        alt=""
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="experience-scene__img"
      />
      {/* The lantern's warm glow and a few rising embers. */}
      <SceneAmbient scene="lantern" />
    </div>
  );
}
