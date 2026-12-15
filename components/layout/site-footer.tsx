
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

  const brandName =
    branding?.brand_name ?? business?.business_name ?? "ZT Lounge";

  const socials = [
    { name: "Instagram", url: business?.instagram },
    { name: "Facebook", url: business?.facebook },
    { name: "TikTok", url: business?.tiktok },
    { name: "Twitter", url: business?.twitter },
  ].filter((item) => item.url);

  const openingHours = business?.opening_hours;

  return (
    <footer className="mt-auto bg-[#171816] text-[#F4F0E8]">
      {/* Champagne divider */}
      <div className="h-px bg-[#C6A875]/60" />

      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">

        {/* Brand introduction */}
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">

          <div>
            <Link
              href="/"
              aria-label={`${brandName} home`}
              className="inline-flex items-center gap-3"
            >
              {content.favicon?.public_url && (
                <Image
                  src={content.favicon.public_url}
                  alt=""
                  width={44}
                  height={44}
                  className="rounded-md object-contain"
                />
              )}

              <span className="text-xl font-semibold tracking-[0.18em]">
                {brandName}
              </span>
            </Link>

            <div className="mt-9 max-w-xl">
              <p className="font-serif text-3xl leading-tight text-[#F4F0E8] md:text-5xl">
                An experience worth returning to.
              </p>

              {business?.tagline && (
                <p className="mt-5 max-w-md text-sm leading-7 text-[#B8B2A7]">
                  {business.tagline}
                </p>
              )}

              {business?.about_text && (
                <p className="mt-3 max-w-md text-sm leading-7 text-[#A39D92]">
                  {business.about_text}
                </p>
              )}
            </div>
          </div>

          {/* Contact and hours */}
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2">

            <div>
              <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A875]">
                Get in touch
              </h3>

              <ul className="space-y-4 text-sm text-[#D5D0C7]">

                {business?.phone && (
                  <li>
                    <WhatsAppLink phoneNumber={business.phone} />
                  </li>
                )}

                {business?.email && (
                  <li>
                    <a
                      href={`mailto:${business.email}`}
                      className="transition-colors hover:text-[#C6A875]"
                    >
                      {business.email}
                    </a>
                  </li>
                )}

                {business?.address && (
                  <li className="leading-6">
                    {business.address}
                    {business.city && `, ${business.city}`}
                    {business.country && `, ${business.country}`}
                  </li>
                )}

                {business?.google_maps_url && (
                  <li>
                    <a
                      href={business.google_maps_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[#C6A875] hover:text-white"
                    >
                      Get directions ↗
                    </a>
                  </li>
                )}
              </ul>
            </div>

            <div>
              <h3 className="mb-6 text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A875]">
                Opening hours
              </h3>

              {openingHours ? (
                <ul className="space-y-3 text-sm text-[#D5D0C7]">
                  {Object.entries(openingHours).map(([day, hours]) => (
                    <li
                      key={day}
                      className="flex justify-between gap-4"
                    >
                      <span className="capitalize text-[#A39D92]">
                        {day}
                      </span>
                      <span className="text-right">{hours}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-[#A39D92]">
                  Opening hours unavailable.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Social links */}
        {socials.length > 0 && (
          <div className="mt-16 border-t border-white/10 pt-8">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C6A875]">
                Follow our journey
              </p>

              <div className="flex flex-wrap gap-x-7 gap-y-3">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.url!}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-[#D5D0C7] transition-colors hover:text-[#C6A875]"
                  >
                    {social.name} ↗
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Bottom bar */}
        <div className="mt-10 border-t border-white/10 pt-7">
          <div className="flex flex-col gap-5 text-xs text-[#A39D92] sm:flex-row sm:items-center sm:justify-between">

            <p>
              © {new Date().getFullYear()} {brandName}. All rights reserved.
            </p>

            <div className="flex gap-7">
              <Link
                href="/"
                className="transition-colors hover:text-[#C6A875]"
              >
                Home
              </Link>

              <Link
                href="/contact"
                className="transition-colors hover:text-[#C6A875]"
              >
                Contact
              </Link>
            </div>

            <p className="uppercase tracking-[0.15em] text-[#C6A875]">
              Meru, Kenya
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
