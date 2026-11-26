import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "Achievements" };

// Route stub: content arrives in its roadmap milestone (docs/ROADMAP.md).
export default function AchievementsPage() {
  return <PageStub title="Achievements" />;
}
