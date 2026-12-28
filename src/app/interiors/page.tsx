import type { Metadata } from "next";
import { site } from "@content/site";
import { interiorsProjects } from "@content/projects";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { ButtonLink } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Interior Designers in Pune",
  description:
    "Interior design studio in Pune offering residential, commercial, and home interior design tailored to aesthetics, functionality, and lasting comfort.",
  alternates: { canonical: "/interiors" },
  openGraph: {
    title: "Interior Designers in Pune | Spaceline Architects",
    description:
      "Interior design studio in Pune offering residential, commercial, and home interior design tailored to aesthetics, functionality, and lasting comfort.",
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
        title="Interior design built for calm, daily living."
        description="Home, residential, and commercial interiors in Pune composed around circulation, daylight, material harmony, and comfort."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Interiors" },
        ]}
        tone="beige"
      />

      {/* Overview */}
      <section className="bg-[var(--brand-white)] py-16 md:py-24 border-b border-[var(--rule-hairline)]">
        <div className="container-arch">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-3">
                <h2 className="eyebrow text-[var(--ink-subtle)]">
                  Interior Design Approach
                </h2>
                <span className="rule-accent" aria-hidden="true" />
              </div>
              <div className="lg:col-span-8 space-y-5 max-w-3xl text-base sm:text-[17px] leading-[1.78] text-[var(--ink-muted)]">
                <p>
                  Every project at our interior design studio in {site.city}{" "}
                  begins by listening to how a space needs to function. Whether
                  planning home interior design or a commercial environment, we
                  align layout, surfaces, lighting, and detailing into a calm,
                  coherent whole.
                </p>
                <p>
                  Rather than chasing fleeting ornament, our residential and
                  commercial interior designers prioritise clarity, tactility,
                  and enduring comfort tailored to each client.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Large Asymmetric Alternating Image Compositions */}
      <section className="bg-[var(--brand-white)] py-16 md:py-24">
        <div className="container-arch divide-y divide-[var(--rule-hairline)]">
          {interiorsProjects.map((project, index) => {
            const reversed = index % 2 === 1;
            const num = String(index + 1).padStart(2, "0");

            return (
              <Reveal key={project.id}>
                <article
                  className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center ${
                    index === 0 ? "pb-16 md:pb-24" : "py-16 md:py-24"
                  }`}
                >
                  <div
                    className={`lg:col-span-7 ${
                      reversed ? "lg:order-2" : "lg:order-1"
                    }`}
                  >
                    <ImageSlot
                      label={project.placeholderLabel}
                      aspect={index % 2 === 0 ? "16/10" : "4/3"}
                      tone={index % 2 === 0 ? "beige" : "tan"}
                      image={project.image}
                    />
                  </div>

                  <div
                    className={`lg:col-span-5 space-y-5 ${
                      reversed ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <span className="eyebrow text-[var(--ink-subtle)]">
                      {num}
                    </span>
                    <h2 className="text-[clamp(1.75rem,2.6vw,2.35rem)] font-light text-[var(--brand-charcoal)]">
                      {project.title}
                    </h2>
                    <span className="rule-accent" aria-hidden="true" />
                    <dl className="pt-2 space-y-3 text-sm">
                      <div className="flex items-baseline justify-between gap-4 border-b border-[var(--rule-hairline)] pb-2.5">
                        <dt className="eyebrow text-[10px] text-[var(--ink-subtle)]">
                          Discipline
                        </dt>
                        <dd className="text-[var(--brand-charcoal)]">
                          {project.discipline}
                        </dd>
                      </div>
                      <div className="flex items-baseline justify-between gap-4 border-b border-[var(--rule-hairline)] pb-2.5">
                        <dt className="eyebrow text-[10px] text-[var(--ink-subtle)]">
                          Information
                        </dt>
                        <dd className="text-[var(--ink-muted)]">
                          {project.caption}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="bg-[var(--brand-tan)] border-t border-[rgba(43,43,41,0.2)] py-20 md:py-24">
        <div className="container-arch flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="eyebrow text-[var(--brand-charcoal)] opacity-80">
              Enquiry
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-[var(--brand-charcoal)]">
              Planning an interior project in {site.city}?
            </h2>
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
