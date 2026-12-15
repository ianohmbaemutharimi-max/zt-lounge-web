import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand Colors - Luxury Hospitality Palette
        primary: {
          50: "#FBF9F5",
          100: "#F5F1E9",
          200: "#E8E4D8",
          300: "#D4CCC0",
          400: "#C6A875",
          500: "#A07840",
          600: "#7A592F",
          700: "#543D1F",
          800: "#2E1F0F",
          900: "#171916",
        },
        champagne: {
          50: "#FBF9F5",
          100: "#F5F1E9",
          200: "#E8E4D8",
          300: "#D4CCC0",
          400: "#C6A875",
          500: "#A07840",
          600: "#7A592F",
          700: "#543D1F",
          800: "#2E1F0F",
          900: "#171916",
        },
        charcoal: {
          50: "#FBF9F5",
          100: "#F5F1E9",
          200: "#E8E4D8",
          300: "#D4CCC0",
          400: "#C6A875",
          500: "#A07840",
          600: "#7A592F",
          700: "#543D1F",
          800: "#2E1F0F",
          900: "#171916",
        },
        ivory: {
          50: "#FBF9F5",
          100: "#F5F1E9",
          200: "#E8E4D8",
          300: "#D4CCC0",
          400: "#C6A875",
          500: "#A07840",
          600: "#7A592F",
          700: "#543D1F",
          800: "#2E1F0F",
          900: "#171916",
        },
        
        // Semantic Colors
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--ivory)",
          foreground: "var(--foreground)",
        },
        cardBorder: "var(--border)",
        
        // Legacy CSS Variable Mapping
        'champagne-accent': '#C6A875',
        'champagne-foreground': '#171916',
        'charcoal-primary': '#171916',
        'ivory-background': '#F5F1E9',
        'alternate-background': '#F4F1EA',
        'border-default': '#E8E4D8',
        'ring-accent': '#C6A875',
      },
      
      fontFamily: {
        sans: ["DM Sans", "system-ui", "sans-serif"],
        serif: ["Cormorant Garamond", "Playfair Display", "serif"],
        mono: ["DM Mono", "system-ui", "monospace"],
      },
      
      fontSize: {
        'xs': ['0.6875rem', { lineHeight: '1.2' }],
        'sm': ['0.875rem', { lineHeight: '1.4' }],
        'base': ['1rem', { lineHeight: '1.5' }],
        'lg': ['1.125rem', { lineHeight: '1.6' }],
        'xl': ['1.25rem', { lineHeight: '1.7' }],
        '2xl': ['1.5rem', { lineHeight: '1.8' }],
        '3xl': ['1.875rem', { lineHeight: '1.9' }],
        '4xl': ['2.25rem', { lineHeight: '2' }],
        '5xl': ['3rem', { lineHeight: '1.05' }],
        '6xl': ['3.75rem', { lineHeight: '1.05' }],
        '7xl': ['4.5rem', { lineHeight: '1.05' }],
        '8xl': ['6rem', { lineHeight: '1.05' }],
        '9xl': ['8rem', { lineHeight: '1.05' }],
      },
      
      fontWeight: {
        light: 300,
        regular: 400,
        medium: 500,
        semibold: 600,
        bold: 700,
        extrabold: 800,
      },
      
      lineHeight: {
        tight: 1.1,
        snug: 1.25,
        normal: 1.5,
        relaxed: 1.625,
        loose: 2,
      },
      
      letterSpacing: {
        tight: '-0.02em',
        normal: '0em',
        wide: '0.05em',
        wider: '0.1em',
        widest: '0.2em',
      },
      
      spacing: {
        '7xl': '96px',
        '8xl': '128px',
        '9xl': '160px',
        '10xl': '192px',
        '11xl': '224px',
        '12xl': '256px',
        '13xl': '288px',
        '14xl': '320px',
        '15xl': '352px',
        '16xl': '384px',
      },
      
      borderRadius: {
        none: '0',
        sm: '0.125rem',
        DEFAULT: '0.25rem',
        md: '0.375rem',
        lg: '0.5rem',
        xl: '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        full: '9999px',
      },
      
      borderWidth: {
        DEFAULT: '1px',
        2: '2px',
        3: '3px',
        4: '4px',
        6: '6px',
      },
      
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        DEFAULT: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
        inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
        none: '0 0 0 0',
      },
      
      animation: {
        'fade-up': 'fadeUp 0.6s ease both',
        'fade-in': 'fadeIn 0.5s ease both',
        'scale-in': 'scaleIn 0.4s ease both',
        'slide-left': 'slideLeft 0.5s ease both',
        'shimmer': 'shimmer 1.5s infinite',
      },
      
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(-32px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      
      transitionTimingFunction: {
        'ease-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-in': 'cubic-bezier(0.4, 0, 1, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'custom': 'cubic-bezier(0.32, 0.72, 0, 1)',
      },
      
      transitionDuration: {
        '150': '150ms',
        '200': '200ms',
        '250': '250ms',
        '300': '300ms',
        '400': '400ms',
        '500': '500ms',
        '600': '600ms',
        '700': '700ms',
      },
      
      aspectRatio: {
        '4/3': '4/3',
        '3/4': '3/4',
        '9/16': '9/16',
        '16/9': '16/9',
        '21/9': '21/9',
        '1/1': '1/1',
      },
      
      screens: {
        '3xs': '320px',
        '2xs': '375px',
        'xs': '390px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1440px',
        '3xl': '1920px',
        '4xl': '2560px',
      },
    },
  },
  plugins: [],
};

export default config;