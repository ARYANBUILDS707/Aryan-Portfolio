import { HeroIntro } from "@/components/sections/home/HeroIntro";
import { HomeScene } from "@/components/sections/home/HomeScene";
import { HomeScenePortrait } from "@/components/sections/home/HomeScenePortrait";

// M2: desktop/tablet-landscape scene behind the hero; portrait scene under it
// on phones and tablet portrait (docs/DESIGN.md §6 Home).
export default function Home() {
  return (
    <>
      <HomeScene />
      <HeroIntro />
      <HomeScenePortrait />
    </>
  );
}
