import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";
import { pages } from "@/content/pages";

export const metadata: Metadata = { title: pages.achievements.title };

// Route stub: content arrives in its roadmap milestone (docs/ROADMAP.md).
export default function AchievementsPage() {
  return <PageStub title={pages.achievements.heading} />;
}
