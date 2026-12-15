"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import classNames from "clsx";

const headingVariants = cva(
  "font-serif tracking-tight transition-colors duration-200",
  {
    variants: {
      variant: {
        display: "text-4xl md:text-6xl lg:text-7xl font-light leading-none",
        xl: "text-3xl md:text-5xl lg:text-6xl font-medium leading-tight",
        lg: "text-2xl md:text-4xl lg:text-5xl font-medium leading-tight",
        md: "text-xl md:text-3xl lg:text-4xl font-semibold leading-tight",
        sm: "text-lg md:text-2xl lg:text-3xl font-semibold leading-tight",
        xs: "text-base md:text-xl lg:text-2xl font-medium leading-tight",
      },
      color: {
        default: "text-foreground",
        champagne: "text-champagne",
        secondary: "text-secondary-foreground",
        muted: "text-muted-foreground",
        inverse: "text-background",
      },
      align: {
        left: "text-left",
        center: "text-center",
        right: "text-right",
      },
      weight: {
        light: "font-light",
        regular: "font-normal",
        medium: "font-medium",
        semibold: "font-semibold",
        bold: "font-bold",
      },
    },
    defaultVariants: {
      variant: "md",
      color: "default",
      align: "left",
      weight: "regular",
    },
  }
);

type HeadingProps = React.HTMLAttributes<HTMLHeadingElement> &
  VariantProps<typeof headingVariants> & {
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
  };

const Heading = React.forwardRef<HTMLHeadingElement, HeadingProps>(
  ({ className, variant, color, align, weight, as: Component = "h2", ...props }, ref) => (
    <Component
      ref={ref}
      className={classNames(headingVariants({ variant, color, align, weight }), className)}
      {...props}
    />
  )
);
Heading.displayName = "Heading";

// Eyebrow component for section titles
const eyebrowVariants = cva(
  "flex items-center gap-3 mb-4 text-sm font-medium tracking-wider text-champagne",
  {
    variants: {
      variant: {
        default: "gap-3",
        small: "gap-2 text-xs",
        large: "gap-4 text-base",
      },
      align: {
        left: "flex-row",
        center: "flex-row justify-center",
        right: "flex-row justify-end",
      },
    },
    defaultVariants: {
      variant: "default",
      align: "left",
    },
  }
);

type EyebrowProps = React.HTMLAttributes<HTMLDivElement> &
  VariantProps<typeof eyebrowVariants>;

const Eyebrow = React.forwardRef<HTMLDivElement, EyebrowProps>(
  ({ className, variant, align, ...props }, ref) => (
    <div
      ref={ref}
      className={classNames(eyebrowVariants({ variant, align }), className)}
      {...props}
    />
  )
);
Eyebrow.displayName = "Eyebrow";

export { Heading, headingVariants, Eyebrow, eyebrowVariants };