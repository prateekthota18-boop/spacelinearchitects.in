import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@content/site";
import {
  interiorsProjects,
  INTERIORS_CATEGORY_ORDER,
} from "@content/projects";
import { PageHeader } from "@/components/PageHeader";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { ButtonLink } from "@/components/Button";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Interior Designers in Pune",
  description:
    "Explore residential and commercial interior design projects in Pune by Spaceline Architects, including living rooms, bedrooms, modular kitchens, and turnkey interiors.",
  alternates: { canonical: "/interiors" },
  openGraph: {
    title: "Interior Designers in Pune | Spaceline Architects",
    description:
      "Explore residential and commercial interior design projects in Pune by Spaceline Architects, including living rooms, bedrooms, modular kitchens, and turnkey interiors.",
    url: "/interiors",
  },
};

export default function InteriorsPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Interiors", path: "/interiors" },
        ])}
      />

      <PageHeader
        eyebrow="Interiors"
        title="Interior Design Projects"
        description="Residential and commercial interior design in Pune—covering living rooms, bedrooms, modular kitchens, and turnkey interior solutions built for daily use."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Interiors" },
        ]}
        tone="beige"
      />

      {/* Primary content: Category-based project portfolio */}
      <section className="bg-[var(--brand-white)] py-14 md:py-20">
        <div className="container-arch">
          <PortfolioGrid
            projects={interiorsProjects}
            categoryOrder={INTERIORS_CATEGORY_ORDER}
            ariaLabel="Interior project categories"
          />
        </div>
      </section>

      {/* Enquiry CTA + subtle link to Architecture */}
      <section className="bg-[var(--brand-tan)] border-t border-[rgba(43,43,41,0.2)] py-16 md:py-24">
        <div className="container-arch flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-4 max-w-2xl">
            <p className="eyebrow text-[var(--brand-charcoal)] opacity-80">
              Enquiry
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-[var(--brand-charcoal)]">
              Planning an interior project in {site.city}?
            </h2>
            <Link
              href="/architecture"
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--brand-charcoal)] border-b border-[var(--brand-charcoal)] pb-1 hover:opacity-70 transition-opacity"
            >
              Explore Architecture Projects{" "}
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
          <ButtonLink
            href="/contact?service=Interiors"
            variant="primary"
            size="lg"
          >
            Enquire for Interiors <span aria-hidden="true">&rarr;</span>
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
