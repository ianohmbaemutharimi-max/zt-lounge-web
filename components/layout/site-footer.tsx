import Image from "next/image";
import Link from "next/link";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { SharedContent } from "@/types/content.types";

interface SiteFooterProps {
  content: SharedContent;
}

export function SiteFooter({ content }: SiteFooterProps) {
  const business = content.business;
  const branding = content.branding;

  return (
    <footer className="border-t border-champagne bg-background/95 backdrop-blur-md mt-auto">
      <div className="px-6 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              {content.favicon && (
                <Image
                  src={content.favicon.public_url}
                  alt=""
                  width={24}
                  height={24}
                  className="rounded"
                />
              )}
              <span className="text-lg font-bold text-foreground">
                {branding?.brand_name ?? business?.business_name ?? "ZT Lounge"}
              </span>
            </div>
            {business?.tagline && (
              <p className="text-sm text-champagne-foreground mb-6">
                {business.tagline}
              </p>
            )}
            <p className="text-sm text-champagne-foreground">
              {business?.about_text ?? "Premium hospitality experience in Meru, Kenya."}
            </p>
          </div>

          {/* Contact info */}
          <div>
            <h3 className="text-sm font-semibold text-champagne uppercase tracking-wider mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {business?.phone && (
                <li className="flex items-center gap-3">
                  <WhatsAppLink phoneNumber={business.phone} />
                </li>
              )}
              {business?.email && (
                <li>
                  <a href={`mailto:${business.email}`} className="hover:text-accent transition-colors">
                    {business.email}
                  </a>
                </li>
              )}
              {business?.address && (
                <li className="flex items-start gap-3">
                  <span>{business.address}</span>
                  {business?.city && <span>, {business.city}</span>}
                  {business?.country && <span>, {business.country}</span>}
                </li>
              )}
              {business?.google_maps_url && (
                <li>
                  <a
                    href={business.google_maps_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-accent transition-colors"
                  >
                    View on Map
                  </a>
                </li>
              )}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Opening Hours
            </h3>
            <ul className="space-y-2 text-sm text-champagne-foreground">
              {business?.opening_hours && (
                <>
                  {Object.entries(business.opening_hours).map(([day, hours]) => (
                    <li key={day} className="flex justify-between">
                      <span>{day.charAt(0).toUpperCase() + day.slice(1)}</span>
                      <span>{hours}</span>
                    </li>
                  ))}
                </>
              )}
              {!business?.opening_hours && <span>Hours not available</span>}
            </ul>
          </div>

          {/* Social links */}
          <div>
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider mb-4">
              Follow Us
            </h3>
            <div className="flex gap-4">
              {business?.facebook && (
                <a
                  href={business.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                  aria-label="Facebook"
                >
                  Facebook
                </a>
              )}
              {business?.instagram && (
                <a
                  href={business.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                  aria-label="Instagram"
                >
                  Instagram
                </a>
              )}
              {business?.twitter && (
                <a
                  href={business.twitter}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                  aria-label="Twitter"
                >
                  Twitter
                </a>
              )}
              {business?.tiktok && (
                <a
                  href={business.tiktok}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-accent transition-colors"
                  aria-label="TikTok"
                >
                  TikTok
                </a>
              )}
              {!business?.facebook && !business?.instagram && !business?.twitter && !business?.tiktok && (
                <span className="text-xs text-muted-foreground">No social links configured</span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-champagne-foreground">
            <p>
              &copy; {new Date().getFullYear()} {branding?.brand_name ?? business?.business_name ?? "ZT Lounge"}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/" className="hover:text-champagne transition-colors">
                Home
              </Link>
              <Link href="/contact" className="hover:text-champagne transition-colors">
                Contact
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
