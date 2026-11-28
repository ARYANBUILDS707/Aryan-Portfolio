import Link from "next/link";
import type { ReactNode } from "react";
import type { ExternalHref, InternalHref } from "@/content/types";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";
type Size = "sm" | "md" | "lg";

interface PixelButtonProps {
  href: InternalHref | ExternalHref;
  children: ReactNode;
  variant?: Variant;
  /** md = header CTA (61px at reference width), lg = hero CTA (72px); exact reference proportion on tablet landscape, where the px floors would push it into the scene art. */
  size?: Size;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** Open in a new tab (adds rel + screen-reader hint). */
  newTab?: boolean;
  /**
   * Full accessible name when the visible label alone is ambiguous (e.g.
   * "GitHub" on a project card → "KAVACH 2.0 on GitHub"). For new-tab links
   * the "opens in a new tab" hint is appended automatically.
   */
  accessibleName?: string;
  /**
   * Marks the button as the current location (`aria-current="page"`), e.g.
   * Let's Build while the Contact section is in view. Drawn pressed in, with
   * its label underlined (`.pixel-press[aria-current]`), so it never relies
   * on colour alone.
   */
  current?: boolean;
  /**
   * The notched box fills the link's own box, for a parent layout that sizes
   * the link (e.g. flex-grow in a button row).
   */
  stretch?: boolean;
  className?: string;
}

const sizeClasses: Record<Size, string> = {
  /* sm = project-card actions (ref 03-projects.png: ~50u tall, 19u text). */
  sm: "h-[max(44px,calc(var(--u)*50))] px-[max(14px,calc(var(--u)*22))] text-[max(15px,calc(var(--u)*19))] gap-[max(8px,calc(var(--u)*10))]",
  md: "h-[max(44px,calc(var(--u)*61))] px-[max(16px,calc(var(--u)*32))] text-[max(15px,calc(var(--u)*22))] gap-[max(8px,calc(var(--u)*14))]",
  lg: "h-[max(48px,calc(var(--u)*72))] px-[max(16px,calc(var(--u)*33))] text-[max(16px,calc(var(--u)*23))] gap-[max(10px,calc(var(--u)*16))] tabletland:h-[calc(var(--u)*72)] tabletland:px-[calc(var(--u)*33)] tabletland:text-[length:calc(var(--u)*23)] tabletland:gap-[calc(var(--u)*16)]",
};

/** Classes for the notched inner box, shared with <button> triggers. */
export function pixelBoxClasses(variant: Variant, size: Size): string {
  return cn(
    "pixel-box inline-flex items-center justify-center whitespace-nowrap font-sans font-semibold leading-none",
    variant === "primary" ? "pixel-box--primary" : "pixel-box--secondary",
    sizeClasses[size],
  );
}

/**
 * Pixel-cut "block" button. The <a> stays unclipped so it can show the focus
 * ring; the notched, outlined, bevelled shape is the inner .pixel-box.
 */
export function PixelButton({
  href,
  children,
  variant = "primary",
  size = "md",
  iconStart,
  iconEnd,
  newTab = false,
  accessibleName,
  current = false,
  stretch = false,
  className,
}: PixelButtonProps) {
  const inner = (
    <span className={cn(pixelBoxClasses(variant, size), stretch && "w-full")}>
      {iconStart}
      <span className="pixel-button__label">{children}</span>
      {iconEnd}
    </span>
  );

  const shared = cn("pixel-press", className);
  const ariaCurrent = current ? ("page" as const) : undefined;

  // Client-side routing only for same-tab internal pages. New-tab targets
  // (e.g. the resume PDF in /public) need a plain <a> with target/rel.
  const label = accessibleName
    ? `${accessibleName}${newTab ? " (opens in a new tab)" : ""}`
    : undefined;

  if (href.startsWith("/") && !newTab) {
    return (
      <Link
        href={href}
        className={shared}
        aria-label={label}
        aria-current={ariaCurrent}
      >
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={shared}
      aria-label={label}
      aria-current={ariaCurrent}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {inner}
      {newTab && !label ? (
        <span className="sr-only"> (opens in a new tab)</span>
      ) : null}
    </a>
  );
}
