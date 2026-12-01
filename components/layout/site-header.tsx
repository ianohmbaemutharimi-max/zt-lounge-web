import Image from "next/image";
import Link from "next/link";
import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { MobileNavigation } from "@/components/layout/mobile-navigation";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SharedContent } from "@/types/content.types";

interface SiteHeaderProps {
  content: SharedContent;
}

export function SiteHeader({ content }: SiteHeaderProps) {
  const logoUrl = content.logo ? content.logo.public_url : null;
  const logoAlt = content.logo ? content.logo.alt_text ?? "ZT Lounge logo" : "ZT Lounge logo";

  return (
    <header className="sticky top-0 z-40 border-b border-champagne bg-background/95 backdrop-blur-md">
      <div className="flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={logoAlt}
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
              priority
            />
          ) : (
            <span className="text-xl font-bold text-foreground">
              {content.branding?.brand_name ?? "ZT Lounge"}
            </span>
          )}
          <span className="hidden sm:block text-sm font-medium text-foreground">
            {content.branding?.brand_name ?? "ZT Lounge"}
          </span>
        </Link>

        <DesktopNavigation items={content.navigation} className="text-foreground hover:text-champagne transition-colors" />

        <div className="flex items-center gap-4">
          <ThemeToggle />
          <WhatsAppLink
            phoneNumber={content.business?.whatsapp ?? ""}
            label="WhatsApp"
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-medium bg-champagne text-champagne-foreground text-sm font-medium hover:bg-champagne/90 transition-colors"
          />
        </div>

        <button className="sm:hidden text-foreground hover:text-champagne" aria-label="Open mobile menu">
          ☰
        </button>
      </div>

      <MobileNavigation items={content.navigation} className="hidden sm:hidden" />
    </header>
  );
}