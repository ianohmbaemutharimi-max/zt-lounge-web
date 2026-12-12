import { getSharedContent } from "@/lib/repositories/shared-content.repository";
import type { PageSection } from "@/types/content.types";

export async function ContactFormSection({ section }: { section?: PageSection }) {
  const shared = await getSharedContent();
  const business = shared.business;

  const whatsapp = business?.whatsapp || "";
  const phone = business?.phone || "";
  const email = business?.email || "";

  return (
    <section className="py-24 md:py-32 bg-background" data-section-id={section?.id ?? ""} data-section-type={section?.section_type ?? ""} data-display-order={section?.display_order ?? 0}>
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-primary mb-8 text-center">
          Contact Us
        </h2>

        <div className="bg-primary/5 border-primary rounded-lg p-6 text-center">
          {phone || whatsapp ? (
            <div>
              {phone && (
                <div className="mb-3">
                  <p className="text-lg font-medium text-primary">
                    <span>{phone}</span>
                  </p>
                  {whatsapp && (
                    <p className="text-sm text-text mt-1">
                      <a
                        href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener"
                        className="underline text-text hover underline-offset-4"
                      >
                        WhatsApp us
                      </a>
                    </p>
                  )}
                </div>
              )}
              {whatsapp && !phone && (
                <div className="mb-3">
                  <p className="text-lg font-medium text-primary">
                    <a
                      href={`https://wa.me/${whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener"
                      className="underline text-text hover underline-offset-4"
                    >
                      WhatsApp us
                    </a>
                  </p>
                </div>
              )}
            </div>
          ) : (
            <p className="text-text text-center">No contact information available</p>
          )}

          <p className="text-sm text-text mt-3">
            <a href="/contact" className="underline text-primary hover underline-offset-4">
              Send us an email at{" "}
              <a href={`mailto:${email}`} className="underline text-text hover underline-offset-4">
                {email}
              </a>
            </a>
          </p>
        </div>

        <p className="text-sm text-text mt-6 text-center">
          <em>
            Note: Contact form submission is pending backend RPC/edge-function integration.{" "}
            {"\u00a0"}Phone and WhatsApp display are sourced from business_settings.
          </em>
        </p>
      </div>
    </section>
  );
}