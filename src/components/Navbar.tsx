"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, X } from "lucide-react";
import { useEffect, useState } from "react";
import {
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_WHATSAPP_HREF,
  NAV_ITEMS,
  PROFESSIONAL_DESIGNATION,
} from "@/lib/site";
import { MonogramMark } from "./MonogramMark";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const mobileOpen = openForPath === pathname;

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpenForPath(null);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--nav-backdrop)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:h-20 lg:gap-4 lg:px-12">
        <Link
          href="/"
          className="group flex min-w-0 items-center gap-2.5 text-[var(--text-primary)] transition-opacity hover:opacity-90 sm:gap-3.5"
        >
          <MonogramMark className="h-8 w-8 shrink-0 text-[var(--accent-gold)] transition-transform duration-300 group-hover:scale-[1.03] sm:h-9 sm:w-9" />
          <div className="flex min-w-0 flex-col leading-none">
            <span className="font-editorial truncate text-[1.15rem] font-semibold tracking-[0.02em] sm:text-xl lg:text-[1.35rem]">
              {BRAND_NAME}
            </span>
            <span className="mt-1 truncate text-[8.5px] font-medium uppercase tracking-[0.11em] text-[var(--text-muted)] sm:text-[10px] sm:tracking-[0.2em]">
              {PROFESSIONAL_DESIGNATION}
            </span>
          </div>
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 lg:flex xl:gap-2"
        >
          {NAV_ITEMS.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-3 py-2 text-[13px] font-medium uppercase tracking-[0.14em] transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--accent-gold-text)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3 bottom-0.5 h-[1.5px] bg-[var(--accent-gold)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          <ThemeToggle className="h-9 w-9 lg:h-10 lg:w-10" />

          <button
            type="button"
            onClick={() => setOpenForPath((current) => (current === pathname ? null : pathname))}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" strokeWidth={1.6} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpenForPath(null)}
            className="fixed inset-x-0 bottom-0 top-16 z-30 bg-black/55 backdrop-blur-[2px] lg:hidden"
          />
          <div
            id="mobile-navigation-drawer"
            className="fixed inset-x-0 top-16 z-40 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-[var(--border-strong)] border-t border-t-[var(--border-subtle)] bg-[var(--bg-primary)] px-5 py-5 shadow-[var(--shadow-editorial)] lg:hidden"
          >
            <nav aria-label="Mobile navigation" className="mx-auto flex max-w-lg flex-col">
              <ul className="divide-y divide-[var(--border-subtle)]">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive =
                    item.href === "/"
                      ? pathname === "/"
                      : pathname === item.href || pathname.startsWith(`${item.href}/`);
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={() => setOpenForPath(null)}
                        aria-current={isActive ? "page" : undefined}
                        className={`flex min-h-11 items-baseline justify-between py-2.5 transition-colors ${
                          isActive
                            ? "text-[var(--accent-gold-text)]"
                            : "text-[var(--text-primary)] hover:text-[var(--accent-gold-text)]"
                        }`}
                      >
                        <span className="font-editorial text-[1.35rem] font-medium">
                          {item.label}
                        </span>
                        <span className="text-[11px] tracking-[0.2em] text-[var(--text-muted)]">
                          0{idx + 1}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--border-strong)] pt-4 text-xs text-[var(--text-secondary)]">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
                >
                  {CONTACT_EMAIL}
                </a>
                <a
                  href={CONTACT_PHONE_HREF}
                  className="underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
                <a
                  href={CONTACT_WHATSAPP_HREF}
                  className="inline-flex items-center gap-1.5 underline-offset-4 hover:text-[var(--text-primary)] hover:underline"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </nav>
          </div>
        </>
      )}
    </header>
  );
}
