import type { Metadata } from "next";
import { site } from "@content/site";
import { PageHeader } from "@/components/PageHeader";
import { EnterpriseCatalogue } from "@/components/EnterpriseCatalogue";
import { ButtonLink } from "@/components/Button";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "Spaceline Enterprises | False Ceiling & Materials in Pune",
  },
  description:
    "Spaceline Enterprises offers false ceiling products and other architectural and interior materials in Pune. Enquire directly for details and specifications.",
  alternates: { canonical: "/enterprises" },
  openGraph: {
    title: "Spaceline Enterprises | False Ceiling & Materials in Pune",
    description:
      "False ceiling products and other materials in Pune by Spaceline Enterprises.",
    url: "/enterprises",
  },
};

export default function EnterprisesPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Enterprises", path: "/enterprises" },
        ])}
      />
      {/* Plain Lato heading — no imitated logo since spaceline-enterprises-logo.* is not provided */}
      <PageHeader
        eyebrow="Materials & Supply"
        title="Spaceline Enterprises"
        description="False ceiling products and other materials supporting architectural and interior projects. Browse categories below and enquire directly for specifications."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Enterprises" },
        ]}
        tone="white"
      />

      <section className="bg-[var(--brand-white)] py-16 md:py-24">
        <div className="container-arch">
          <EnterpriseCatalogue />
        </div>
      </section>

      {/* Enquiry Strip */}
      <section className="bg-[var(--brand-beige)] border-t border-[var(--rule-hairline)] py-20 md:py-24">
        <div className="container-arch flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="eyebrow text-[var(--ink-subtle)]">
              Spaceline Enterprises
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-[var(--brand-charcoal)]">
              Need product details or material recommendations?
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              Send an enquiry with your requirement and our team in {site.city}{" "}
              will follow up directly.
            </p>
          </div>
          <ButtonLink
            href="/contact?service=Enterprises"
            variant="primary"
            size="lg"
          >
            Enquire Now <span aria-hidden="true">&rarr;</span>
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
