import { projectsSection } from "@/content/projects";
import { LandscapeFooter } from "@/components/ui/LandscapeFooter";
import { PixelHeading } from "@/components/ui/PixelHeading";
import { ProjectCard } from "./ProjectCard";

/*
 * Projects block of the continuous page (M4, references/03-projects.png).
 * Centred heading group (eyebrow 19u/0.3em, "Things I've Built" 44u mixed
 * case, subtitle 22u), then three independent cards: one row from xl, two
 * columns on tablets (the third centred), one column on phones. The shared
 * landscape sits behind the bottom, mirrored so it does not repeat About's.
 */
export function ProjectsSection() {
  const { eyebrow, heading, subtitle, projects } = projectsSection;
  return (
    <>
      {/* Experience follows, so the landscape dissolves at its bottom too. */}
      <LandscapeFooter mirror fadeBottom />
      <section
        aria-labelledby="projects-heading"
        data-reveal-group="projects"
        className="relative z-10 mx-auto w-full max-w-[calc(var(--u)*1436+2*var(--frame-pad-x))] px-[var(--frame-pad-x)] pt-[max(16px,calc(var(--u)*14))] pb-[12%] lg:pb-[max(32px,calc(var(--u)*90))]"
      >
        <div data-reveal="up" className="text-center">
          <p className="font-sans text-[max(14px,calc(var(--u)*19))] leading-none font-bold tracking-[0.3em] uppercase">
            {eyebrow}
          </p>
          <PixelHeading
            level={2}
            size="feature"
            uppercase={false}
            className="mt-[max(12px,calc(var(--u)*14))]"
          >
            <span id="projects-heading">{heading}</span>
          </PixelHeading>
          <p className="mx-auto mt-[max(8px,calc(var(--u)*8))] max-w-[40ch] font-sans text-[max(16px,calc(var(--u)*22))] leading-[1.3] text-cream sm:max-w-none">
            {subtitle}
          </p>
        </div>

        <ul
          data-reveal-group="cards"
          className="mt-[max(28px,calc(var(--u)*32))] flex flex-wrap justify-center gap-[max(24px,calc(var(--u)*35))]"
        >
          {projects.map((project) => (
            <li
              key={project.slug}
              data-reveal="up"
              className="project-card-slot"
            >
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
