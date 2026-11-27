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
  /** md = header CTA (61px at reference width), lg = hero CTA (70px). */
  size?: Size;
  iconStart?: ReactNode;
  iconEnd?: ReactNode;
  /** Open in a new tab (adds rel + screen-reader hint). */
  newTab?: boolean;
  className?: string;
}

const sizeClasses: Record<Size, string> = {
  md: "h-[clamp(44px,3.65vw,61px)] px-[clamp(16px,1.9vw,32px)] text-[clamp(15px,1.32vw,22px)] gap-[clamp(8px,0.84vw,14px)]",
  lg: "h-[clamp(48px,4.2vw,70px)] px-[clamp(16px,1.9vw,32px)] text-[clamp(16px,1.4vw,23px)] gap-[clamp(10px,1vw,16px)]",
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
