import { HeroIntro } from "@/components/sections/home/HeroIntro";
import { HomeScene } from "@/components/sections/home/HomeScene";

// M2: full-scene artwork (desktop) behind the hero text column.
export default function Home() {
  return (
    <>
      <HomeScene />
      <HeroIntro />
    </>
  );
}
