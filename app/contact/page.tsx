import { notFound } from "next/navigation";
import { SectionRenderer } from "@/components/sections/section-renderer";
import { resolvePage } from "@/lib/resolvers/page-resolver";
import { generatePageMetadata } from "@/lib/metadata/generate-metadata";

export async function generateMetadata() {
  return await generatePageMetadata(
    "contact",
    "Contact | ZT Lounge Meru",
    "Get in touch with ZT Lounge Meru for reservations, inquiries, and event planning."
  );
}

export default async function ContactPage() {
  const { page, sections } = await resolvePage("contact");
  if (!page) notFound();

  return (
    <main className="flex-1 pb-12">
      <SectionRenderer sections={sections} page={page} />
    </main>
  );
}
