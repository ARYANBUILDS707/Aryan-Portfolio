import type { StaticImageData } from "next/image";
import type { Project } from "@/content/types";
import digivault from "@/public/images/projects/digivault.png";
import kavach from "@/public/images/projects/kavach.png";
import paysetu from "@/public/images/projects/paysetu.png";

/** Project illustrations (docs/ASSETS.md), 1672×941 each, keyed by slug. */
export const projectArt: Record<Project["slug"], StaticImageData> = {
  kavach,
  digivault,
  paysetu,
};
