import Image from "next/image";
import Link from "next/link";
import { MediaAsset } from "@/types/content.types";

interface SiteLogoProps {
  logo?: MediaAsset | null;
  brandName?: string;
  className?: string;
  showText?: boolean;
  size?: "sm" | "md" | "lg";
  asLink?: boolean;
}

export function SiteLogo({ 
  logo, 
  brandName = "ZT Lounge", 
  className = "",
  showText = true,
  size = "md"
}: SiteLogoProps) {
  const logoUrl = logo?.public_url;
  const logoAlt = logo?.alt_text ?? `${brandName} logo`;
  
  const sizeClasses = {
    sm: "h-8 w-8 rounded-square",
    md: "h-10 w-10 rounded-square",
    lg: "h-12 w-12 rounded-square",
  };

  const textSizeClasses = {
    sm: "text-sm",
    md: "text-base",
    lg: "text-lg"
  };

  return (
    <Link href="/" className={`flex items-center gap-2 ${className}`}>
      {logoUrl ? (
        <Image
          src={logoUrl}
          alt={logoAlt}
          width={size === "sm" ? 32 : size === "md" ? 40 : 48}
          height={size === "sm" ? 32 : size === "md" ? 40 : 48}
          className={`${sizeClasses[size]} object-contain`}
          priority
        />
      ) : (
        <div className={`${sizeClasses[size]} bg-champagne/10 rounded flex items-center justify-center`}>
          <span className="font-bold text-champagne">{brandName.charAt(0)}</span>
        </div>
      )}
      {showText && (
        <span className={`${textSizeClasses[size]} font-semibold text-foreground font-serif`}>
          {brandName}
        </span>
      )}
    </Link>
  );
}