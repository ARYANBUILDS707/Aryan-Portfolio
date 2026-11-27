import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";
import { pages } from "@/content/pages";

export const metadata: Metadata = { title: pages.projects.title };

// Route stub: content arrives in its roadmap milestone (docs/ROADMAP.md).
export default function ProjectsPage() {
  return <PageStub title={pages.projects.heading} />;
}
