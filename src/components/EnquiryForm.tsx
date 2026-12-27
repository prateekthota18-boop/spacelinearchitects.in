"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { site } from "@content/site";
import {
  ALLOWED_SERVICES,
  validateEnquiry,
  type ValidService,
  type ValidationErrors,
} from "@/lib/validation";
import {
  hasTrackingConsent,
  trackContactClick,
  trackPixelEvent,
} from "@/lib/tracking";
import { Button } from "./Button";

function buildWhatsAppUrl(data: {
  name: string;
  email: string;
  phone: string;
  service: ValidService;
  message: string;
}): string {
  const lines = [
    `Hello ${site.name},`,
    "",
    `Service: ${data.service}`,
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    "",
    "Message:",
    data.message,
  ];
  return `${site.contact.whatsapp.baseUrl}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

export function EnquiryForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get("service");
  const matchedService = ALLOWED_SERVICES.find(
    (s) => s.toLowerCase() === (initialServiceParam ?? "").toLowerCase()
  );

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState<ValidService>(
    matchedService ?? "Architecture"
  );
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState(""); // honeypot

  const [errors, setErrors] = useState<ValidationErrors>({});
  const [readyUrl, setReadyUrl] = useState<string | null>(null);

  useEffect(() => {
    if (matchedService) {
      setService(matchedService);
    }
  }, [matchedService]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Silently ignore obvious bot submissions
    if (website.trim().length > 0) {
      setReadyUrl(site.contact.whatsapp.href);
      return;
    }

    const check = validateEnquiry({ name, email, phone, service, message });
    if (!check.valid || !check.sanitized) {
      setErrors(check.errors);
      setReadyUrl(null);
      return;
    }

    setErrors({});
    const url = buildWhatsAppUrl(check.sanitized);
    setReadyUrl(url);

    // Optional consent-gated tracking (no-op if Pixel ID not configured)
    if (hasTrackingConsent()) {
      trackPixelEvent("Contact", {
        contact_method: "whatsapp",
        service: check.sanitized.service,
      });
    }

    // Open WhatsApp chat directly in a new tab with the prefilled message
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function handleReset() {
    setReadyUrl(null);
    setName("");
    setEmail("");
    setPhone("");
    setMessage("");
    setWebsite("");
    setErrors({});
  }

  if (readyUrl) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="border border-[var(--brand-charcoal)] bg-[var(--brand-beige)] p-8 sm:p-10 space-y-5"
      >
        <p className="eyebrow text-[var(--brand-charcoal)]">
          Ready on WhatsApp
        </p>
        <h2 className="text-3xl font-light text-[var(--brand-charcoal)]">
          Continue your enquiry on WhatsApp.
        </h2>
        <p className="text-base text-[var(--ink-muted)] leading-relaxed">
          Your message has been prepared for{" "}
          <strong className="font-bold text-[var(--brand-charcoal)]">
            {site.name} ({site.contact.whatsapp.display})
          </strong>
          . If WhatsApp did not open automatically, use the button below.
        </p>
        <div className="pt-3 flex flex-wrap gap-3.5">
          <a
            href={readyUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackContactClick("whatsapp")}
            className="inline-flex items-center justify-center px-7 py-3.5 text-xs font-bold uppercase tracking-[0.14em] bg-[var(--brand-charcoal)] text-[var(--brand-white)] border border-[var(--brand-charcoal)] hover:bg-[rgba(43,43,41,0.88)] transition-colors"
          >
            Open WhatsApp <span aria-hidden="true" className="ml-2">&rarr;</span>
          </a>
          <Button
            type="button"
            variant="outline"
            size="md"
            onClick={() => setReadyUrl(null)}
          >
            Edit Details
          </Button>
          <Button
            type="button"
            variant="beige"
            size="md"
            onClick={handleReset}
          >
            Start New Enquiry
          </Button>
        </div>
      </div>
    );
  }

  const inputBase =
    "w-full bg-[var(--brand-white)] border border-[rgba(43,43,41,0.28)] px-4 py-3.5 text-sm text-[var(--brand-charcoal)] placeholder:text-[rgba(43,43,41,0.45)] focus:border-[var(--brand-charcoal)] transition-colors";

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-[var(--rule-hairline)] bg-[var(--brand-white)] p-6 sm:p-10 space-y-6"
    >
      <div className="space-y-2 pb-6 border-b border-[var(--rule-hairline)]">
        <p className="eyebrow text-[var(--ink-subtle)]">Enquiry Form</p>
        <h2 className="text-2xl sm:text-3xl font-light text-[var(--brand-charcoal)]">
          Tell us about your requirement
        </h2>
        <p className="text-sm text-[var(--ink-muted)]">
          Submitting opens WhatsApp with your enquiry details ready to send.
        </p>
      </div>

      {/* Honeypot field — hidden from humans and screen readers */}
      <div
        aria-hidden="true"
        className="absolute -left-[9999px] w-px h-px overflow-hidden"
      >
        <label htmlFor="enquiry-website">Website</label>
        <input
          id="enquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-name"
            className="block eyebrow text-[11px] text-[var(--brand-charcoal)]"
          >
            Name <span aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-name"
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={100}
            value={name}
            onChange={(e) => setName(e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            className={inputBase}
            placeholder="Your full name"
          />
          {errors.name ? (
            <p
              id="error-name"
              className="text-xs text-[var(--brand-charcoal)] font-bold"
            >
              {errors.name}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-phone"
            className="block eyebrow text-[11px] text-[var(--brand-charcoal)]"
          >
            Phone <span aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={24}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            className={inputBase}
            placeholder="+91 95528 95005"
          />
          {errors.phone ? (
            <p
              id="error-phone"
              className="text-xs text-[var(--brand-charcoal)] font-bold"
            >
              {errors.phone}
            </p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label
            htmlFor="enquiry-email"
            className="block eyebrow text-[11px] text-[var(--brand-charcoal)]"
          >
            Email <span aria-hidden="true">*</span>
          </label>
          <input
            id="enquiry-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            className={inputBase}
            placeholder="you@example.com"
          />
          {errors.email ? (
            <p
              id="error-email"
              className="text-xs text-[var(--brand-charcoal)] font-bold"
            >
              {errors.email}
            </p>
          ) : null}
        </div>

        <div className="space-y-2">
          <label
            htmlFor="enquiry-service"
            className="block eyebrow text-[11px] text-[var(--brand-charcoal)]"
          >
            Service <span aria-hidden="true">*</span>
          </label>
          <select
            id="enquiry-service"
            name="service"
            required
            value={service}
            onChange={(e) => setService(e.target.value as ValidService)}
            aria-invalid={Boolean(errors.service)}
            aria-describedby={errors.service ? "error-service" : undefined}
            className={inputBase}
          >
            {ALLOWED_SERVICES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.service ? (
            <p
              id="error-service"
              className="text-xs text-[var(--brand-charcoal)] font-bold"
            >
              {errors.service}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="enquiry-message"
          className="block eyebrow text-[11px] text-[var(--brand-charcoal)]"
        >
          Message <span aria-hidden="true">*</span>
        </label>
        <textarea
          id="enquiry-message"
          name="message"
          rows={5}
          required
          maxLength={3000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "error-message" : undefined}
          className={`${inputBase} resize-y`}
          placeholder="Share details about your site, space, or material requirement..."
        />
        {errors.message ? (
          <p
            id="error-message"
            className="text-xs text-[var(--brand-charcoal)] font-bold"
          >
            {errors.message}
          </p>
        ) : null}
      </div>

      <p className="text-xs leading-relaxed text-[var(--ink-subtle)]">
        By continuing, your enquiry details will open directly in WhatsApp so
        you can message {site.name}. See our{" "}
        <Link
          href="/privacy"
          prefetch={false}
          className="text-[var(--brand-charcoal)] underline underline-offset-4 hover:opacity-70"
        >
          Privacy Policy
        </Link>
        .
      </p>

      <div className="pt-2">
        <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto">
          Send Enquiry via WhatsApp <span aria-hidden="true">&rarr;</span>
        </Button>
      </div>
    </form>
  );
}
