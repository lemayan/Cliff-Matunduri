import { Building2, Mail, MessageCircle, Phone, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { EditorialReveal, PageHeader } from "@/components/MotionPrimitives";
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
  title: "Contact",
  description:
    "Contact Cliff Matunduri, Advocate of the High Court of Kenya, for corporate advisory, family business mediation, company secretarial support, PBO compliance, and governance inquiries.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <PageHeader
        eyebrow="Direct Correspondence"
        title="Contact"
        description="Reach out for corporate governance counsel, company secretarial matters, PBO regulatory advisory, private mediation, or policy and research collaborations."
      />

      <section className="py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Direct Contact Channels */}
            <div className="lg:col-span-5">
              <EditorialReveal>
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)]">
                  Professional Channels
                </p>
                <h2 className="font-editorial mt-3 text-3xl font-medium text-[var(--text-primary)]">
                  {BRAND_NAME}
                </h2>
                <p className="mt-1 text-xs font-medium uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  {PROFESSIONAL_DESIGNATION}
                </p>

                <div className="gold-rule mt-6 max-w-xs" />

                <div className="mt-8 space-y-6">
                  <div className="flex items-start gap-4 border-b border-[var(--border-subtle)] pb-6">
                    <Mail
                      className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-gold)]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        Email
                      </p>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="mt-1 block break-all text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold-text)]"
                      >
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 border-b border-[var(--border-subtle)] pb-6">
                    <Phone
                      className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-gold)]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        Telephone
                      </p>
                      <a
                        href={CONTACT_PHONE_HREF}
                        className="mt-1 block text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold-text)]"
                      >
                        {CONTACT_PHONE_DISPLAY}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 border-b border-[var(--border-subtle)] pb-6">
                    <MessageCircle
                      className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-gold)]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        WhatsApp
                      </p>
                      <a
                        href={CONTACT_WHATSAPP_HREF}
                        className="mt-1 block text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent-gold-text)]"
                      >
                        Start a WhatsApp chat
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4 border-b border-[var(--border-subtle)] pb-6">
                    <Building2
                      className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-gold)]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        Practice Affiliation
                      </p>
                      <p className="mt-1 text-base font-medium text-[var(--text-primary)]">
                        Hashim &amp; Lesaigor Associates Advocates
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--text-secondary)]">Associate</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <ShieldCheck
                      className="mt-1 h-5 w-5 shrink-0 text-[var(--accent-gold)]"
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                        Bar Standing
                      </p>
                      <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                        Admitted to the Bar on {ADMISSION_DATE_DISPLAY}. Please refrain from
                        transmitting sensitive or privileged case documents prior to conflict
                        clearance and formal instruction.
                      </p>
                    </div>
                  </div>
                </div>
              </EditorialReveal>
            </div>

            {/* Functional Form */}
            <div className="lg:col-span-7">
              <EditorialReveal delay={0.08}>
                <ContactForm />
              </EditorialReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
