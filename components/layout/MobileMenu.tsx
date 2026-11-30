"use client";

import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { site } from "@/content/site";
import { BrandMark } from "@/components/ui/BrandMark";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { HeaderCta } from "./HeaderCta";
import { MotionToggle } from "./MotionToggle";
import { NavLinks } from "./NavLinks";

/**
 * Below xl the five section links and Let's Build collapse into a modal
 * <dialog>: native focus containment, Esc to close, inert page behind, focus
 * returned to the toggle. A section link closes it (SectionNavigation on the
 * root page, the route change elsewhere).
 */
export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const id = useId();

  // Close when the route changes (e.g. browser back while open).
  useEffect(() => {
    dialogRef.current?.close();
  }, [pathname]);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        className="pixel-press xl:hidden"
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="dialog"
        onClick={openMenu}
      >
        <span className="pixel-box pixel-box--secondary inline-flex size-12 items-center justify-center">
          <Menu aria-hidden="true" className="size-6" />
        </span>
        <span className="sr-only">Open menu</span>
      </button>

      <dialog
        ref={dialogRef}
        id={id}
        aria-label="Site menu"
        onClose={() => {
          setOpen(false);
          toggleRef.current?.focus();
        }}
        onClick={(event) => {
          // Click on the backdrop (the dialog element itself) closes it.
          if (event.target === event.currentTarget) closeMenu();
        }}
        className="mobile-menu m-0 ml-auto h-dvh max-h-none w-full max-w-sm bg-transparent p-[var(--frame-gutter-top)] text-cream backdrop:bg-ink/60 xl:hidden"
      >
        <div className="mobile-menu__panel flex h-full flex-col gap-8 overflow-y-auto rounded-[var(--frame-radius)] border-[length:var(--frame-border)] border-frame-line p-5">
          <div className="flex items-center justify-between gap-4">
            <BrandMark compact />
            <button type="button" className="pixel-press" onClick={closeMenu}>
              <span className="pixel-box pixel-box--secondary inline-flex size-12 items-center justify-center">
                <X aria-hidden="true" className="size-6" />
              </span>
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Primary">
            <NavLinks items={site.nav} layout="stack" onNavigate={closeMenu} />
          </nav>

          {/* Contact's only link: right under the five sections, in reach
              without scrolling on every phone. */}
          <HeaderCta className="self-start" />
          <MotionToggle variant="labelled" className="self-start sm:hidden" />

          <SocialLinks className="mt-auto" />
        </div>
      </dialog>
    </>
  );
}
