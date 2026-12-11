import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MobileDisclosureBlock, MobileReadMore } from "@/components/MobileDisclosure";
import { EditorialReveal, PageHeader, PortraitFrame } from "@/components/MotionPrimitives";
import { ABOUT_CONTENT, PORTRAITS } from "@/content/profile";
import { buildPageMetadata } from "@/lib/seo";
import {
  ADMISSION_DATE_DISPLAY,
  BRAND_NAME,
  FULL_LEGAL_NAME,
  PROFESSIONAL_DESIGNATION,
} from "@/lib/site";

export const metadata = buildPageMetadata({
  title: "About",
  description:
    "Biography, legal philosophy, institutional engagements, and 11 December 2026 Bar admission milestone of Cliff Matunduri, Advocate of the High Court of Kenya.",
  path: "/about",
});

export default function AboutPage() {
  const [leadParagraph, ...remainingParagraphs] = ABOUT_CONTENT.paragraphs;

  return (
    <>
      <PageHeader
        eyebrow="Biography & Philosophy"
        title={BRAND_NAME}
        description={`${PROFESSIONAL_DESIGNATION} working across corporate advisory, institutional governance, nonprofit regulation, data protection, and constructive dispute resolution.`}
      />

      {/* Editorial Biography Section */}
      <section className="border-b border-[var(--border-subtle)] py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:gap-16">
            {/* Sidebar: Compact side-by-side card on mobile, sticky portrait + ledger on desktop */}
            <div className="lg:col-span-5">
              <div className="lg:sticky lg:top-28">
                <div className="grid grid-cols-[112px_1fr] items-center gap-4 sm:grid-cols-[156px_1fr] sm:gap-6 lg:block">
                  <div className="lg:max-w-none">
                    <PortraitFrame
                      portrait={PORTRAITS.about}
                      priority
                      showCaption={false}
                      sizes="(max-width: 639px) 112px, (max-width: 1023px) 156px, 36vw"
                    />
                  </div>

                  {/* Mobile inline key credentials */}
                  <dl className="space-y-2 text-xs sm:space-y-2.5 sm:text-sm lg:hidden">
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Full Name
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">{FULL_LEGAL_NAME}</dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Bar Admission
                      </dt>
                      <dd className="font-medium text-[var(--accent-gold-text)]">
                        {ADMISSION_DATE_DISPLAY}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                        Chambers
                      </dt>
                      <dd className="font-medium text-[var(--text-primary)]">
                        Hashim &amp; Lesaigor Associates Advocates
                      </dd>
                    </div>
                  </dl>
                </div>

                {/* Desktop portrait caption + full ledger (unchanged) */}
                <p className="mt-3.5 hidden border-l border-[var(--accent-gold)] pl-3 text-xs leading-relaxed text-[var(--text-muted)] lg:block">
                  {PORTRAITS.about.caption}
                </p>

                <dl className="mt-8 hidden divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] text-sm lg:block">
                  <div className="flex justify-between gap-4 py-3.5">
                    <dt className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Full Name
                    </dt>
                    <dd className="text-right font-medium text-[var(--text-primary)]">
                      {FULL_LEGAL_NAME}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3.5">
                    <dt className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Designation
                    </dt>
                    <dd className="text-right font-medium text-[var(--text-primary)]">
                      {PROFESSIONAL_DESIGNATION}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3.5">
                    <dt className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Bar Admission
                    </dt>
                    <dd className="text-right font-medium text-[var(--accent-gold-text)]">
                      {ADMISSION_DATE_DISPLAY}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 py-3.5">
                    <dt className="text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      Chambers
                    </dt>
                    <dd className="text-right font-medium text-[var(--text-primary)]">
                      Hashim &amp; Lesaigor Associates Advocates
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Biography Copy with Mobile Read-More */}
            <div className="lg:col-span-7">
              <EditorialReveal>
                <h2 className="font-editorial text-2xl font-medium leading-tight text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
                  {ABOUT_CONTENT.leadHeading}
                </h2>
                <div className="gold-rule mt-4 max-w-xs lg:mt-6" />

                <div className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base lg:mt-8 lg:space-y-6 lg:leading-[1.8]">
                  <p>{leadParagraph}</p>
                  <MobileReadMore expandLabel="Read full biography" collapseLabel="Collapse biography">
                    {remainingParagraphs.map((paragraph) => (
                      <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                    ))}
                  </MobileReadMore>
                </div>
              </EditorialReveal>

              {/* Approach to Practice: Compact expandable items on mobile, editorial blocks on desktop */}
              <EditorialReveal delay={0.08}>
                <div className="mt-9 border-t border-[var(--border-subtle)] pt-8 lg:mt-14 lg:pt-12">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)] lg:text-xs lg:tracking-[0.24em]">
                    Approach to Legal Practice
                  </p>

                  {/* Mobile collapsible list */}
                  <div className="mt-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:hidden">
                    {ABOUT_CONTENT.philosophyPoints.map((point, index) => (
                      <div key={point.label} className="py-3.5">
                        <MobileDisclosureBlock
                          eyebrow={`0${index + 1}`}
                          title={point.label}
                          defaultOpen={index === 0}
                        >
                          <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                            {point.detail}
                          </p>
                        </MobileDisclosureBlock>
                      </div>
                    ))}
                  </div>

                  {/* Desktop editorial list (unchanged) */}
                  <div className="mt-8 hidden space-y-8 lg:block">
                    {ABOUT_CONTENT.philosophyPoints.map((point, index) => (
                      <div
                        key={point.label}
                        className="border-l border-[var(--accent-gold-line)] pl-6"
                      >
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                          0{index + 1}
                        </p>
                        <h3 className="font-editorial mt-1 text-2xl font-medium text-[var(--text-primary)]">
                          {point.label}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                          {point.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Admission to the Bar Section */}
      <section
        id="admission-milestone"
        className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-10 sm:py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Compact Mobile & Tablet layout */}
          <div className="lg:hidden">
            <div className="grid grid-cols-[104px_1fr] items-center gap-4 sm:grid-cols-[150px_1fr] sm:gap-6">
              <PortraitFrame
                portrait={PORTRAITS.admissionFormal}
                showCaption={false}
                sizes="(max-width: 639px) 104px, 150px"
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-text)]">
                  Bar Admission · {ABOUT_CONTENT.admissionSection.eyebrow}
                </p>
                <h2 className="font-editorial mt-1.5 text-2xl font-medium leading-tight text-[var(--text-primary)] sm:text-3xl">
                  {ABOUT_CONTENT.admissionSection.heading}
                </h2>
              </div>
            </div>

            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {ABOUT_CONTENT.admissionSection.body.map((paragraph) => (
                <p key={paragraph.slice(0, 28)}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/expertise"
                className="inline-flex min-h-10 items-center gap-2 bg-[var(--btn-primary-bg)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                Practice Areas
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/experience"
                className="inline-flex min-h-10 items-center gap-2 border border-[var(--btn-secondary-border)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors hover:border-[var(--btn-secondary-hover-border)] hover:text-[var(--accent-gold-text)]"
              >
                Experience
              </Link>
            </div>
          </div>

          {/* Desktop 12-column split (unchanged) */}
          <div className="hidden items-center gap-16 lg:grid lg:grid-cols-12">
            <div className="lg:col-span-7">
              <EditorialReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-gold-text)]">
                  Bar Admission Milestone · {ABOUT_CONTENT.admissionSection.eyebrow}
                </p>
                <h2 className="font-editorial mt-4 text-5xl font-medium leading-tight text-[var(--text-primary)]">
                  {ABOUT_CONTENT.admissionSection.heading}
                </h2>
                <div className="gold-rule mt-7 max-w-sm" />
                <div className="mt-7 space-y-5 text-base leading-relaxed text-[var(--text-secondary)]">
                  {ABOUT_CONTENT.admissionSection.body.map((paragraph) => (
                    <p key={paragraph.slice(0, 28)}>{paragraph}</p>
                  ))}
                </div>

                <div className="mt-10 flex flex-wrap gap-4">
                  <Link
                    href="/expertise"
                    className="inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                  >
                    Explore Practice Areas
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/experience"
                    className="inline-flex items-center gap-2 border border-[var(--btn-secondary-border)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:border-[var(--btn-secondary-hover-border)] hover:text-[var(--accent-gold-text)]"
                  >
                    Professional Experience
                  </Link>
                </div>
              </EditorialReveal>
            </div>

            <div className="lg:col-span-5">
              <PortraitFrame portrait={PORTRAITS.admissionFormal} sizes="36vw" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
