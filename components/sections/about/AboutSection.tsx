import { about } from "@/content/about";
import { LandscapeFooter } from "@/components/ui/LandscapeFooter";
import { AboutIntro } from "./AboutIntro";
import { TechStack } from "./TechStack";

/*
 * About & Tech Stack block of the continuous page (M3, references/02-about.png).
 * On desktop the block is viewport-sized below the sticky header
 * (`.about-section`); the landscape sits behind the content on its bottom
 * edge. Below lg the bottom padding (12% of the width, about a third of the
 * landscape's height) keeps the landscape's grassy foreground visible under
 * the tiles.
 */
export function AboutSection() {
  return (
    <>
      {/* Projects follows, so the landscape dissolves at its bottom too. */}
      <LandscapeFooter fadeBottom />
      <div className="relative z-10 mx-auto w-full max-w-[calc(var(--u)*1460+2*var(--frame-pad-x))] px-[var(--frame-pad-x)] pt-[max(16px,calc(var(--u)*18))] pb-[12%] lg:px-[max(32px,calc(var(--u)*77))] lg:pb-[calc(var(--u)*20)]">
        <AboutIntro />
        <TechStack heading={about.techHeading} items={about.featuredTech} />
      </div>
    </>
  );
}
