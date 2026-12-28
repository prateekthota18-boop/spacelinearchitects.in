import { Suspense } from "react";
import type { Metadata } from "next";
import { site } from "@content/site";
import { PageHeader } from "@/components/PageHeader";
import { EnquiryForm } from "@/components/EnquiryForm";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Contact Spaceline Architects | Architects in Pune",
  },
  description:
    "Contact Spaceline Architects in Mohammadwadi, NIBM, Pune for residential or commercial architecture, interior design, and false ceiling material enquiries.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Spaceline Architects | Architects in Pune",
    description:
      "Contact Spaceline Architects in Mohammadwadi, NIBM, Pune for residential or commercial architecture, interior design, and false ceiling material enquiries.",
    url: "/contact",
  },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <PageHeader
        eyebrow="Contact"
        title="Contact Spaceline Architects."
        description="Enquire about residential or commercial architecture, interior design, or false ceiling materials at our studio in Mohammadwadi, NIBM, Pune."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact" },
        ]}
        tone="beige"
      />

      <section className="bg-[var(--brand-white)] py-16 md:py-24">
        <div className="container-arch">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left column (~62%): Enquiry Form */}
            <div className="lg:col-span-7 xl:col-span-8">
              <Suspense
                fallback={
                  <div className="border border-[var(--rule-hairline)] p-10 text-sm text-[var(--ink-muted)]">
                    Loading enquiry form...
                  </div>
                }
              >
                <EnquiryForm />
              </Suspense>
            </div>

            {/* Right column (~38%): Direct contact details + Map directions panel */}
            <aside className="lg:col-span-5 xl:col-span-4 space-y-6">
              <div className="bg-[var(--brand-beige)] border border-[var(--rule-hairline)] p-7 sm:p-8 space-y-6">
                <div className="space-y-1.5">
                  <p className="eyebrow text-[var(--ink-subtle)]">
                    Studio Details
                  </p>
                  <h2 className="text-2xl font-light text-[var(--brand-charcoal)]">
                    {site.name}
                  </h2>
                </div>

                <dl className="space-y-5 text-sm border-t border-[var(--rule-hairline)] pt-5">
                  <div>
                    <dt className="eyebrow text-[10px] text-[var(--ink-subtle)] mb-1">
                      Primary Phone &amp; WhatsApp
                    </dt>
                    <dd className="space-y-1">
                      <TrackedAnchor
                        href={site.contact.primaryPhone.href}
                        method="phone"
                        className="block text-base text-[var(--brand-charcoal)] hover:opacity-70 transition-opacity"
                      >
                        {site.contact.primaryPhone.display}
                      </TrackedAnchor>
                      <TrackedAnchor
                        href={site.contact.whatsapp.href}
                        method="whatsapp"
                        external
                        className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-charcoal)] border-b border-[var(--brand-charcoal)] pb-0.5 hover:opacity-70 transition-opacity"
                      >
                        WhatsApp Us <span aria-hidden="true">&rarr;</span>
                      </TrackedAnchor>
                    </dd>
                  </div>

                  <div>
                    <dt className="eyebrow text-[10px] text-[var(--ink-subtle)] mb-1">
                      Second Phone
                    </dt>
                    <dd>
                      <TrackedAnchor
                        href={site.contact.secondaryPhone.href}
                        method="phone"
                        className="text-base text-[var(--brand-charcoal)] hover:opacity-70 transition-opacity"
                      >
                        {site.contact.secondaryPhone.display}
                      </TrackedAnchor>
                    </dd>
                  </div>

                  <div>
                    <dt className="eyebrow text-[10px] text-[var(--ink-subtle)] mb-1">
                      Email
                    </dt>
                    <dd>
                      <a
                        href={site.contact.email.href}
                        className="text-[var(--brand-charcoal)] hover:opacity-70 transition-opacity break-all"
                      >
                        {site.contact.email.display}
                      </a>
                    </dd>
                  </div>

                  <div>
                    <dt className="eyebrow text-[10px] text-[var(--ink-subtle)] mb-1">
                      Address
                    </dt>
                    <dd>
                      <address className="not-italic leading-relaxed text-[var(--ink-muted)]">
                        {site.contact.address.line1}
                        <br />
                        {site.contact.address.line2}
                        <br />
                        {site.contact.address.line3}
                      </address>
                    </dd>
                  </div>
                </dl>
              </div>

              {/* Google Maps area — clean API-key-free directions card until pin is confirmed */}
              <div className="bg-[var(--brand-tan)] border border-[rgba(43,43,41,0.22)] p-7 sm:p-8 space-y-4">
                <p className="eyebrow text-[var(--brand-charcoal)] opacity-80">
                  Location
                </p>
                <h3 className="text-xl font-light text-[var(--brand-charcoal)]">
                  Mohammadwadi, NIBM, {site.city}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--brand-charcoal)] opacity-85">
                  Near Delhi Public School, Ganraj Skydale, Sr. No. 4, Pune
                  411060.
                </p>
                <div className="pt-2">
                  <a
                    href={site.contact.address.mapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center w-full px-6 py-3.5 text-xs font-bold uppercase tracking-[0.14em] bg-[var(--brand-charcoal)] text-[var(--brand-white)] hover:bg-[rgba(43,43,41,0.88)] transition-colors"
                  >
                    Get directions <span aria-hidden="true" className="ml-2">&rarr;</span>
                  </a>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
