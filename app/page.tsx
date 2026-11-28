import { PortfolioSection } from "@/components/layout/PortfolioSection";
import { SectionSeam } from "@/components/layout/SectionSeam";
import { AboutSection } from "@/components/sections/about/AboutSection";
import { HeroIntro } from "@/components/sections/home/HeroIntro";
import { HomeScene } from "@/components/sections/home/HomeScene";
import { HomeScenePortrait } from "@/components/sections/home/HomeScenePortrait";
import { AchievementsSection } from "@/components/sections/achievements/AchievementsSection";
import { ExperienceSection } from "@/components/sections/experience/ExperienceSection";
import { ProjectsSection } from "@/components/sections/projects/ProjectsSection";

/*
 * The continuous portfolio (docs/ARCHITECTURE.md): every primary section is a
 * block of this one page, in order, linked as /#<id>. Built so far: Home,
 * About, Projects, Experience and Achievements. Contact joins here in its
 * milestone (until then it keeps its route); no empty placeholders.
 * Between sections: a SectionSeam of open sky, while each section's
 * decorative art dissolves into the shared sky (`.env-fade`), so the page
 * reads as one continuous world (docs/DESIGN.md §6).
 */
export default function Home() {
  return (
    <>
      <PortfolioSection id="home" className="home-section">
        <HomeScene />
        <HeroIntro />
        <HomeScenePortrait />
      </PortfolioSection>
      <SectionSeam />
      <PortfolioSection id="about" className="about-section">
        <AboutSection />
      </PortfolioSection>
      <SectionSeam />
      <PortfolioSection id="projects" className="projects-section">
        <ProjectsSection />
      </PortfolioSection>
      <SectionSeam />
      <PortfolioSection id="experience" className="experience-section">
        <ExperienceSection />
      </PortfolioSection>
      <SectionSeam />
      <PortfolioSection id="achievements" className="achievements-section">
        <AchievementsSection />
      </PortfolioSection>
    </>
  );
}
