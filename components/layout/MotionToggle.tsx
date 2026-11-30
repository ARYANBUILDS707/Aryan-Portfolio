"use client";

import { Pause, Play } from "lucide-react";
import { useSyncExternalStore } from "react";
import { MOTION_EVENT, isMotionPaused, setMotionPaused } from "@/lib/ambient";
import { cn } from "@/lib/cn";

function subscribe(onChange: () => void): () => void {
  window.addEventListener(MOTION_EVENT, onChange);
  return () => window.removeEventListener(MOTION_EVENT, onChange);
}

interface MotionToggleProps {
  /** "icon": square header button; "labelled": icon and text (mobile menu). */
  variant?: "icon" | "labelled";
  className?: string;
}

/*
 * Pause motion / Resume motion (WCAG 2.2.2): stops every continuous
 * environmental animation (the ambient layers, which are then removed so the
 * page is exactly the static design) and remembers the choice. It does not
 * touch one-off entrances or hover feedback. Hidden under reduced motion,
 * where nothing ambient runs. The state comes from <html data-motion>, which
 * lib/ambient.ts sets before paint; the server renders the "playing" state
 * and React reconciles to the stored choice right after hydration. Its name
 * states the action (Pause motion / Resume motion), so it is a plain button,
 * not a pressed toggle.
 */
export function MotionToggle({
  variant = "icon",
  className,
}: MotionToggleProps) {
  const paused = useSyncExternalStore(subscribe, isMotionPaused, () => false);
  const label = paused ? "Resume motion" : "Pause motion";
  const Icon = paused ? Play : Pause;

  return (
    <button
      type="button"
      className={cn("motion-toggle pixel-press", className)}
      aria-label={
        variant === "icon" ? `${label} (background animation)` : undefined
      }
      title={variant === "icon" ? label : undefined}
      onClick={() => setMotionPaused(!paused)}
    >
      <span
        className={cn(
          "pixel-box pixel-box--secondary inline-flex items-center justify-center",
          variant === "icon"
            ? "size-12 xl:size-[max(44px,calc(var(--u)*61))]"
            : "h-12 gap-2 px-4 font-sans text-[16px] font-semibold",
        )}
      >
        <Icon
          aria-hidden="true"
          className="size-5 xl:size-[max(20px,calc(var(--u)*24))]"
        />
        {variant === "labelled" ? <span>{label}</span> : null}
      </span>
    </button>
  );
}
