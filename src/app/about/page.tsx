import type { Metadata } from "next";
import { site } from "@content/site";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { RuleFrame } from "@/components/RuleFrame";
import { ButtonLink } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: {
    absolute: "About Spaceline Architects | Ar. Pranay Ghule, Pune",
  },
  description:
    "About Spaceline Architects, an architecture and interior design studio in Pune established in 2020 and led by Founder & Principal Architect Ar. Pranay Ghule.",
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Spaceline Architects | Ar. Pranay Ghule, Pune",
    description:
      "About Spaceline Architects, an architecture and interior design studio in Pune established in 2020 and led by Founder & Principal Architect Ar. Pranay Ghule.",
    url: "/about",
  },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
      <PageHeader
        eyebrow={`About — Est. ${site.established}`}
        title="An architecture and interior design studio in Pune."
        description={`${site.name} is based in ${site.city}, ${site.state}, offering thoughtful architecture, interior design, and material solutions.`}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About" },
        ]}
        tone="white"
      />

      {/* Studio Introduction */}
      <section className="bg-[var(--brand-white)] py-16 md:py-24">
        <div className="container-arch">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
              <div className="lg:col-span-6">
                <ImageSlot
                  label="Studio image"
                  aspect="4/3"
                  tone="beige"
                  image={{
                    src: "/images/products/materials-01",
                    alt: "Curated architectural material samples representing Spaceline Architects",
                    widths: [640, 1024, 1152],
                  }}
                />
              </div>
              <div className="lg:col-span-6 space-y-6">
                <p className="eyebrow text-[var(--ink-subtle)]">The Studio</p>
                <h2 className="text-[clamp(1.85rem,3vw,2.6rem)] font-light text-[var(--brand-charcoal)]">
                  {site.name}, {site.city}
                </h2>
                <span className="rule-accent" aria-hidden="true" />
                <div className="space-y-4 text-base text-[var(--ink-muted)] leading-[1.78]">
                  <p>
                    Established in {site.established} in {site.city},{" "}
                    {site.state}, {site.name} is an architecture firm and
                    interior design studio offering residential, commercial, and
                    false ceiling material solutions through Spaceline
                    Enterprises.
                  </p>
                  <p>
                    Our studio focuses on turning client ideas into meaningful,
                    well-resolved spaces that unite aesthetics, functionality,
                    and everyday comfort.
                  </p>
                </div>
                <dl className="pt-4 grid grid-cols-2 gap-6 border-t border-[var(--rule-hairline)]">
                  <div>
                    <dt className="eyebrow text-[10px] text-[var(--ink-subtle)]">
                      Established
                    </dt>
                    <dd className="mt-1 text-xl font-light text-[var(--brand-charcoal)]">
                      {site.established}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-[10px] text-[var(--ink-subtle)]">
                      Location
                    </dt>
                    <dd className="mt-1 text-xl font-light text-[var(--brand-charcoal)]">
                      {site.city}, {site.country}
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founder Profile with verbatim bio + signature RuleFrame */}
      <section className="bg-[var(--brand-tan)] border-y border-[rgba(43,43,41,0.2)] py-20 md:py-28">
        <div className="container-arch">
          <Reveal>
            <RuleFrame
              gapLabel="Founder Profile"
              gapPosition="top-left"
              className="p-6 sm:p-10 lg:p-14"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                <div className="lg:col-span-4 max-w-sm lg:max-w-none">
                  <ImageSlot
                    label="Founder portrait"
                    aspect="4/5"
                    tone="beige"
                  />
                </div>
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <p className="eyebrow text-[var(--brand-charcoal)] opacity-75">
                      {site.founder.role}
                    </p>
                    <h2 className="mt-3 text-[clamp(2rem,3.3vw,3rem)] font-light text-[var(--brand-charcoal)]">
                      {site.founder.name}
                    </h2>
                  </div>
                  <span className="rule-accent" aria-hidden="true" />
                  <p className="text-base sm:text-[17px] leading-[1.8] text-[var(--brand-charcoal)] max-w-2xl">
                    {site.founder.bio}
                  </p>
                </div>
              </div>
            </RuleFrame>
          </Reveal>
        </div>
      </section>

      {/* Design Philosophy — 2nd and final blueprint linework background section */}
      <section className="relative overflow-hidden bg-[var(--brand-white)] py-20 md:py-28 border-b border-[var(--rule-hairline)]">
        <div aria-hidden="true" className="blueprint-bg absolute inset-0" />
        <div className="container-arch relative z-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-4">
                <p className="eyebrow text-[var(--ink-subtle)]">
                  Design Philosophy
                </p>
                <span className="rule-accent" aria-hidden="true" />
              </div>
              <div className="lg:col-span-8 space-y-6 max-w-3xl">
                <h2 className="text-[clamp(1.85rem,3.1vw,2.75rem)] font-light leading-[1.15] text-[var(--brand-charcoal)]">
                  Meaningful spaces emerge where thoughtfulness meets craft.
                </h2>
                <p className="text-base sm:text-[17px] leading-[1.78] text-[var(--ink-muted)]">
                  Our design philosophy begins with understanding intent before
                  form. By aligning architectural structure, interior comfort,
                  and practical use, we aim to create spaces that feel calm,
                  purposeful, and enduring.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Four Core Values — sharp editorial grid, no icons */}
      <section className="bg-[var(--brand-beige)] py-20 md:py-28">
        <div className="container-arch">
          <Reveal>
            <div className="pb-10 border-b border-[var(--rule-hairline)] space-y-3">
              <p className="eyebrow text-[var(--ink-subtle)]">Core Values</p>
              <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] font-light text-[var(--brand-charcoal)]">
                What Guides Our Work
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:gap-x-8 sm:gap-y-10 mt-12">
            {site.values.map((value, index) => (
              <Reveal key={value.title} delayMs={index * 60}>
                <div className="py-6 sm:py-0 sm:pt-6 sm:border-t border-[rgba(43,43,41,0.25)] space-y-3">
                  <span className="eyebrow text-[var(--ink-subtle)]">
                    {value.number}
                  </span>
                  <h3 className="text-2xl font-light text-[var(--brand-charcoal)]">
                    {value.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] leading-[1.7] text-[var(--ink-muted)]">
                    {value.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[var(--brand-white)] py-20 md:py-24">
        <div className="container-arch flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="eyebrow text-[var(--ink-subtle)]">Connect</p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-[var(--brand-charcoal)]">
              Get in touch with {site.name}.
            </h2>
          </div>
          <ButtonLink href="/contact" variant="primary" size="lg">
            Contact Us <span aria-hidden="true">&rarr;</span>
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
