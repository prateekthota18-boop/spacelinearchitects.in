import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@content/site";
import {
  architectureProjects,
  ARCHITECTURE_CATEGORY_ORDER,
} from "@content/projects";
import { PageHeader } from "@/components/PageHeader";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { ButtonLink } from "@/components/Button";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Architecture Firm in Pune",
  description:
    "Explore residential architecture, villa and bungalow design, and commercial architectural planning in Pune by Spaceline Architects.",
  alternates: { canonical: "/architecture" },
  openGraph: {
    title: "Architecture Firm in Pune | Spaceline Architects",
    description:
      "Explore residential architecture, villa and bungalow design, and commercial architectural planning in Pune by Spaceline Architects.",
    url: "/architecture",
  },
};

export default function ArchitecturePage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Architecture", path: "/architecture" },
        ])}
      />

      <PageHeader
        eyebrow="Architecture"
        title="Architecture Projects"
        description="Residential architecture, villa and bungalow design, and commercial architectural planning in Pune—balancing practical layouts with considered aesthetics."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture" },
        ]}
        tone="white"
      />

      {/* Primary content: Category-based project portfolio */}
      <section className="bg-[var(--brand-beige)] border-b border-[var(--rule-hairline)] py-14 md:py-20">
        <div className="container-arch">
          <PortfolioGrid
            projects={architectureProjects}
            categoryOrder={ARCHITECTURE_CATEGORY_ORDER}
            ariaLabel="Architecture project categories"
          />
        </div>
      </section>

      {/* Enquiry CTA + subtle link to Interiors */}
      <section className="bg-[var(--brand-white)] py-16 md:py-24">
        <div className="container-arch flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <p className="eyebrow text-[var(--ink-subtle)]">Enquiry</p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-[var(--brand-charcoal)]">
              Speak with our architects in {site.city}.
            </h2>
            <Link
              href="/interiors"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--brand-charcoal)] border-b border-[var(--brand-charcoal)] pb-1 hover:opacity-70 transition-opacity"
            >
              Explore Interior Design Projects{" "}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <ButtonLink
            href="/contact?service=Architecture"
            variant="primary"
            size="lg"
          >
            Enquire for Architecture <span aria-hidden="true">&rarr;</span>
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
