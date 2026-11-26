import type { ReactNode } from "react";

/**
 * Rounded outer viewport frame (reference: 3px glowing sky-blue line, ~44px
 * radius, inset 29px / 20px from the window edges) holding the shared blue
 * scene gradient. Decorative scene layers are added per page in later
 * milestones, inside this frame.
 */
export function SiteFrame({ children }: { children: ReactNode }) {
  return (
    <div className="site-gutter">
      <div className="site-frame">{children}</div>
    </div>
  );
}
