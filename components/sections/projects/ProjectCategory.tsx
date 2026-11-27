import { CreditCard, Layers, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import type { ProjectIconKey } from "@/content/types";
import { cn } from "@/lib/cn";

const ICONS: Record<ProjectIconKey, ReactNode> = {
  shield: <ShieldCheck aria-hidden="true" className="size-[1.2em] shrink-0" />,
  layers: <Layers aria-hidden="true" className="size-[1.2em] shrink-0" />,
  card: <CreditCard aria-hidden="true" className="size-[1.2em] shrink-0" />,
};

interface ProjectCategoryProps {
  icon: ProjectIconKey;
  label: string;
  className?: string;
}

/** Outlined category label with an icon (ref 03-projects.png). */
export function ProjectCategory({
  icon,
  label,
  className,
}: ProjectCategoryProps) {
  return (
    <p
      className={cn(
        "project-category inline-flex items-center gap-[max(6px,calc(var(--u)*10))] font-sans text-[max(14px,calc(var(--u)*17))] leading-tight font-semibold text-cream",
        className,
      )}
    >
      {ICONS[icon]}
      <span>{label}</span>
    </p>
  );
}
