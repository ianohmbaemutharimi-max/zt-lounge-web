import { resolvePage } from "@/lib/resolvers/page-resolver";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { generatePageMetadata } from "@/lib/metadata/generate-metadata";

export async function generateMetadata() {
  return await generatePageMetadata(
    "gallery",
    "Gallery | ZT Lounge Meru",
    "Explore our gallery of events, spaces, and memorable moments at ZT Lounge Meru."
  );
}

export default async function GalleryPage() {
  const { page, sections } = await resolvePage("gallery");
  if (!page) {
    return <main>Page not found</main>;
  }

  return (
    <main className="flex-1 pb-12">
      {/* Gallery sections rendered from database */}
      <SectionRenderer sections={sections} page={page} />
    </main>
  );
}