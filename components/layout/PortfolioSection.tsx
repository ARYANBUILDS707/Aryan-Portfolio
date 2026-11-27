import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface PortfolioSectionProps {
  /** Anchor id, linked from the nav as `/#<id>`. */
  id: string;
  children: ReactNode;
  className?: string;
}

/*
 * One block of the continuous portfolio page. It is a plain positioned
 * container (the landmark <section>s live inside each block's own
 * components), registered for active-section tracking via `data-section`,
 * with scroll-margin-top so anchor scrolls stop just under the sticky header.
 * Sections are transparent: the page's one sky gradient runs behind them all.
 */
export function PortfolioSection({
  id,
  children,
  className,
}: PortfolioSectionProps) {
  return (
    <div
      id={id}
      data-section={id}
      // Focus target for section links (SectionNavigation); not a tab stop.
      tabIndex={-1}
      className={cn("portfolio-section relative outline-none", className)}
    >
      {children}
    </div>
  );
}
