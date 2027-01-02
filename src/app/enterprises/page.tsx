import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { PageHeader } from "@/components/PageHeader";
import {
  EnterpriseCatalogue,
  type EnterpriseProduct,
} from "@/components/EnterpriseCatalogue";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Spaceline Enterprises | Wall Panels & Ceiling Materials in Pune",
  absoluteTitle: true,
  description:
    "Wall panels and ceiling materials for interior projects in Pune. Browse Fluted Panels, PVC Louvers, and PVC Ceiling designs from Spaceline Enterprises.",
  path: "/enterprises",
});

function loadEnterpriseProducts(): EnterpriseProduct[] {
  const filePath = path.join(process.cwd(), "public", "products", "products.json");
  const raw = fs.readFileSync(filePath, "utf8");
  const parsed = JSON.parse(raw);
  return Array.isArray(parsed) ? parsed : [];
}

export default function EnterprisesPage() {
  const products = loadEnterpriseProducts();

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Enterprises", path: "/enterprises" },
        ])}
      />

      <PageHeader
        eyebrow="Materials & Supply"
        title="Spaceline Enterprises"
        description="Wall panels and ceiling materials for interior projects in Pune."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Enterprises" },
        ]}
        tone="white"
      />

      <section className="bg-[var(--brand-white)] py-14 md:py-20">
        <div className="container-arch">
          <EnterpriseCatalogue products={products} />
        </div>
      </section>
    </>
  );
}
