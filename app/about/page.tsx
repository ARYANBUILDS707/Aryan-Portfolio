import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";

export const metadata: Metadata = { title: "About" };

// Route stub: content arrives in its roadmap milestone (docs/ROADMAP.md).
export default function AboutPage() {
  return <PageStub title="A Curious Builder" />;
}
