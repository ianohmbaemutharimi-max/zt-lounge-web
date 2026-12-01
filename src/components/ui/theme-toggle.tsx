"use client";

import { useState, useEffect } from "react";

/** ThemeToggle - toggles light-mode class on <html> and persists to localStorage.
 *  Uses moon/sun icons. No ".dark" class is used.
 *  Tailwind variant for .light-mode is handled via the CSS tokens and layout theme mechanism.
 */
export function ThemeToggle() {
  const [isLight, setIsLight] = useState<boolean>(() => {
    if (typeof window !== "undefined") {
      return document.documentElement.classList.contains("light-mode");
    }
    return false;
  });

  useEffect(() => {
    // Initialize from localStorage on mount
    const stored = typeof localStorage !== "undefined" ? localStorage.getItem("zt-theme") : null;
    if (stored === "light") {
      setIsLight(true);
      document.documentElement.classList.add("light-mode");
    } else {
      document.documentElement.classList.remove("light-mode");
    }

    // Sync on storage change
    const handleStorage = (e: StorageEvent) => {
      if (e.key === "zt-theme") {
        if (e.newValue === "light") {
          setIsLight(true);
          document.documentElement.classList.add("light-mode");
        } else {
          setIsLight(false);
          document.documentElement.classList.remove("light-mode");
        }
      }
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const toggleTheme = () => {
    setIsLight(!isLight);
    if (isLight) {
      document.documentElement.classList.remove("light-mode");
      typeof localStorage !== "undefined" && localStorage.setItem("zt-theme", "dark");
    } else {
      document.documentElement.classList.add("light-mode");
      typeof localStorage !== "undefined" && localStorage.setItem("zt-theme", "light");
    }
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark mode" : "Switch to light mode"}
      className="rounded-full w-10 h-10 flex items-center justify-center transition-transform duration-200 hover:rotate-30"
    >
      {isLight ? (
        // Sun icon for light mode
        (
          <svg
            className="w-5 h-5 text-yellow-500"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 2a1 1 0 011 1v2a1 1 0 1 1-2 0V3a1 1 0 011-1zm5.66 2.34a1 1 0 011.41 0l1.42 1.42a1 1 0 01-1.41 1.41L18.24 11h2.15a1 1 0 1 1 0 2.15h-2.15l1.26 1.26a1 1 0 01-1.41 1.41L15.19 15h-5.82l-1.25-1.25a1 1 0 01-1.41-1.41L7.56 10H4.06l1.66-1.66a1 1 0 011.41-1.41zM3.5 11.5l1.25 2.25h14.5l1.25-2.25H3.5zm6.75-5.25a2.75 2.75 0 100 5.5 2.75 2.75 0 000-5.5z" />
          </svg>
        )
      ) : (
        // Moon icon for dark mode
        (
          <svg
            className="w-5 h-5 text-gray-800"
            viewBox="0 0 24 24"
            fill="currentColor"
          >
            <path d="M12 8c1.1 0 2 .9 2 2h4c0-1.1.89-2 2-2-1.5 0-2.74-1.07-3.5-2.5C10.7 9.1 9.6 8 8 8 5.6 8 2.3 11.5 2.3 14c0 .7.3 1.4 1 2h2c.7 0 1.5-.8 2-1.5 0-1.4 1.4-2.5 3.5-2.5 1.1 0 2-.9 2-2h-4c1.1 0 2-.9 2-2m0 2c3.3 0 6 2.7 6 6 s-2.7 6-6 6-6-2.6-6-6 2.7-6 6-6z" />
          </svg>
        )
      )}
    </button>
  );
}