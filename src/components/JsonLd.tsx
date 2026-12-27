import { site, SITE_URL } from "@content/site";

interface JsonLdProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function getStudioJsonLd(): Record<string, unknown> {
  const baseUrl = SITE_URL || undefined;
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: site.name,
    foundingDate: String(site.established),
    description: site.seo.defaultDescription,
    ...(baseUrl ? { url: baseUrl, image: `${baseUrl}/brand/og-image.png` } : {}),
    email: site.contact.email.display,
    telephone: site.contact.primaryPhone.raw,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: site.contact.primaryPhone.raw,
        contactType: "customer service",
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: site.contact.secondaryPhone.raw,
        contactType: "customer service",
        areaServed: "IN",
      },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.contact.address.line1}, ${site.contact.address.line2}`,
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411060",
      addressCountry: "IN",
    },
    founder: {
      "@type": "Person",
      name: site.founder.name,
      jobTitle: site.founder.role,
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: site.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service.title,
          description: service.shortDescription,
        },
      })),
    },
  };
}

export function getFounderJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.founder.name,
    jobTitle: site.founder.role,
    description: site.founder.bio,
    worksFor: {
      "@type": "ProfessionalService",
      name: site.name,
      ...(SITE_URL ? { url: SITE_URL } : {}),
    },
  };
}

export function getBreadcrumbJsonLd(
  items: { name: string; path: string }[]
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      ...(SITE_URL ? { item: `${SITE_URL}${item.path}` } : {}),
    })),
  };
}
