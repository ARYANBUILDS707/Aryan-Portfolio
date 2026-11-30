import Image from "next/image";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/content/types";
import { PixelButton } from "@/components/ui/PixelButton";
import { PixelHeading } from "@/components/ui/PixelHeading";
import { ProjectCategory } from "./ProjectCategory";
import { ProjectDetails } from "./ProjectDetails";
import { projectArt } from "./projectArt";
import { SceneAmbient } from "@/components/scene/SceneAmbient";

interface ProjectCardProps {
  project: Project;
}

/*
 * One independent project card (ref 03-projects.png, 1672px: ~455u wide):
 * 3u cream border, 28u radius, dark-blue body; the illustration fills the top
 * at 16:9 (no distortion); pixel title (34u, mixed case); outlined category;
 * centred description; View Project + GitHub pinned to the bottom so every
 * card in a row lines up.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      aria-labelledby={`project-${project.slug}`}
      className="project-card flex h-full w-full flex-col"
    >
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={projectArt[project.slug]}
          alt={project.imageAlt}
          fill
          sizes="(min-width: 1280px) 28vw, (min-width: 768px) 46vw, 92vw"
          className="project-card__art object-cover"
        />
        {/* Localised light: shield, doorway and lanterns, shopfront. */}
        <SceneAmbient scene={project.slug} />
      </div>

      <div className="flex flex-1 flex-col items-center px-[max(16px,calc(var(--u)*26))] pt-[max(14px,calc(var(--u)*18))] pb-[max(18px,calc(var(--u)*26))] text-center">
        <PixelHeading
          level={3}
          size="section"
          uppercase={false}
          className="max-w-full"
        >
          <span id={`project-${project.slug}`}>{project.name}</span>
        </PixelHeading>
        <ProjectCategory
          icon={project.icon}
          label={project.category}
          className="project-category--outlined mt-[max(10px,calc(var(--u)*12))]"
        />
        <p className="mt-[max(12px,calc(var(--u)*14))] max-w-[34ch] font-sans text-[max(15px,calc(var(--u)*19))] leading-[1.38] text-cream">
          {project.description}
        </p>

        <div className="mt-auto flex flex-wrap items-center justify-center gap-[max(10px,calc(var(--u)*18))] pt-[max(16px,calc(var(--u)*22))]">
          <ProjectDetails project={project} />
          <PixelButton
            href={project.github}
            variant="secondary"
            size="sm"
            newTab
            accessibleName={`${project.name} on GitHub${
              project.teamRepository ? " (team repository)" : ""
            }`}
            iconStart={<FaGithub aria-hidden="true" className="size-[1.2em]" />}
          >
            GitHub
          </PixelButton>
        </div>
      </div>
    </article>
  );
}
