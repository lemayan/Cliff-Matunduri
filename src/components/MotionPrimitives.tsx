"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import type { PortraitAsset } from "@/content/profile";

export function EditorialReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function PortraitFrame({
  portrait,
  priority = false,
  sizes,
  showCaption = true,
  aspectOverride,
  objectPositionClass = "object-top",
  className = "",
}: {
  portrait: PortraitAsset;
  priority?: boolean;
  sizes: string;
  showCaption?: boolean;
  aspectOverride?: string;
  objectPositionClass?: string;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();
  const aspectClass = aspectOverride ?? portrait.aspectClass;

  return (
    <figure className={`group relative ${className}`}>
      <motion.div
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.99 }}
        whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.08 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="relative overflow-hidden border border-[var(--border-subtle)] bg-[var(--frame-matte)] p-1.5 shadow-[var(--shadow-editorial)] sm:p-2.5 lg:p-3"
      >
        <div className={`relative w-full overflow-hidden ${aspectClass}`}>
          <Image
            src={portrait.src}
            alt={portrait.alt}
            fill
            priority={priority}
            sizes={sizes}
            quality={90}
            className={`object-cover ${objectPositionClass} transition-transform duration-700 ease-out group-hover:scale-[1.015]`}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
          />
        </div>
      </motion.div>
      {showCaption && (
        <figcaption className="mt-2.5 border-l border-[var(--accent-gold)] pl-3 text-xs leading-relaxed text-[var(--text-muted)] lg:mt-3.5">
          {portrait.caption}
        </figcaption>
      )}
    </figure>
  );
}

export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <section className="editorial-surface-grain border-b border-[var(--border-subtle)]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:px-8 sm:py-14 lg:px-12 lg:py-24">
        <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)] lg:text-xs lg:tracking-[0.24em]">
          {eyebrow}
        </p>
        <h1 className="font-editorial mt-2.5 max-w-4xl text-[2.2rem] font-medium leading-[1.08] text-[var(--text-primary)] sm:text-5xl lg:mt-4 lg:text-6xl">
          {title}
        </h1>
        <div className="gold-rule mt-4 max-w-xl lg:mt-8" />
        <p className="mt-3.5 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:mt-6 lg:text-lg">
          {description}
        </p>
      </div>
    </section>
  );
}
