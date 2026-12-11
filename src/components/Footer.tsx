import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import {
  ADMISSION_DATE_DISPLAY,
  BRAND_NAME,
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_WHATSAPP_HREF,
  NAV_ITEMS,
  PROFESSIONAL_DESIGNATION,
} from "@/lib/site";
import { MonogramMark } from "./MonogramMark";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)]">
      <div className="mx-auto max-w-7xl px-5 py-10 sm:px-8 sm:py-14 lg:px-12 lg:py-20">
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <MonogramMark className="h-9 w-9 text-[var(--accent-gold)] lg:h-10 lg:w-10" />
              <div>
                <p className="font-editorial text-xl font-semibold text-[var(--text-primary)] lg:text-2xl">
                  {BRAND_NAME}
                </p>
                <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--accent-gold-text)] lg:text-[11px] lg:tracking-[0.2em]">
                  {PROFESSIONAL_DESIGNATION}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm lg:mt-6">
              Personal legal and governance portfolio covering corporate advisory, company
              secretarial practice, Public Benefit Organizations compliance, data protection,
              and private dispute resolution.
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)] lg:mt-4 lg:text-xs">
              Admitted to the Bar · {ADMISSION_DATE_DISPLAY}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)]">
              Navigation
            </h2>
            <ul className="mt-3.5 grid grid-cols-3 gap-x-3 gap-y-2.5 text-sm sm:grid-cols-4 lg:mt-5 lg:grid-cols-1 lg:gap-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-block py-0.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] lg:py-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-4">
            <h2 className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)]">
              Correspondence
            </h2>
            <div className="mt-3.5 space-y-3 text-sm lg:mt-5 lg:space-y-4">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="flex items-center gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" strokeWidth={1.6} aria-hidden="true" />
                <span className="break-all">{CONTACT_EMAIL}</span>
              </a>
              <a
                href={CONTACT_PHONE_HREF}
                className="flex items-center gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" strokeWidth={1.6} aria-hidden="true" />
                <span>{CONTACT_PHONE_DISPLAY}</span>
              </a>
              <a
                href={CONTACT_WHATSAPP_HREF}
                className="flex items-center gap-3 text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
              >
                <MessageCircle className="h-4 w-4 shrink-0 text-[var(--accent-gold)]" strokeWidth={1.6} aria-hidden="true" />
                <span>WhatsApp chat</span>
              </a>
              <div className="pt-1 lg:pt-2">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 border-b border-[var(--accent-gold)] pb-1 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold-text)]"
                >
                  Send a Professional Inquiry
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="gold-rule mt-8 lg:mt-14" />

        <div className="mt-5 flex flex-col gap-2 text-[11px] text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between lg:mt-8 lg:gap-3 lg:text-xs">
          <p>
            © {new Date().getFullYear()} {BRAND_NAME}. {PROFESSIONAL_DESIGNATION}.
          </p>
          <p>
            Informational professional profile; submitting an inquiry does not establish an
            advocate–client relationship.
          </p>
        </div>
      </div>
    </footer>
  );
}
