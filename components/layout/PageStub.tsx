import { PixelHeading } from "@/components/ui/PixelHeading";

/**
 * Temporary route body so every navigation link resolves (no 404s). Each
 * page replaces this in its own roadmap milestone.
 */
export function PageStub({ title }: { title: string }) {
  return (
    <div className="px-[max(20px,calc(var(--u)*129))] pt-[max(32px,calc(var(--u)*70))] pb-12">
      <PixelHeading level={1} size="page">
        {title}
      </PixelHeading>
    </div>
  );
}
