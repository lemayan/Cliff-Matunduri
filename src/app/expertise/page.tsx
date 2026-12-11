import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MobileDisclosureBlock } from "@/components/MobileDisclosure";
import { EditorialReveal, PageHeader, PortraitFrame } from "@/components/MotionPrimitives";
import { EXPERTISE_AREAS, PORTRAITS } from "@/content/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Expertise",
  description:
    "Areas of legal practice and advisory expertise of Cliff Matunduri, Advocate of the High Court of Kenya: family business mediation, corporate governance, PBO compliance, quality & risk management, company secretarial services, and data protection.",
  path: "/expertise",
});

export default function ExpertisePage() {
  return (
    <>
      <PageHeader
        eyebrow="Practice & Advisory"
        title="Areas of Practice & Expertise"
        description="Structured legal counsel across enterprise governance, company secretarial compliance, Public Benefit Organizations regulation, risk management, data protection, and private mediation."
      />

      <section className="border-b border-[var(--border-subtle)] py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            {/* Editorial Sidebar: Compact thumbnail strip on mobile, sticky portrait + index on desktop */}
            <aside className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                {/* Mobile & Tablet compact header */}
                <div className="grid grid-cols-[96px_1fr] items-center gap-4 border-b border-[var(--border-subtle)] pb-6 sm:grid-cols-[128px_1fr] sm:gap-6 lg:hidden">
                  <PortraitFrame
                    portrait={PORTRAITS.editorial}
                    priority
                    showCaption={false}
                    sizes="(max-width: 639px) 96px, 128px"
                  />
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-text)]">
                      Six Core Mandates
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                      Tap any practice area below to inspect specific regulatory and advisory
                      capabilities.
                    </p>
                  </div>
                </div>

                {/* Desktop Sidebar (unchanged) */}
                <div className="hidden lg:block">
                  <PortraitFrame portrait={PORTRAITS.editorial} priority sizes="30vw" />

                  <nav
                    aria-label="Expertise index"
                    className="mt-10 border-t border-[var(--border-subtle)] pt-6"
                  >
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)]">
                      Practice Index
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm">
                      {EXPERTISE_AREAS.map((area) => (
                        <li key={area.id}>
                          <a
                            href={`#${area.id}`}
                            className="group flex items-baseline gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
                          >
                            <span className="font-editorial text-base text-[var(--accent-gold-text)]">
                              {area.number}
                            </span>
                            <span className="border-b border-transparent transition-colors group-hover:border-[var(--accent-gold-line)]">
                              {area.shortTitle}
                            </span>
                          </a>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              </div>
            </aside>

            {/* Editorial Practice Ledger (Collapsible on mobile, expanded on desktop) */}
            <div className="divide-y divide-[var(--border-subtle)] lg:col-span-8">
              {EXPERTISE_AREAS.map((area, idx) => (
                <EditorialReveal
                  key={area.id}
                  delay={idx * 0.03}
                  className="scroll-mt-24 py-4 first:pt-0 lg:scroll-mt-28 lg:py-10"
                >
                  <article id={area.id}>
                    {/* Mobile progressive disclosure */}
                    <div className="lg:hidden">
                      <MobileDisclosureBlock
                        eyebrow={`Practice Area · ${area.number}`}
                        title={area.title}
                        preview={area.lead}
                        defaultOpen={idx === 0}
                      >
                        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                          {area.lead}
                        </p>
                        <ul className="mt-4 space-y-2.5">
                          {area.capabilities.map((capability) => (
                            <li
                              key={capability}
                              className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-gold)]"
                              />
                              <span>{capability}</span>
                            </li>
                          ))}
                        </ul>
                      </MobileDisclosureBlock>
                    </div>

                    {/* Desktop editorial view (unchanged) */}
                    <div className="hidden lg:block">
                      <div className="flex flex-wrap items-baseline gap-4">
                        <span className="font-editorial text-4xl text-[var(--accent-gold-text)]">
                          {area.number}
                        </span>
                        <h2 className="font-editorial text-3xl font-medium text-[var(--text-primary)]">
                          {area.title}
                        </h2>
                      </div>

                      <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-secondary)]">
                        {area.lead}
                      </p>

                      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                        {area.capabilities.map((capability) => (
                          <li
                            key={capability}
                            className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-secondary)]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-gold)]"
                            />
                            <span>{capability}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </article>
                </EditorialReveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[var(--bg-secondary)] py-10 sm:py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 px-5 sm:px-8 lg:flex-row lg:items-center lg:gap-6 lg:px-12">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-text)] lg:text-xs lg:tracking-[0.22em]">
              Advisory Mandates
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl lg:mt-2">
              Require structured legal or governance guidance?
            </h2>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center gap-2.5 bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] lg:px-7 lg:py-3.5"
          >
            Initiate Correspondence
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
