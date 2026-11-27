"use client";

import { ArrowRight, X } from "lucide-react";
import Image from "next/image";
import { useId, useRef } from "react";
import { FaGithub } from "react-icons/fa6";
import type { Project } from "@/content/types";
import { PixelButton, pixelBoxClasses } from "@/components/ui/PixelButton";
import { ProjectCategory } from "./ProjectCategory";
import { projectArt } from "./projectArt";

interface ProjectDetailsProps {
  project: Project;
}

/**
 * "View Project" for one card: a lime pixel button that opens a native modal
 * <dialog> with the project's details, so the continuous page stays put (no
 * route change). The dialog gives focus containment, Esc to close and an
 * inert page behind it; clicking the backdrop or Close also closes it, and
 * focus returns to the button. Its content is server-rendered (readable
 * without opening) and its artwork only loads when it opens.
 */
export function ProjectDetails({ project }: ProjectDetailsProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const id = useId();
  const titleId = `${id}-title`;
  const { details } = project;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="pixel-press"
        aria-haspopup="dialog"
        aria-controls={id}
        aria-label={`View Project: ${project.name}`}
        onClick={() => dialogRef.current?.showModal()}
      >
        <span className={pixelBoxClasses("primary", "sm")}>
          <span>View Project</span>
          <ArrowRight
            aria-hidden="true"
            className="size-[1.05em]"
            strokeWidth={2.5}
          />
        </span>
      </button>

      <dialog
        ref={dialogRef}
        id={id}
        aria-labelledby={titleId}
        className="project-dialog"
        onClose={() => triggerRef.current?.focus()}
        onClick={(event) => {
          // A click on the backdrop lands on the <dialog> element itself.
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
      >
        <div className="project-dialog__panel">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <h2
                id={titleId}
                className="text-pixel-3d text-[max(22px,calc(var(--u)*34))] leading-[1.2]"
              >
                {project.name}
              </h2>
              <ProjectCategory
                icon={project.icon}
                label={project.category}
                className="mt-3"
              />
            </div>
            <button
              type="button"
              className="pixel-press shrink-0"
              onClick={() => dialogRef.current?.close()}
            >
              <span className="pixel-box pixel-box--secondary inline-flex size-12 items-center justify-center">
                <X aria-hidden="true" className="size-6" />
              </span>
              <span className="sr-only">Close project details</span>
            </button>
          </div>

          <div className="project-dialog__art mt-5">
            <Image
              src={projectArt[project.slug]}
              alt={project.imageAlt}
              sizes="(min-width: 768px) 720px, 90vw"
              className="block h-auto w-full"
            />
          </div>

          <div className="project-dialog__body mt-6 space-y-6 font-sans text-[16px] leading-[1.55] text-cream">
            <p className="text-[17px]">{details.overview}</p>

            {details.problem ? (
              <section aria-labelledby={`${id}-problem`}>
                <h3 id={`${id}-problem`} className="project-dialog__h3">
                  The problem
                </h3>
                <p>{details.problem}</p>
              </section>
            ) : null}

            <section aria-labelledby={`${id}-features`}>
              <h3 id={`${id}-features`} className="project-dialog__h3">
                What’s built
              </h3>
              <ul className="project-dialog__list">
                {details.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
            </section>

            <section aria-labelledby={`${id}-stack`}>
              <h3 id={`${id}-stack`} className="project-dialog__h3">
                Tech stack
              </h3>
              <ul className="flex flex-wrap gap-2">
                {details.stack.map((tech) => (
                  <li key={tech} className="project-dialog__chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </section>

            <section aria-labelledby={`${id}-notes`}>
              <h3 id={`${id}-notes`} className="project-dialog__h3">
                Status and limits
              </h3>
              <ul className="project-dialog__list">
                {details.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            <PixelButton
              href={project.github}
              variant="secondary"
              size="sm"
              newTab
              accessibleName={`${project.name} on GitHub${
                project.teamRepository ? " (team repository)" : ""
              }`}
              iconStart={
                <FaGithub aria-hidden="true" className="size-[1.2em]" />
              }
            >
              {project.teamRepository ? "Team repository" : "GitHub"}
            </PixelButton>
          </div>
        </div>
      </dialog>
    </>
  );
}
