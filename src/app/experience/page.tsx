import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EditorialReveal, PageHeader } from "@/components/MotionPrimitives";
import { BAR_ADMISSION_MILESTONE, EXPERIENCE_ITEMS } from "@/content/profile";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Experience",
  description:
    "Chronological legal and governance experience of Cliff Matunduri, Advocate of the High Court of Kenya: Hashim & Lesaigor Associates Advocates, Innovate4Change, Lawyers Hub Africa Lawtech Programme, and Milimani Law Courts.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <>
      <PageHeader
        eyebrow="Professional Chronology"
        title="Experience"
        description="Legal practice, civic policy leadership, lawtech regulatory research, and judicial exposure across Kenya's legal and institutional landscape."
      />

      {/* Bar Admission Banner */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)]">
              Standing at the Bar · {BAR_ADMISSION_MILESTONE.date}
            </p>
            <p className="font-editorial mt-1 text-2xl font-medium text-[var(--text-primary)]">
              {BAR_ADMISSION_MILESTONE.designation}
            </p>
          </div>
          <Link
            href="/about#admission-milestone"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold-text)]"
          >
            View Admission Milestone
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </section>

      {/* Chronological Timeline */}
      <section className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="relative space-y-12 before:hidden md:space-y-16 md:before:absolute md:before:bottom-2 md:before:left-[18px] md:before:top-3 md:before:block md:before:w-[1px] md:before:bg-[var(--border-subtle)]">
            {EXPERIENCE_ITEMS.map((entry, idx) => (
              <EditorialReveal key={entry.id} delay={idx * 0.05}>
                <article className="relative md:pl-14">
                  <span
                    aria-hidden="true"
                    className="hidden md:absolute md:left-[13px] md:top-2.5 md:block md:h-[11px] md:w-[11px] md:rotate-45 md:border md:border-[var(--accent-gold)] md:bg-[var(--bg-primary)]"
                  />

                  <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-9">
                    <div className="flex flex-col gap-3 border-b border-[var(--border-subtle)] pb-6 sm:flex-row sm:items-baseline sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-text)]">
                          {entry.period}
                        </p>
                        <h2 className="font-editorial mt-2 text-3xl font-medium text-[var(--text-primary)]">
                          {entry.organization}
                        </h2>
                        <p className="mt-1 text-sm font-medium uppercase tracking-[0.14em] text-[var(--text-muted)]">
                          {entry.role}
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {entry.tags.map((tag) => (
                          <span
                            key={tag}
                            className="border border-[var(--border-subtle)] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <p className="mt-6 max-w-3xl text-base leading-relaxed text-[var(--text-primary)]">
                      {entry.summary}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {entry.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-3.5 text-sm leading-relaxed text-[var(--text-secondary)]"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 bg-[var(--accent-gold)]"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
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
              Continue Exploring
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[var(--text-primary)]">
              Review academic training and Bar credentials.
            </h2>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/education"
              className="inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
            >
              Education &amp; Credentials
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <Link
              href="/expertise"
              className="inline-flex items-center gap-2 border border-[var(--btn-secondary-border)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:border-[var(--btn-secondary-hover-border)] hover:text-[var(--accent-gold-text)]"
            >
              Areas of Expertise
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
