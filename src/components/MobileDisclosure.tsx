"use client";

import React, { useId, useState } from "react";
import { ChevronDown, Minus, Plus } from "lucide-react";

export function MobileReadMore({
  children,
  expandLabel = "Read full biography",
  collapseLabel = "Show less",
}: {
  children: React.ReactNode;
  expandLabel?: string;
  collapseLabel?: string;
}) {
  const [expanded, setExpanded] = useState(false);
  const contentId = useId();

  return (
    <div>
      <div
        id={contentId}
        className={`${expanded ? "block" : "hidden"} space-y-4 lg:block lg:space-y-6`}
      >
        {children}
      </div>

      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-expanded={expanded}
        aria-controls={contentId}
        className="mt-4 inline-flex min-h-11 items-center gap-2 border-b border-[var(--accent-gold)] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold-text)] transition-colors hover:text-[var(--text-primary)] lg:hidden"
      >
        <span>{expanded ? collapseLabel : expandLabel}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 transition-transform duration-200 ${
            expanded ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
    </div>
  );
}

export function MobileDisclosureBlock({
  eyebrow,
  title,
  subtitle,
  preview,
  defaultOpen = false,
  children,
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  preview?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-start justify-between gap-4 py-1 text-left"
      >
        <div className="min-w-0 flex-1">
          {eyebrow && (
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold-text)]">
              {eyebrow}
            </p>
          )}
          <h3 className="font-editorial mt-1 text-[1.4rem] font-medium leading-snug text-[var(--text-primary)] sm:text-2xl">
            {title}
          </h3>
          {subtitle && (
            <p className="mt-0.5 text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
              {subtitle}
            </p>
          )}
          {preview && !open && (
            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[var(--text-secondary)]">
              {preview}
            </p>
          )}
        </div>
        <span
          aria-hidden="true"
          className="mt-1 inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[var(--border-subtle)] text-[var(--accent-gold-text)] transition-colors"
        >
          {open ? <Minus className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
        </span>
      </button>

      <div id={panelId} hidden={!open} className={open ? "mt-4 block" : "hidden"}>
        {children}
      </div>
    </div>
  );
}
