import Image from "next/image";
import portal from "@/public/images/contact/contact-portal-scene.png";
import { SceneAmbient } from "@/components/scene/SceneAmbient";

/*
 * Decorative Contact scene: the stone portal with purple energy, lanterns,
 * vines and the </> sign on its grassy cliff, with the tree at the frame
 * edge. It is a transparent derivative of the supplied mockup
 * (scripts/extract-contact-portal.mjs, docs/ASSETS.md): the mockup's own sky,
 * mountains and every piece of its UI are removed, so the shared page sky and
 * landscape show around it and it never reads as a rectangular panel.
 * The crop's remaining straight edges dissolve (`.contact-scene__img` masks):
 * the canopy's top, the cliff's right end and its bottom, which melts into
 * the landscape.
 * - lg+: pinned to the section's bottom-left, beside the contact cards.
 * - Below lg: in flow after the cards and buttons at full frame width.
 */
export function ContactScene() {
  return (
    <div aria-hidden="true" data-reveal="fade" className="contact-scene">
      <Image
        src={portal}
        alt=""
        sizes="(min-width: 1024px) 46vw, 100vw"
        className="contact-scene__img"
      />
      {/* The portal comes alive: swirling energy, its halo, rising sparks
          and the frame lanterns' flicker, all within the portal area. */}
      <SceneAmbient scene="portal" />
    </div>
  );
}
