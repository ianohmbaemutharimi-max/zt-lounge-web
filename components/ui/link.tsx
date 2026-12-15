"use client";

import * as React from "react";
import Link from "next/link";
import { cva, type VariantProps } from "class-variance-authority";
import classNames from "clsx";

const linkVariants = cva(
  "inline-flex items-center gap-1 transition-all duration-200 ease-out font-medium text-sm",
  {
    variants: {
      variant: {
        default: "text-foreground hover:text-champagne",
        primary: "text-champagne hover:text-champagne/80",
        secondary: "text-secondary-foreground hover:text-foreground",
        underline: "text-foreground hover:text-champagne border-b border-transparent hover:border-champagne",
        ghost: "text-foreground hover:text-champagne",
      },
      size: {
        sm: "text-xs",
        default: "text-sm",
        lg: "text-base",
      },
      weight: {
        regular: "font-normal",
        medium: "font-medium",
        semibold: "font-semibold",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
      weight: "medium",
    },
  }
);

interface LinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof linkVariants> {
  href: string;
}

const LinkComponent = React.forwardRef<HTMLAnchorElement, LinkProps>(
  ({ className, variant, size, weight, ...props }, ref) => {
    return (
      <Link
        ref={ref}
        className={classNames(linkVariants({ variant, size, weight, className }))}
        {...props}
      />
    );
  }
);
LinkComponent.displayName = "Link";

export { LinkComponent as Link, linkVariants };