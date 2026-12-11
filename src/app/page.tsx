import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { EditorialReveal, PortraitFrame } from "@/components/MotionPrimitives";
import {
  BAR_ADMISSION_MILESTONE,
  EXPERIENCE_ITEMS,
  HERO_CONTENT,
  PORTRAITS,
  PRACTICE_PILLARS,
} from "@/content/profile";
import { buildPageMetadata } from "@/lib/seo";
import {
  ADMISSION_DATE_DISPLAY,
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_WHATSAPP_HREF,
  PROFESSIONAL_DESIGNATION,
} from "@/lib/site";

export const metadata = buildPageMetadata({
  title: `${BRAND_NAME} | ${PROFESSIONAL_DESIGNATION}`,
  description:
    "Official personal portfolio of Cliff Matunduri, Advocate of the High Court of Kenya. Corporate advisory, family business mediation, company secretarial governance, PBO compliance, and data protection.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      {/* Editorial Asymmetric Hero (Mobile-recomposed above the fold, Desktop preserved) */}
      <section className="editorial-surface-grain relative border-b border-[var(--border-subtle)]">
        <div className="mx-auto max-w-7xl px-5 pb-9 pt-5 sm:px-8 sm:pb-14 sm:pt-10 lg:px-12 lg:pb-28 lg:pt-20">
          <div className="grid items-center gap-5 sm:gap-8 lg:grid-cols-12 lg:gap-14">
            <div className="order-2 text-center sm:text-left lg:order-1 lg:col-span-7">
              <div className="flex items-center justify-center gap-2.5 sm:justify-start lg:gap-3">
                <span
                  className="hidden h-[1px] w-8 bg-[var(--accent-gold)] sm:inline-block"
                  aria-hidden="true"
                />
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-text)] lg:text-xs lg:tracking-[0.24em]">
                  <span className="lg:hidden">
                    {BRAND_NAME} · {HERO_CONTENT.eyebrow}
                  </span>
                  <span className="hidden lg:inline">{HERO_CONTENT.eyebrow}</span>
                </p>
              </div>

              <h1 className="font-editorial mt-2.5 text-[2rem] font-medium leading-[1.06] text-[var(--text-primary)] sm:mt-4 sm:text-5xl lg:mt-6 lg:text-[4.35rem] lg:leading-[1.03]">
                {HERO_CONTENT.headline}
              </h1>

              <div className="gold-rule mx-auto mt-4 max-w-[10rem] sm:mx-0 sm:max-w-md lg:mt-8" />

              <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-secondary)] sm:mt-5 sm:max-w-xl sm:text-base lg:mt-7 lg:text-[1.075rem]">
                <span className="lg:hidden">
                  Advising enterprises, family businesses, startups, and nonprofits on corporate
                  governance, statutory compliance, data protection, and dispute resolution.
                </span>
                <span className="hidden lg:inline">{HERO_CONTENT.introduction}</span>
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:items-center sm:gap-4 lg:mt-9">
                <Link
                  href={HERO_CONTENT.primaryCta.href}
                  className="inline-flex min-h-11 items-center justify-center gap-2 bg-[var(--btn-primary-bg)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--btn-primary-text)] transition-colors duration-200 hover:bg-[var(--btn-primary-hover)] sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.18em]"
                >
                  {HERO_CONTENT.primaryCta.label}
                  <ArrowRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
                <Link
                  href={HERO_CONTENT.secondaryCta.href}
                  className="inline-flex min-h-11 items-center justify-center gap-2 border border-[var(--btn-secondary-border)] px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.15em] text-[var(--text-primary)] transition-colors duration-200 hover:border-[var(--btn-secondary-hover-border)] hover:text-[var(--accent-gold-text)] sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.18em]"
                >
                  <span className="lg:hidden">Contact</span>
                  <span className="hidden lg:inline">{HERO_CONTENT.secondaryCta.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                </Link>
              </div>

              <dl className="mt-6 grid grid-cols-3 gap-3 border-t border-[var(--border-subtle)] pt-4 text-left sm:gap-6 lg:mt-12 lg:pt-7">
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--text-muted)] lg:text-[11px] lg:tracking-[0.2em]">
                    Standing
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-[var(--text-primary)] sm:text-sm lg:mt-1.5">
                    Admitted {ADMISSION_DATE_DISPLAY}
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--text-muted)] lg:text-[11px] lg:tracking-[0.2em]">
                    Legal Practice
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-[var(--text-primary)] sm:text-sm lg:mt-1.5">
                    Hashim &amp; Lesaigor Associates
                  </dd>
                </div>
                <div>
                  <dt className="text-[10px] font-medium uppercase tracking-[0.15em] text-[var(--text-muted)] lg:text-[11px] lg:tracking-[0.2em]">
                    Civic Leadership
                  </dt>
                  <dd className="mt-1 text-xs font-medium text-[var(--text-primary)] sm:text-sm lg:mt-1.5">
                    Project Lead, Innovate4Change
                  </dd>
                </div>
              </dl>
            </div>

            <div className="order-1 mx-auto w-full max-w-[235px] sm:max-w-xs lg:order-2 lg:col-span-5 lg:max-w-none">
              <PortraitFrame
                portrait={PORTRAITS.hero}
                priority
                aspectOverride="aspect-[5/4] lg:aspect-[4/5]"
                objectPositionClass="object-[50%_12%] lg:object-top"
                sizes="(max-width: 639px) 235px, (max-width: 1023px) 320px, 38vw"
                showCaption={false}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Practice Pillars (Horizontal scroll strip on mobile, 3-col grid on tablet/desktop) */}
      <section className="border-b border-[var(--border-subtle)] py-11 sm:py-16 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <EditorialReveal>
            <div className="flex flex-col gap-3 sm:gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)] lg:text-xs lg:tracking-[0.24em]">
                  Areas of Focus
                </p>
                <h2 className="font-editorial mt-2 max-w-2xl text-[1.75rem] font-medium leading-tight text-[var(--text-primary)] sm:text-4xl lg:mt-3 lg:text-[2.75rem]">
                  Counsel anchored in corporate clarity, governance, and resolution.
                </h2>
              </div>
              <div className="flex items-center justify-between gap-4">
                <Link
                  href="/expertise"
                  className="inline-flex shrink-0 items-center gap-2 border-b border-[var(--accent-gold)] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold-text)]"
                >
                  <span className="lg:hidden">All Practice Areas</span>
                  <span className="hidden lg:inline">View All Six Practice Areas</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <span className="text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] md:hidden">
                  Swipe →
                </span>
              </div>
            </div>
          </EditorialReveal>

          <div className="-mx-5 mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:mt-12 md:grid md:grid-cols-3 md:gap-8 md:overflow-visible md:border-t md:border-[var(--border-subtle)] md:px-0 md:pb-0 md:pt-12 lg:mt-14 lg:gap-12">
            {PRACTICE_PILLARS.map((pillar, index) => (
              <EditorialReveal
                key={pillar.title}
                delay={index * 0.06}
                className="w-[78vw] max-w-[300px] shrink-0 snap-start md:w-auto md:max-w-none md:shrink"
              >
                <article className="flex h-full flex-col justify-between border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 md:border-0 md:bg-transparent md:p-0">
                  <div>
                    <span className="font-editorial text-xl text-[var(--accent-gold-text)] lg:text-2xl">
                      0{index + 1}
                    </span>
                    <h3 className="font-editorial mt-2.5 text-xl font-medium leading-snug text-[var(--text-primary)] lg:mt-4 lg:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm lg:mt-4">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-5 lg:mt-7">
                    <Link
                      href={pillar.href}
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-text)] transition-colors hover:text-[var(--text-primary)]"
                    >
                      Explore Scope
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Admission to the Bar Milestone */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-11 sm:py-16 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* Compact Mobile & Tablet Layout */}
          <div className="lg:hidden">
            <div className="grid grid-cols-[104px_1fr] items-center gap-4 sm:grid-cols-[150px_1fr] sm:gap-6">
              <PortraitFrame
                portrait={PORTRAITS.admissionCelebration}
                sizes="(max-width: 639px) 104px, 150px"
                showCaption={false}
              />
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-text)]">
                  Milestone · {BAR_ADMISSION_MILESTONE.date}
                </p>
                <h2 className="font-editorial mt-1.5 text-2xl font-medium leading-tight text-[var(--text-primary)] sm:text-3xl">
                  {BAR_ADMISSION_MILESTONE.title}
                </h2>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-[var(--text-muted)]">
                  {BAR_ADMISSION_MILESTONE.designation}
                </p>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
              {BAR_ADMISSION_MILESTONE.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/about#admission-milestone"
                className="inline-flex min-h-10 items-center gap-2 bg-[var(--btn-primary-bg)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
              >
                Read Narrative
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              <Link
                href="/education"
                className="inline-flex min-h-10 items-center gap-2 border border-[var(--btn-secondary-border)] px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-primary)] transition-colors hover:border-[var(--btn-secondary-hover-border)] hover:text-[var(--accent-gold-text)]"
              >
                Credentials
              </Link>
            </div>
          </div>

          {/* Original Desktop Layout (Unchanged) */}
          <div className="hidden items-center gap-16 lg:grid lg:grid-cols-12">
            <div className="lg:col-span-5">
              <PortraitFrame portrait={PORTRAITS.admissionCelebration} sizes="38vw" />
            </div>

            <div className="lg:col-span-7">
              <EditorialReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--accent-gold-text)]">
                  Professional Milestone · {BAR_ADMISSION_MILESTONE.date}
                </p>
                <h2 className="font-editorial mt-4 text-5xl font-medium leading-tight text-[var(--text-primary)]">
                  {BAR_ADMISSION_MILESTONE.title}
                </h2>
                <div className="gold-rule mt-7 max-w-sm" />
                <p className="mt-6 text-lg leading-relaxed text-[var(--text-secondary)]">
                  {BAR_ADMISSION_MILESTONE.description}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                  From early judicial attachment at Milimani Law Courts and legal-tech research
                  with Lawyers Hub to holding over and practising at Hashim &amp; Lesaigor
                  Associates Advocates, Cliff Matunduri enters the Bar committed to meticulous
                  advisory craft, institutional stewardship, and ethical advocacy.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <Link
                    href="/about#admission-milestone"
                    className="inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                  >
                    Read Full Narrative
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/education"
                    className="inline-flex items-center gap-2 border border-[var(--btn-secondary-border)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:border-[var(--btn-secondary-hover-border)] hover:text-[var(--accent-gold-text)]"
                  >
                    Academic &amp; Bar Credentials
                  </Link>
                </div>
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Snapshot (Condensed ledger on mobile, full 12-col rows on desktop) */}
      <section className="border-b border-[var(--border-subtle)] py-11 sm:py-16 lg:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <EditorialReveal>
            <div className="flex flex-col gap-3 sm:gap-5 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)] lg:text-xs lg:tracking-[0.24em]">
                  Professional Trajectory
                </p>
                <h2 className="font-editorial mt-2 text-[1.75rem] font-medium text-[var(--text-primary)] sm:text-4xl lg:mt-3">
                  Practice, policy, and institutional service.
                </h2>
              </div>
              <Link
                href="/experience"
                className="inline-flex shrink-0 items-center gap-2 self-start border-b border-[var(--accent-gold)] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold-text)]"
              >
                Full Chronology
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </EditorialReveal>

          <div className="mt-7 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:mt-12">
            {EXPERIENCE_ITEMS.map((entry, idx) => (
              <EditorialReveal key={entry.id} delay={idx * 0.04}>
                <div className="grid gap-1.5 py-4 lg:grid-cols-12 lg:items-baseline lg:gap-8 lg:py-7">
                  <div className="lg:col-span-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-gold-text)] lg:text-xs lg:tracking-[0.18em]">
                      {entry.period}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <h3 className="font-editorial text-xl font-medium text-[var(--text-primary)] lg:text-2xl">
                      {entry.organization}
                    </h3>
                    <p className="mt-0.5 text-xs font-medium text-[var(--text-muted)] lg:mt-1 lg:text-sm">
                      {entry.role}
                    </p>
                  </div>
                  <div className="hidden lg:col-span-5 lg:block">
                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {entry.summary}
                    </p>
                  </div>
                </div>
              </EditorialReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Editorial Correspondence Invitation */}
      <section className="py-10 sm:py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <EditorialReveal>
            <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-7 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
              <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
                <div className="lg:col-span-8">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)] lg:text-xs lg:tracking-[0.24em]">
                    Direct Counsel &amp; Inquiries
                  </p>
                  <h2 className="font-editorial mt-2 text-2xl font-medium text-[var(--text-primary)] sm:text-3xl lg:mt-3 lg:text-4xl">
                    Engage Cliff Matunduri on governance, compliance, or dispute mandates.
                  </h2>
                  <p className="mt-2.5 hidden max-w-2xl text-base leading-relaxed text-[var(--text-secondary)] sm:block lg:mt-4">
                    For corporate advisory, company secretarial support, PBO compliance, private
                    mediation, or policy collaborations, reach out directly by correspondence or
                    telephone.
                  </p>
                </div>
                <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end lg:gap-4">
                  <Link
                    href="/contact"
                    className="inline-flex min-h-11 items-center gap-2.5 bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] lg:px-7 lg:py-3.5"
                  >
                    Open Contact Page
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-muted)] lg:flex-col lg:items-end">
                    <a
                      href={`mailto:${CONTACT_EMAIL}`}
                      className="transition-colors hover:text-[var(--text-primary)]"
                    >
                      {CONTACT_EMAIL}
                    </a>
                    <a
                      href={CONTACT_PHONE_HREF}
                      className="transition-colors hover:text-[var(--text-primary)]"
                    >
                      {CONTACT_PHONE_DISPLAY}
                    </a>
                    <a
                      href={CONTACT_WHATSAPP_HREF}
                      className="transition-colors hover:text-[var(--text-primary)]"
                    >
                      WhatsApp
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </EditorialReveal>
        </div>
      </section>
    </>
  );
}
