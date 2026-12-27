import Link from "next/link";
import { site } from "@content/site";
import { hasPublishedReviews } from "@content/reviews";
import { BlueprintMask } from "./BlueprintMask";
import { TrackedAnchor } from "./TrackedAnchor";

/**
 * Server Component footer — ships zero React hydration JS except tiny TrackedAnchor leaves.
 */
export function Footer() {
  const navItems = hasPublishedReviews
    ? [...site.nav, { label: "Reviews", href: "/reviews" }]
    : [...site.nav];

  return (
    <footer className="on-dark relative overflow-hidden bg-[var(--brand-charcoal)] text-[var(--brand-white)]">
      {/* Faint tan blueprint CSS mask on black (distinct lower-left crop, lazy-loaded) */}
      <BlueprintMask
        tone="tan"
        opacity={0.08}
        position="left -8% bottom -28%"
        size="min(860px, 80vw) auto"
        lazy
        className="absolute inset-0"
      />
      <div className="container-arch relative z-10 pt-14 pb-10">
        {/* Main 3-column footer grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: White logo + links */}
          <div className="md:col-span-4 space-y-6">
            <img
              src={site.logos.whiteSm}
              alt="Spaceline Architects"
              width={280}
              height={203}
              loading="lazy"
              decoding="async"
              className="h-16 w-auto object-contain"
            />
            <div>
              <p className="eyebrow text-[var(--brand-tan)] mb-4">Navigation</p>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-6 text-sm">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      prefetch={false}
                      className="text-[var(--ink-inverse-muted)] hover:text-[var(--brand-white)] transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 2: Contact details */}
          <div className="md:col-span-4 space-y-4">
            <p className="eyebrow text-[var(--brand-tan)]">Contact</p>
            <ul className="space-y-3 text-sm text-[var(--ink-inverse-muted)]">
              <li>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[rgba(220,194,156,0.85)] mb-0.5">
                  Phone / WhatsApp
                </span>
                <TrackedAnchor
                  href={site.contact.primaryPhone.href}
                  method="phone"
                  className="text-[var(--brand-white)] hover:text-[var(--brand-tan)] transition-colors"
                >
                  {site.contact.primaryPhone.display}
                </TrackedAnchor>
              </li>
              <li>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[rgba(220,194,156,0.85)] mb-0.5">
                  Phone
                </span>
                <TrackedAnchor
                  href={site.contact.secondaryPhone.href}
                  method="phone"
                  className="text-[var(--brand-white)] hover:text-[var(--brand-tan)] transition-colors"
                >
                  {site.contact.secondaryPhone.display}
                </TrackedAnchor>
              </li>
              <li>
                <span className="block text-[11px] uppercase tracking-[0.14em] text-[rgba(220,194,156,0.85)] mb-0.5">
                  Email
                </span>
                <a
                  href={site.contact.email.href}
                  className="text-[var(--brand-white)] hover:text-[var(--brand-tan)] transition-colors break-all"
                >
                  {site.contact.email.display}
                </a>
              </li>
              <li className="pt-1">
                <TrackedAnchor
                  href={site.contact.whatsapp.href}
                  method="whatsapp"
                  external
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-bold text-[var(--brand-tan)] hover:text-[var(--brand-white)] transition-colors"
                >
                  Message on WhatsApp <span aria-hidden="true">&rarr;</span>
                </TrackedAnchor>
              </li>
            </ul>
          </div>

          {/* Column 3: Address */}
          <div className="md:col-span-4 space-y-4">
            <p className="eyebrow text-[var(--brand-tan)]">Studio Address</p>
            <address className="not-italic text-sm leading-relaxed text-[var(--ink-inverse-muted)] space-y-1">
              <p className="text-[var(--brand-white)]">{site.name}</p>
              <p>{site.contact.address.line1}</p>
              <p>{site.contact.address.line2}</p>
              <p>{site.contact.address.line3}</p>
            </address>
            <a
              href={site.contact.address.mapsDirectionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.14em] font-bold text-[var(--brand-tan)] hover:text-[var(--brand-white)] transition-colors pt-1"
            >
              Get directions <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        {/* Bottom bar — generous right padding so floating WhatsApp button never overlaps */}
        <div className="mt-14 pt-6 border-t border-[var(--rule-inverse)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 text-xs text-[rgba(233,222,213,0.72)] pb-14 sm:pb-0 sm:pr-44">
          <p>
            &copy; {new Date().getFullYear()} {site.name}. Pune, Maharashtra,
            India.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              prefetch={false}
              className="hover:text-[var(--brand-white)] transition-colors"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
