import type { Metadata, Viewport } from "next";
import { ActiveSectionProvider } from "@/components/layout/ActiveSectionProvider";
import { HeaderScrollState } from "@/components/layout/HeaderScrollState";
import { SectionNavigation } from "@/components/layout/SectionNavigation";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteFrame } from "@/components/layout/SiteFrame";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SkipLink } from "@/components/layout/SkipLink";
import { site } from "@/content/site";
import { pixelFont, sansFont } from "@/lib/fonts";
import { AMBIENT_SCRIPT } from "@/lib/ambient";
import { REVEAL_SCRIPT } from "@/lib/reveal";
import { THEME_COLOR } from "@/lib/theme";
import "./globals.css";

const defaultTitle = `${site.name} — ${site.role}`;

export const metadata: Metadata = {
  title: { default: defaultTitle, template: `%s · ${defaultTitle}` },
  description: site.description,
};

export const viewport: Viewport = {
  themeColor: THEME_COLOR,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: the reveal bootstrap below sets
    // `data-reveal` on <html> before React hydrates (own attributes only).
    <html
      lang="en"
      className={`${pixelFont.variable} ${sansFont.variable}`}
      suppressHydrationWarning
    >
      <head>
        {/*
         * Scroll-reveal bootstrap (lib/reveal.ts): inline and first, so the
         * hidden state is in place before the first paint and reveals never
         * wait for hydration. It does nothing under reduced motion or
         * without IntersectionObserver.
         */}
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
        {/* Ambient environment bootstrap (lib/ambient.ts), same rules. */}
        <script dangerouslySetInnerHTML={{ __html: AMBIENT_SCRIPT }} />
      </head>
      {/*
       * suppressHydrationWarning: browser extensions (e.g. ColorZilla's
       * `cz-shortcut-listen`) add attributes to <body> before React hydrates.
       * It only covers <body>'s own attributes; mismatches anywhere inside
       * still surface.
       */}
      <body suppressHydrationWarning>
        <SkipLink />
        <HeaderScrollState />
        <SectionNavigation />
        <SiteFrame>
          <ActiveSectionProvider>
            <SiteHeader />
          </ActiveSectionProvider>
          <main
            id="main"
            tabIndex={-1}
            className="flex flex-1 flex-col outline-none"
          >
            {children}
          </main>
          <SiteFooter />
        </SiteFrame>
      </body>
    </html>
  );
}
