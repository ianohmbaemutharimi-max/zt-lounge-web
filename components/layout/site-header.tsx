"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { AnnouncementBar } from "@/components/layout/announcement-bar";
import { WhatsAppLink } from "@/components/layout/whatsapp-link";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { SiteLogo } from "@/components/layout/site-logo";
import { SharedContent } from "@/types/content.types";
import type { NavTreeItem } from "@/types/content.types";
import { Menu, X, Phone } from "lucide-react";

interface SiteHeaderProps {
  content: SharedContent;
  navTree: NavTreeItem[];
}

export function SiteHeader({ content, navTree }: SiteHeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const solidBg = isScrolled;

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <AnnouncementBar content={content} />

      {/* MAIN NAVBAR */}
      <header
        className={`
          sticky top-0 z-50 w-full transition-all duration-500 ease-out
          ${solidBg
            ? "bg-background/95 backdrop-blur-md border-b border-border/60 shadow-sm"
            : "bg-transparent border-b border-transparent"
          }
        `}
        style={{ height: "80px" }}
      >
        <div className="container-custom h-full flex items-center justify-between gap-8">
          {/* LOGO */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            aria-label={`${content.branding?.brand_name ?? "ZT Lounge"} Home`}
          >
            <div className="w-9 h-9 rounded-full flex items-center justify-center bg-champagne text-champagne-foreground transition-transform duration-300 group-hover:scale-110">
              <SiteLogo
                logo={content.logo}
                brandName={content.branding?.brand_name ?? "ZT Lounge"}
                className="w-5 h-5"
                size="md"
              />
            </div>
            <span className="heading-sm !text-[1.5rem] !leading-none tracking-wide">
              {content.branding?.brand_name ?? "ZT Lounge"}
            </span>
          </Link>

          {/* DESKTOP NAV */}
          <DesktopNavigation
            navTree={navTree}
            className="hidden lg:flex items-center gap-1"
          />

          {/* RIGHT ACTIONS */}
          <div className="flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <WhatsAppLink
              phoneNumber={content.business?.whatsapp ?? ""}
              label="WhatsApp"
              className="hidden lg:flex btn btn-gold btn-sm"
            />
            <button
              onClick={() => setMenuOpen((v) => !v)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-drawer"
              className="lg:hidden w-9 h-9 flex items-center justify-center rounded-full border border-border bg-ivory text-foreground hover:text-champagne hover:border-champagne transition-all duration-200"
            >
              {menuOpen ? <X size={17} /> : <Menu size={17} />}
            </button>
          </div>
        </div>
      </header>

      {/* BACKDROP */}
      <div
        aria-hidden={!menuOpen}
        className={`
          fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden
          transition-opacity duration-300
          ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
        onClick={() => setMenuOpen(false)}
      />

      {/* MOBILE DRAWER */}
      <div
        id="mobile-drawer"
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`
          fixed top-0 right-0 z-50 h-full w-[min(320px,85vw)]
          bg-background border-l border-border
          flex flex-col lg:hidden
          transition-transform duration-[400ms] ease-[cubic-bezier(0.32,0.72,0,1)]
          ${menuOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-border">
          <Link
            href="/"
            className="flex items-center gap-2"
            onClick={() => setMenuOpen(false)}
          >
            <div className="w-8 h-8 rounded-full bg-champagne flex items-center justify-center text-champagne-foreground">
              <SiteLogo
                logo={content.logo}
                brandName={content.branding?.brand_name ?? "ZT Lounge"}
                className="w-4 h-4"
                size="md"
              />
            </div>
            <span className="heading-sm !text-[1.25rem]">
              {content.branding?.brand_name ?? "ZT Lounge"}
            </span>
          </Link>
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="w-8 h-8 flex items-center justify-center rounded-full border border-border text-foreground/60 hover:text-champagne"
          >
            <X size={16} />
          </button>
        </div>

        <nav className="flex flex-col px-6 py-6 gap-1 flex-1" aria-label="Mobile navigation">
          <DesktopNavigation
            navTree={navTree}
            className="flex flex-col gap-0"
          />
        </nav>

        <div className="px-6 py-6 border-t border-border space-y-4">
          <WhatsAppLink
            phoneNumber={content.business?.whatsapp ?? ""}
            label="WhatsApp"
            className="btn btn-gold w-full justify-center"
          />
          <div className="flex items-center justify-between">
            <a
              href={`tel:${content.business?.phone || ""}`}
              className="text-sm-body hover:text-champagne transition-colors"
            >
              <Phone size={14} />
              {content.business?.phone || ""}
            </a>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </>
  );
}