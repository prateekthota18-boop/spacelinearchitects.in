import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@content/site";
import { PageHeader } from "@/components/PageHeader";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description:
    "Plain-language privacy and tracking notice for Spaceline Architects website enquiries and optional analytics.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <PageHeader
        eyebrow="Legal"
        title="Privacy Policy"
        description="A clear summary of how Spaceline Architects handles enquiry information and optional analytics cookies."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Privacy Policy" },
        ]}
        tone="white"
      />

      <section className="bg-[var(--brand-white)] py-16 md:py-24">
        <div className="container-arch">
          <div className="max-w-3xl space-y-12 text-base leading-[1.8] text-[var(--ink-muted)]">
            <div className="space-y-3">
              <h2 className="text-2xl font-light text-[var(--brand-charcoal)]">
                1. Information You Share via the Enquiry Form
              </h2>
              <p>
                The enquiry form on our{" "}
                <Link
                  href="/contact"
                  prefetch={false}
                  className="text-[var(--brand-charcoal)] underline underline-offset-4"
                >
                  Contact page
                </Link>{" "}
                does not store or send your details to a backend server. All
                enquiry details are sent through WhatsApp directly from your
                browser, with your message prefilled so you can review and send
                it to{" "}
                <a
                  href={site.contact.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--brand-charcoal)] underline underline-offset-4"
                >
                  {site.contact.whatsapp.display}
                </a>
                .
              </p>
            </div>

            <div className="space-y-3 pt-8 border-t border-[var(--rule-hairline)]">
              <h2 className="text-2xl font-light text-[var(--brand-charcoal)]">
                2. Optional Analytics &amp; Consent
              </h2>
              <p>
                We may use Meta Pixel solely to measure website visits and
                contact actions. Tracking loads{" "}
                <strong className="font-bold text-[var(--brand-charcoal)]">
                  only after you accept
                </strong>{" "}
                our consent notice. If you decline or leave it unanswered, no
                advertising tracker runs and you can use every page normally.
              </p>
            </div>

            <div className="space-y-3 pt-8 border-t border-[var(--rule-hairline)]">
              <h2 className="text-2xl font-light text-[var(--brand-charcoal)]">
                3. External Links
              </h2>
              <p>
                Links to WhatsApp, phone diallers, email apps, and Google Maps
                take you to third-party services governed by their own privacy
                policies.
              </p>
            </div>

            <div className="space-y-3 pt-8 border-t border-[var(--rule-hairline)]">
              <h2 className="text-2xl font-light text-[var(--brand-charcoal)]">
                4. Contact for Privacy Requests
              </h2>
              <p>
                To ask about or request deletion of information you submitted,
                please write to{" "}
                <a
                  href={site.contact.email.href}
                  className="text-[var(--brand-charcoal)] underline underline-offset-4"
                >
                  {site.contact.email.display}
                </a>{" "}
                or call{" "}
                <a
                  href={site.contact.primaryPhone.href}
                  className="text-[var(--brand-charcoal)] underline underline-offset-4"
                >
                  {site.contact.primaryPhone.display}
                </a>
                .
              </p>
              <address className="not-italic text-sm pt-2 text-[var(--ink-subtle)]">
                {site.contact.address.full}
              </address>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
