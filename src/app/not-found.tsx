import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFoundPage() {
  return (
    <section className="editorial-surface-grain flex min-h-[70vh] items-center py-20">
      <div className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.26em] text-[var(--accent-gold-text)]">
          404 · Page Not Found
        </p>
        <h1 className="font-editorial mt-4 text-4xl font-medium text-[var(--text-primary)] sm:text-6xl">
          The requested page could not be located.
        </h1>
        <div className="gold-rule-center mx-auto mt-8 max-w-xs" />
        <p className="mt-6 text-base leading-relaxed text-[var(--text-secondary)]">
          The route may have moved or is unavailable. Return to the main portfolio to explore
          Cliff Matunduri’s practice, background, and contact channels.
        </p>
        <div className="mt-9">
          <Link
            href="/"
            className="inline-flex items-center gap-2.5 bg-[var(--btn-primary-bg)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
        </div>
      </div>
    </section>
  );
}
