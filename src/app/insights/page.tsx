import Link from "next/link";
import { ArrowRight, BookOpenText } from "lucide-react";
import { EditorialReveal, PageHeader } from "@/components/MotionPrimitives";
import { INSIGHT_THEMES, PUBLISHED_INSIGHTS } from "@/content/insights";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Insights",
  description:
    "Editorial archive for forthcoming legal notes, governance commentary, and policy publications by Cliff Matunduri, Advocate of the High Court of Kenya.",
  path: "/insights",
});

export default function InsightsPage() {
  const hasArticles = PUBLISHED_INSIGHTS.length > 0;

  return (
    <>
      <PageHeader
        eyebrow="Publications & Commentary"
        title="Insights"
        description="Curated notes and legal commentary examining corporate governance, family business continuity, nonprofit compliance, data protection, and dispute resolution."
      />

      <section className="border-b border-[var(--border-subtle)] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {hasArticles ? (
            <div className="grid gap-10 md:grid-cols-2">
              {PUBLISHED_INSIGHTS.map((article) => (
                <article
                  key={article.slug}
                  className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent-gold-text)]">
                    {article.category} · {article.publishedAt}
                  </p>
                  <h2 className="font-editorial mt-3 text-3xl font-medium text-[var(--text-primary)]">
                    {article.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {article.summary}
                  </p>
                  <p className="mt-5 text-xs uppercase tracking-[0.16em] text-[var(--text-muted)]">
                    {article.readTime}
                  </p>
                </article>
              ))}
            </div>
          ) : (
            <EditorialReveal>
              <div className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-8 sm:p-12 lg:p-16">
                <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                  <div className="lg:col-span-7">
                    <div className="flex items-center gap-3 text-[var(--accent-gold-text)]">
                      <BookOpenText className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
                      <span className="text-xs font-semibold uppercase tracking-[0.22em]">
                        Editorial Archive
                      </span>
                    </div>
                    <h2 className="font-editorial mt-4 text-3xl font-medium leading-tight text-[var(--text-primary)] sm:text-4xl">
                      Forthcoming essays and legal commentary.
                    </h2>
                    <div className="gold-rule mt-6 max-w-xs" />
                    <p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)]">
                      This archive is dedicated to original essays, regulatory briefings, and
                      legal commentary by Cliff Matunduri. Published works will appear here as
                      they are formally released.
                    </p>
                    <div className="mt-8 flex flex-wrap gap-4">
                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-[var(--btn-primary-bg)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
                      >
                        Request Research or Speaking Collaboration
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <Link
                        href="/expertise"
                        className="inline-flex items-center gap-2 border border-[var(--btn-secondary-border)] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:border-[var(--btn-secondary-hover-border)] hover:text-[var(--accent-gold-text)]"
                      >
                        View Practice Areas
                      </Link>
                    </div>
                  </div>

                  <div className="border-t border-[var(--border-subtle)] pt-8 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                    <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)]">
                      Key Thematic Focus
                    </p>
                    <ul className="mt-6 space-y-6">
                      {INSIGHT_THEMES.map((theme) => (
                        <li
                          key={theme.title}
                          className="border-b border-[var(--border-subtle)] pb-5 last:border-b-0 last:pb-0"
                        >
                          <h3 className="font-editorial text-xl font-medium text-[var(--text-primary)]">
                            {theme.title}
                          </h3>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-secondary)]">
                            {theme.description}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </EditorialReveal>
          )}
        </div>
      </section>
    </>
  );
}
