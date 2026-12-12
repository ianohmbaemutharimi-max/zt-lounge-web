"use client";

import Link from "next/link";
import { SiteLogo } from "@/components/layout/site-logo";
import { SharedContent } from "@/types/content.types";
import type { NavTreeItem } from "@/types/content.types";

interface SiteFooterProps {
  content: SharedContent;
  navTree: NavTreeItem[];
}

export function SiteFooter({ content, navTree }: SiteFooterProps) {
  const business = content.business;
  const branding = content.branding;
  const year = new Date().getFullYear();

  // Group navigation items by nav_group
  const navGroups = new Map<string, NavTreeItem[]>();
  
  navTree.forEach((item) => {
    if (item.navGroup) {
      if (!navGroups.has(item.navGroup)) {
        navGroups.set(item.navGroup, []);
      }
      navGroups.get(item.navGroup)?.push(item);
    } else {
      if (!navGroups.has("Quick Links")) {
        navGroups.set("Quick Links", []);
      }
      navGroups.get("Quick Links")?.push(item);
    }
  });

  return (
    <footer className="bg-charcoal text-foreground/70 mt-auto border-t border-border/40" aria-label="Site footer">
      {/* NEWSLETTER STRIP */}
      <div className="border-b border-border/40">
        <div className="container-custom py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <p className="label-gold">Stay in the Know</p>
              <h3 className="heading-sm text-foreground mt-1">
                Subscribe for Seasonal Menus & Events
              </h3>
            </div>
            <div className="flex items-center gap-3">
              <a
                href={`mailto:${business?.email ?? ""}`}
                className="btn btn-outline btn-sm"
              >
                Join Mailing List
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* MAIN GRID */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="flex items-center gap-2.5 mb-5 group"
              aria-label={`${branding?.brand_name ?? "ZT Lounge"} home`}
            >
              <div className="w-10 h-10 rounded-full bg-champagne flex items-center justify-center text-champagne-foreground transition-transform duration-300 group-hover:scale-110">
                <SiteLogo
                  logo={content.logo}
                  brandName={branding?.brand_name ?? "ZT Lounge"}
                  className="w-5 h-5"
                  size="md"
                />
              </div>
              <span className="heading-sm text-foreground tracking-wide">
                {branding?.brand_name ?? "ZT Lounge"}
              </span>
            </Link>
            <p className="text-sm-body text-foreground/60 mb-6 max-w-xs leading-relaxed">
              {business?.footer_blurb ?? "Where every experience is crafted with passion and served with elegance."}
            </p>
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-border/60 flex items-center justify-center text-foreground/60 hover:border-champagne hover:text-champagne transition-all duration-200 text-[0.6rem] font-bold tracking-wider"
              >
                IG
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-border/60 flex items-center justify-center text-foreground/60 hover:border-champagne hover:text-champagne transition-all duration-200 text-[0.6rem] font-bold tracking-wider"
              >
                FB
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="w-9 h-9 rounded-full border border-border/60 flex items-center justify-center text-foreground/60 hover:border-champagne hover:text-champagne transition-all duration-200 text-[0.6rem] font-bold tracking-wider"
              >
                TT
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="label-gold mb-5">Quick Links</h4>
            <ul className="space-y-2.5">
              {Array.from(navGroups.entries()).flatMap(([, items]) => items).map((item) => (
                <li key={item.routePath}>
                  <Link
                    href={item.routePath}
                    className="flex items-center gap-2 text-foreground/60 hover:text-champagne transition-colors duration-200 group"
                  >
                    <span className="w-3 h-[1px] bg-border/40 group-hover:bg-champagne group-hover:w-4 transition-all duration-200" />
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="label-gold mb-5 flex items-center gap-2">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Opening Hours
            </h4>
            <ul className="space-y-2.5">
              <li className="flex items-center justify-between gap-2">
                <span className="text-foreground/60">Mon – Thu</span>
                <span className="text-foreground tabular-nums">11:00 AM – 11:00 PM</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-foreground/60">Fri – Sat</span>
                <span className="text-foreground tabular-nums">10:00 AM – 12:00 AM</span>
              </li>
              <li className="flex items-center justify-between gap-2">
                <span className="text-foreground/60">Sunday</span>
                <span className="text-foreground tabular-nums">10:00 AM – 9:00 PM</span>
              </li>
              <li className="pt-1 border-t border-border/40">
                <Link href="/contact" className="text-champagne hover:underline">
                  Full schedule →
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="label-gold mb-5">Contact Us</h4>
            <ul className="space-y-4">
              {business?.phone && (
                <li>
                  <a href={`tel:${business.phone}`} className="flex items-start gap-3 group">
                    <span className="w-8 h-8 rounded-full border border-border/60 flex items-center justify-center text-foreground/60 group-hover:border-champagne group-hover:text-champagne transition-all duration-200 shrink-0 mt-0.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[0.65rem] tracking-widest uppercase text-border/60 mb-0.5">Reservations</p>
                      <p className="text-xs text-foreground group-hover:text-champagne transition-colors">{business.phone}</p>
                    </div>
                  </a>
                </li>
              )}
              {business?.email && (
                <li>
                  <a href={`mailto:${business.email}`} className="flex items-start gap-3 group">
                    <span className="w-8 h-8 rounded-full border border-border/60 flex items-center justify-center text-foreground/60 group-hover:border-champagne group-hover:text-champagne transition-all duration-200 shrink-0 mt-0.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h16c1.1 0 2 .9 2 2s-1 2-2 2H4c-1.1 0-2-.9-2-2s1-2 2-2zM4 20v-2c0-1.1.9-2 2-2h2a2 2 0 002 2v2h16V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2h12a2 2 0 002-2v-6h-2v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6h-2v6a2 2 0 01-2 2H4c-1.1 0-2-.9-2-2z" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-[0.65rem] tracking-widest uppercase text-border/60 mb-0.5">Email</p>
                      <p className="text-xs text-foreground group-hover:text-champagne transition-colors">{business.email}</p>
                    </div>
                  </a>
                </li>
              )}
              <li className="flex items-start gap-3">
                <span className="w-8 h-8 rounded-full border border-border/60 flex items-center justify-center text-foreground/60 shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <div>
                  <p className="text-[0.65rem] tracking-widest uppercase text-border/60 mb-0.5">Address</p>
                  <p className="text-xs text-foreground/80 leading-snug">{business?.city ?? "Meru, Kenya"}</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* BOTTOM BAR */}
      <div className="border-t border-border/40">
        <div className="container-custom py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="caption text-center text-foreground/50">
            © {year} {branding?.brand_name ?? "ZT Lounge"}. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="#" className="caption text-foreground/50 hover:text-champagne transition-colors duration-200">
              Privacy Policy
            </Link>
            <Link href="#" className="caption text-foreground/50 hover:text-champagne transition-colors duration-200">
              Terms of Service
            </Link>
          </div>
          <p className="caption text-foreground/50">
            Crafted with <span className="text-champagne">♥</span> in Meru
          </p>
        </div>
      </div>
    </footer>
  );
}