"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

export function ThemeToggle({ className = "" }: { className?: string }) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isLight = mounted ? theme === "light" : false;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isLight ? "Switch to dark theme" : "Switch to light theme"}
      aria-pressed={mounted ? isLight : undefined}
      title={isLight ? "Switch to dark theme" : "Switch to light theme"}
      className={`group relative inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-text)] ${className}`}
    >
      <span className="sr-only">
        {isLight ? "Switch to dark theme" : "Switch to light theme"}
      </span>
      <Sun
        className="theme-icon-sun h-4 w-4 transition-transform duration-300 group-hover:rotate-12"
        strokeWidth={1.6}
        aria-hidden="true"
      />
      <Moon
        className="theme-icon-moon h-4 w-4 transition-transform duration-300 group-hover:-rotate-12"
        strokeWidth={1.6}
        aria-hidden="true"
      />
    </button>
  );
}
