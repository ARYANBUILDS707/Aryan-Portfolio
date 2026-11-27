"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { InternalHref, NavItem } from "@/content/types";
import { cn } from "@/lib/cn";
import { sectionIdOf } from "@/lib/sections";
import { useActiveSection } from "./ActiveSectionProvider";

/**
 * Section links (`/#about`) are active while their section is in view on the
 * root page (Home until tracking starts); route links (`/projects`) are
 * active on their own route.
 */
export function isActive(
  pathname: string,
  href: InternalHref,
  activeSection: string | null,
): boolean {
  const section = sectionIdOf(href);
  if (section) return pathname === "/" && (activeSection ?? "home") === section;
  return pathname === href || pathname.startsWith(`${href}/`);
}

interface NavLinksProps {
  items: readonly NavItem[];
  /** "bar" = desktop header row, "stack" = mobile menu column. */
  layout: "bar" | "stack";
  onNavigate?: () => void;
}

export function NavLinks({ items, layout, onNavigate }: NavLinksProps) {
  const pathname = usePathname();
  const activeSection = useActiveSection();

  return (
    <ul
      className={cn(
        layout === "bar"
          ? "flex items-center gap-[var(--nav-gap)]"
          : "flex flex-col gap-1",
      )}
    >
      {items.map((item) => {
        const active = isActive(pathname, item.href, activeSection);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              onClick={onNavigate}
              className={cn(
                "group relative inline-flex items-center font-sans font-semibold transition-colors duration-150",
                layout === "bar"
                  ? "py-[0.53em] text-[length:var(--nav-font)] leading-none"
                  : "min-h-12 w-full px-4 text-xl",
                active
                  ? "text-lime-bright"
                  : "text-cream hover:text-lime-bright",
              )}
            >
              {item.label}
              {/* Active indicator: 4px lime bar, ~13px wider than the label each side, 13px under the caps (ref). */}
              <span
                aria-hidden="true"
                className={cn(
                  "pointer-events-none absolute rounded-full transition-opacity duration-150",
                  layout === "bar"
                    ? "-inset-x-[0.6em] bottom-0 h-[4px]"
                    : "inset-y-2 left-0 w-[4px]",
                  active
                    ? "bg-lime-bright opacity-100"
                    : "bg-cream/50 opacity-0 group-hover:opacity-100",
                )}
              />
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
