import type { Metadata } from "next";
import { PageStub } from "@/components/layout/PageStub";
import { pages } from "@/content/pages";

export const metadata: Metadata = { title: pages.contact.title };

// Route stub: content arrives in its roadmap milestone (docs/ROADMAP.md).
export default function ContactPage() {
  return <PageStub title={pages.contact.heading} />;
}
