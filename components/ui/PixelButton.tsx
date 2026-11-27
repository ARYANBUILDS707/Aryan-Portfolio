import Link from "next/link";
import type { ReactNode } from "react";
import type { ExternalHref, InternalHref } from "@/content/types";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary";
type Size = "md" | "lg";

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
  className?: string;
}

const sizeClasses: Record<Size, string> = {
  md: "h-[max(44px,calc(var(--u)*61))] px-[max(16px,calc(var(--u)*32))] text-[max(15px,calc(var(--u)*22))] gap-[max(8px,calc(var(--u)*14))]",
  lg: "h-[max(48px,calc(var(--u)*72))] px-[max(16px,calc(var(--u)*33))] text-[max(16px,calc(var(--u)*23))] gap-[max(10px,calc(var(--u)*16))] tabletland:h-[calc(var(--u)*72)] tabletland:px-[calc(var(--u)*33)] tabletland:text-[length:calc(var(--u)*23)] tabletland:gap-[calc(var(--u)*16)]",
};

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
  className,
}: PixelButtonProps) {
  const inner = (
    <span
      className={cn(
        "pixel-box inline-flex items-center justify-center whitespace-nowrap font-sans font-semibold leading-none",
        variant === "primary" ? "pixel-box--primary" : "pixel-box--secondary",
        sizeClasses[size],
      )}
    >
      {iconStart}
      <span>{children}</span>
      {iconEnd}
    </span>
  );

  const shared = cn("pixel-press", className);

  // Client-side routing only for same-tab internal pages. New-tab targets
  // (e.g. the resume PDF in /public) need a plain <a> with target/rel.
  if (href.startsWith("/") && !newTab) {
    return (
      <Link href={href} className={shared}>
        {inner}
      </Link>
    );
  }

  return (
    <a
      href={href}
      className={shared}
      {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {inner}
      {newTab ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}
