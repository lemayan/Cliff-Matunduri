import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialReveal, PageHeader } from "@/components/MotionPrimitives";
import { BAR_ADMISSION_MILESTONE, EDUCATION_ITEMS } from "@/content/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Education",
  description:
    "Academic qualifications, professional training, and 11 December 2026 Bar admission milestone of Cliff Matunduri, Advocate of the High Court of Kenya.",
  path: "/education",
});

export default function EducationPage() {
  return (
    <>
      <PageHeader
        eyebrow="Credentials & Formation"
        title="Education & Professional Development"
        description="A multidisciplinary foundation combining substantive Kenyan law, vocational Bar preparation, corporate secretarial studies, and data protection training."
      />

      {/* Distinct Professional Bar Milestone (separated from academic qualifications) */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <EditorialReveal>
            <div className="border border-[var(--border-strong)] bg-[var(--bg-surface-elevated)] p-7 sm:p-10">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-gold-text)]">
                    Professional Milestone · {BAR_ADMISSION_MILESTONE.date}
                  </p>
                  <h2 className="font-editorial mt-3 text-3xl font-medium text-[var(--text-primary)] sm:text-4xl">
                    {BAR_ADMISSION_MILESTONE.title} — {BAR_ADMISSION_MILESTONE.designation}
                  </h2>
                  <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                    {BAR_ADMISSION_MILESTONE.description}
                  </p>
                </div>
                <div className="flex lg:col-span-4 lg:justify-end">
                  <Link
                    href="/about#admission-milestone"
                    className="inline-flex items-center gap-2 border border-[var(--btn-secondary-border)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:border-[var(--btn-secondary-hover-border)] hover:text-[var(--accent-gold-text)]"
                  >
                    Read Admission Note
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>

      {/* Academic & Professional Courses */}
      <section className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <EditorialReveal>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-gold-text)]">
              Academic &amp; Professional Record
            </p>
            <h2 className="font-editorial mt-3 text-3xl font-medium text-[var(--text-primary)] sm:text-4xl">
              Institutions &amp; Qualifications
            </h2>
          </EditorialReveal>

          <div className="mt-12 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {EDUCATION_ITEMS.map((item, idx) => (
              <EditorialReveal key={item.id} delay={idx * 0.05}>
                <article className="grid gap-5 py-8 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-3">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent-gold-text)]">
                      {item.period}
                    </p>
                    <p className="mt-1.5 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                      {item.category}
                    </p>
                  </div>

                  <div className="lg:col-span-5">
                    <h3 className="font-editorial text-2xl font-medium text-[var(--text-primary)] sm:text-[1.7rem]">
                      {item.institution}
                    </h3>
                    <p className="mt-1.5 text-base font-medium text-[var(--text-secondary)]">
                      {item.qualification}
                    </p>
                    {item.distinction && (
                      <p className="mt-2 inline-block border border-[var(--border-strong)] px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-[var(--accent-gold-text)]">
                        {item.distinction}
                      </p>
                    )}
                  </div>

                  <div className="lg:col-span-4">
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.focusNote}
                    </p>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)]">
              Practical Application
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[var(--text-primary)]">
              See how these qualifications inform legal practice.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/experience"
              className="inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              View Experience
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 border border-[var(--btn-secondary-border)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:border-[var(--btn-secondary-hover-border)] hover:text-[var(--accent-gold-text)]"
            >
              Contact Cliff Matunduri
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
