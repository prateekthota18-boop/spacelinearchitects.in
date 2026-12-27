import type { Metadata } from "next";
import { site } from "@content/site";
import { architectureProjects } from "@content/projects";
import { PageHeader } from "@/components/PageHeader";
import { ImageSlot } from "@/components/ImageSlot";
import { ButtonLink } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Architecture in Pune",
  description:
    "Architectural planning and design services in Pune by Spaceline Architects. Thoughtful spaces shaped by aesthetics, functionality, and comfort.",
  alternates: { canonical: "/architecture" },
  openGraph: {
    title: "Architecture in Pune | Spaceline Architects",
    description:
      "Architectural planning and design services in Pune by Spaceline Architects.",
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
        title="Spaces shaped from first principles."
        description="Thoughtful architectural planning and design grounded in proportion, daylight, and purposeful everyday use."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Architecture" },
        ]}
        tone="white"
      />

      {/* Wide Intro Image + Overview */}
      <section className="bg-[var(--brand-white)] py-16 md:py-24">
        <div className="container-arch space-y-14 md:space-y-20">
          <Reveal>
            <ImageSlot
              label="Architecture hero image"
              aspect="16/9"
              tone="beige"
              image={site.hero.image}
              sizes="(max-width: 1360px) 100vw, 1360px"
              priority
            />
          </Reveal>

          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 pt-10 border-t border-[var(--rule-hairline)]">
              <div className="lg:col-span-4 space-y-3">
                <p className="eyebrow text-[var(--ink-subtle)]">Overview</p>
                <span className="rule-accent" aria-hidden="true" />
              </div>
              <div className="lg:col-span-8 space-y-5 max-w-3xl text-base sm:text-[17px] leading-[1.78] text-[var(--ink-muted)]">
                <p>
                  At {site.name}, architectural design begins with how a space
                  is experienced, moved through, and inhabited over time. Every
                  commission balances clarity of form with practical site
                  planning.
                </p>
                <p>
                  From initial concept thinking to resolved spatial layouts, our
                  approach brings together aesthetics, functionality, and
                  comfort into cohesive built environments in {site.city} and
                  beyond.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Editorial Project Grid */}
      <section className="bg-[var(--brand-beige)] border-y border-[var(--rule-hairline)] py-20 md:py-28">
        <div className="container-arch">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 pb-10 border-b border-[var(--rule-hairline)]">
              <div className="space-y-2">
                <p className="eyebrow text-[var(--ink-subtle)]">
                  Selected Work
                </p>
                <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] font-light text-[var(--brand-charcoal)]">
                  Architectural Projects
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                Project details on request
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-x-10 items-start">
            {architectureProjects.map((project, index) => {
              const span =
                index === 0 || index === 3 ? "md:col-span-7" : "md:col-span-5";
              const offset = index === 1 ? "md:mt-16" : "";

              return (
                <Reveal
                  key={project.id}
                  className={`${span} ${offset}`}
                  delayMs={index * 60}
                >
                  <article className="group">
                    <ImageSlot
                      label={project.placeholderLabel}
                      aspect={project.aspect}
                      tone={index % 2 === 0 ? "charcoal" : "tan"}
                      image={project.image}
                      hoverScale
                    />
                    <div className="mt-4 pt-3 border-t border-[rgba(43,43,41,0.18)] flex items-baseline justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-normal text-[var(--brand-charcoal)]">
                          {project.title}
                        </h3>
                        <p className="text-xs text-[var(--ink-subtle)] mt-0.5">
                          {project.caption}
                        </p>
                      </div>
                      <span className="eyebrow text-[10px] text-[var(--ink-subtle)] shrink-0">
                        {project.category}
                      </span>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enquiry CTA */}
      <section className="bg-[var(--brand-white)] py-20 md:py-24">
        <div className="container-arch flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="eyebrow text-[var(--ink-subtle)]">Enquiry</p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-[var(--brand-charcoal)]">
              Discuss an architectural requirement with our studio.
            </h2>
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
