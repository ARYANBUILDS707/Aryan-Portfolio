import { PixelHeading } from "@/components/ui/PixelHeading";

/**
 * Temporary route body so every navigation link resolves (no 404s). Each
 * page replaces this in its own roadmap milestone.
 */
export function PageStub({ title }: { title: string }) {
  return (
    <div className="px-[clamp(20px,7.7vw,129px)] pt-[clamp(32px,4.2vw,70px)] pb-12">
      <PixelHeading level={1} size="page">
        {title}
      </PixelHeading>
    </div>
  );
}
