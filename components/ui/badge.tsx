"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import classNames from "clsx";

const badgeVariants = cva(
  "inline-flex items-center gap-1 rounded-full font-semibold tracking-wide text-xs transition-all duration-200 ease-out",
  {
    variants: {
      variant: {
        default: "bg-champagne text-champagne-foreground/90",
        secondary: "bg-secondary text-secondary-foreground",
        outline: "border border-border text-foreground",
        ghost: "bg-transparent text-foreground hover:bg-champagne/10",
        champagne: "bg-champagne/15 text-champagne border border-champagne/30",
        charcoal: "bg-charcoal/90 text-charcoal-foreground",
      },
      size: {
        sm: "px-2 py-1 text-xs",
        default: "px-3 py-1.5",
        lg: "px-4 py-2 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

const Badge = React.forwardRef<HTMLDivElement, BadgeProps>(
  ({ className, variant, size, ...props }, ref) => (
    <div
      ref={ref}
      className={classNames(badgeVariants({ variant, size }), className)}
      {...props}
    />
  )
);
Badge.displayName = "Badge";

export { Badge, badgeVariants };