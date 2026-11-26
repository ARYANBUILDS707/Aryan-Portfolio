import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "Projects" };

// Route stub: content arrives in its roadmap milestone (docs/ROADMAP.md).
export default function ProjectsPage() {
  return <PageStub title="Projects" />;
}
