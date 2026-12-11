"use client";

import React, { useState } from "react";
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from "lucide-react";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_HREF,
  CONTACT_WHATSAPP_HREF,
} from "@/lib/site";

const TOPICS = [
  "Corporate Governance & Company Secretarial",
  "Family Business Governance & Private Mediation",
  "Charities, Nonprofits & PBO Compliance",
  "Quality, Governance & Risk Management",
  "Data Protection & Regulatory Advisory",
  "Dispute Resolution, Employment & Commercial",
  "Policy, Speaking or General Inquiry",
] as const;

interface FieldErrors {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
}

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [organization, setOrganization] = useState("");
  const [topic, setTopic] = useState<string>(TOPICS[0]);
  const [message, setMessage] = useState("");
  const [companyWebsite, setCompanyWebsite] = useState("");
  const [loadedAt, setLoadedAt] = useState<number>(() => Date.now());

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");
  const [referenceId, setReferenceId] = useState("");
  const [deliveryMode, setDeliveryMode] = useState<"email" | "queued">("queued");

  function validate(): FieldErrors {
    const next: FieldErrors = {};
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      next.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmedEmail)) {
      next.email = "Please enter a valid email address.";
    }
    if (!topic) {
      next.topic = "Please choose an inquiry area.";
    }
    if (trimmedMessage.length < 20) {
      next.message = "Please provide a brief outline of your inquiry (at least 20 characters).";
    } else if (trimmedMessage.length > 4000) {
      next.message = "Message must not exceed 4,000 characters.";
    }

    return next;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setServerError("");

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          organization: organization.trim(),
          topic,
          message: message.trim(),
          companyWebsite,
          loadedAt,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        fieldErrors?: FieldErrors;
        referenceId?: string;
        deliveryMode?: "email" | "queued";
      };

      if (!response.ok || !payload.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setServerError(
          payload.error ||
            "Your inquiry could not be submitted right now. Please try again or reach out directly via email."
        );
        setStatus("error");
        return;
      }

      setReferenceId(payload.referenceId || "");
      setDeliveryMode(payload.deliveryMode === "email" ? "email" : "queued");
      setStatus("success");
      setName("");
      setEmail("");
      setOrganization("");
      setMessage("");
      setErrors({});
    } catch {
      setServerError(
        "A network error occurred while sending your message. Please verify your connection or write directly to cliffnyandusi3@gmail.com."
      );
      setStatus("error");
    }
  }

  function handleReset() {
    setStatus("idle");
    setServerError("");
    setReferenceId("");
    setLoadedAt(Date.now());
  }

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[var(--status-success-border)] bg-[var(--status-success-bg)] p-8 sm:p-10"
      >
        <div className="flex items-start gap-4">
          <CheckCircle2
            className="mt-1 h-6 w-6 shrink-0 text-[var(--accent-gold-text)]"
            strokeWidth={1.6}
            aria-hidden="true"
          />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent-gold-text)]">
              Inquiry Recorded
            </p>
            <h2 className="font-editorial mt-2 text-3xl font-medium text-[var(--text-primary)]">
              Thank you for writing.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              {deliveryMode === "email"
                ? "Your correspondence has been dispatched directly to Cliff Matunduri."
                : "Your correspondence has been validated and recorded on the portfolio inquiry log."}
              {referenceId ? ` Reference: ${referenceId}.` : ""}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
              For urgent matters, you may also correspond directly via{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                {CONTACT_EMAIL}
              </a>{" "}
              or{" "}
              <a
                href={CONTACT_PHONE_HREF}
                className="font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                {CONTACT_PHONE_DISPLAY}
              </a>
              {" "}or{" "}
              <a
                href={CONTACT_WHATSAPP_HREF}
                className="inline-flex items-center gap-1 font-medium text-[var(--text-primary)] underline underline-offset-4"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp
              </a>
              .
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-7 border border-[var(--btn-secondary-border)] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold-text)]"
            >
              Send Another Inquiry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-10"
    >
      <h2 className="font-editorial text-3xl font-medium text-[var(--text-primary)]">
        Direct Inquiry Form
      </h2>
      <p className="mt-2 text-sm text-[var(--text-secondary)]">
        Complete the fields below to outline your matter or request.
      </p>

      {status === "error" && serverError && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-[var(--status-error-border)] bg-[var(--status-error-bg)] p-4 text-sm text-[var(--status-error-text)]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{serverError}</p>
        </div>
      )}

      {/* Anti-spam honeypot field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="companyWebsite">Leave this field empty</label>
        <input
          id="companyWebsite"
          name="companyWebsite"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyWebsite}
          onChange={(e) => setCompanyWebsite(e.target.value)}
        />
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
          >
            Full Name <span className="text-[var(--accent-gold-text)]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            placeholder="Your full name"
            className="mt-2.5 w-full border border-[var(--border-subtle)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1.5 text-xs text-[var(--status-error-text)]">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
          >
            Email Address <span className="text-[var(--accent-gold-text)]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            placeholder="you@organization.com"
            className="mt-2.5 w-full border border-[var(--border-subtle)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1.5 text-xs text-[var(--status-error-text)]">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-organization"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
          >
            Organization / Entity <span className="text-[var(--text-muted)]">(Optional)</span>
          </label>
          <input
            id="contact-organization"
            name="organization"
            type="text"
            autoComplete="organization"
            value={organization}
            onChange={(e) => setOrganization(e.target.value)}
            placeholder="Company, nonprofit, or family enterprise"
            className="mt-2.5 w-full border border-[var(--border-subtle)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-topic"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
          >
            Area of Inquiry <span className="text-[var(--accent-gold-text)]">*</span>
          </label>
          <select
            id="contact-topic"
            name="topic"
            value={topic}
            onChange={(e) => {
              setTopic(e.target.value);
              if (errors.topic) setErrors((prev) => ({ ...prev, topic: undefined }));
            }}
            aria-invalid={Boolean(errors.topic)}
            aria-describedby={errors.topic ? "contact-topic-error" : undefined}
            className="mt-2.5 w-full border border-[var(--border-subtle)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
          >
            {TOPICS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.topic && (
            <p id="contact-topic-error" className="mt-1.5 text-xs text-[var(--status-error-text)]">
              {errors.topic}
            </p>
          )}
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-baseline justify-between gap-2">
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold uppercase tracking-[0.18em] text-[var(--text-primary)]"
          >
            Inquiry Outline <span className="text-[var(--accent-gold-text)]">*</span>
          </label>
          <span className="text-[11px] text-[var(--text-muted)]">
            {message.trim().length} / 4000
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          rows={5}
          required
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          placeholder="Please avoid sending confidential privileged documents before formal engagement."
          className="mt-2.5 w-full resize-y border border-[var(--border-subtle)] bg-[var(--input-bg)] px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent-gold)] focus:outline-none"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1.5 text-xs text-[var(--status-error-text)]">
            {errors.message}
          </p>
        )}
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-[var(--text-muted)]">
          Correspondence via this form does not create an advocate–client relationship.
        </p>
        <button
          type="submit"
          disabled={status === "submitting"}
          className="inline-flex shrink-0 items-center justify-center gap-2.5 bg-[var(--btn-primary-bg)] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[var(--btn-primary-text)] transition-colors hover:bg-[var(--btn-primary-hover)] disabled:cursor-not-allowed disabled:opacity-65"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              Submitting...
            </>
          ) : (
            <>
              Send Inquiry
              <Send className="h-3.5 w-3.5" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
