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
    <html lang="en" className={`${pixelFont.variable} ${sansFont.variable}`}>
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
