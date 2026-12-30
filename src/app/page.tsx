import Link from "next/link";
import { preload } from "react-dom";
import type { Metadata } from "next";
import { site } from "@content/site";
import { buildPageMetadata } from "@/lib/seo";
import { homeFeaturedProjects } from "@content/projects";
import { ButtonLink } from "@/components/Button";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import { BlueprintMask } from "@/components/BlueprintMask";
import { ProcessSection } from "@/components/ProcessSection";
import { HeroSection } from "@/components/HeroSection";
import { TestimonialsStrip } from "@/components/TestimonialsStrip";

export const metadata: Metadata = buildPageMetadata({
  title: "Architects & Interior Designers in Pune | Spaceline Architects",
  absoluteTitle: true,
  description:
    "Spaceline Architects is an architecture and interior design studio in Pune, Maharashtra, established in 2020. Residential, commercial, and false ceiling solutions.",
  path: "/",
});

export default function HomePage() {
  const [proj1, proj2, proj3, proj4] = homeFeaturedProjects;
  const heroAvifSrcSet = site.hero.image.widths
    .map((w) => `${site.hero.image.src}-${w}.avif ${w}w`)
    .join(", ");

  // Hoist responsive hero AVIF preload into <head> on `/` only (zero duplicate requests)
  preload(`${site.hero.image.src}-1600.avif`, {
    as: "image",
    type: "image/avif",
    imageSrcSet: heroAvifSrcSet,
    imageSizes: "(max-width: 1024px) 100vw, 100vw",
    fetchPriority: "high",
  });

  return (
    <>
      {/* 1. Split Hero — 42% white / 58% edge-to-edge photo on desktop, compact above-fold stack on mobile */}
      <HeroSection />

      {/* 2. Studio Introduction — kept clean so only one blueprint instance appears per screen */}
      <section className="relative overflow-hidden bg-[var(--brand-white)] py-20 md:py-28 lg:py-32">
        <div className="container-arch relative z-10">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              <div className="lg:col-span-4 space-y-4">
                <p className="eyebrow text-[var(--ink-subtle)]">The Studio</p>
                <span className="rule-accent" aria-hidden="true" />
              </div>

              <div className="lg:col-span-8 space-y-7 max-w-3xl">
                <h2 className="text-[clamp(1.95rem,3.2vw,2.85rem)] font-normal leading-[1.14] text-[var(--brand-charcoal)]">
                  An architecture firm in Pune built around clear planning.
                </h2>
                <p className="text-base sm:text-[17.5px] leading-[1.75] text-[var(--ink-muted)] max-w-2xl">
                  Working across residential and commercial commissions, we
                  treat building layout and interior design as one continuous
                  process—resolving proportion, natural light, and material
                  choices together before work reaches site.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-charcoal)]">
                  <Link
                    href="/about#inside-our-studio"
                    className="inline-flex items-center gap-2 border-b border-[var(--brand-charcoal)] pb-1 hover:opacity-70 transition-opacity"
                  >
                    Discover Our Studio <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Subtle real studio preview — two authentic Pune office photographs */}
          <Reveal delayMs={80}>
            <div className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {[site.studioPhotos.items[1], site.studioPhotos.items[3]].map(
                (photo) => (
                  <Link
                    key={photo.id}
                    href="/about#inside-our-studio"
                    className="group block space-y-2.5"
                  >
                    <ImageSlot
                      label={photo.caption}
                      aspect="3/2"
                      tone="beige"
                      image={photo.image}
                      sizes="(max-width: 640px) 100vw, 50vw"
                      hoverScale
                    />
                    <span className="block text-[13px] text-[var(--ink-subtle)] tracking-[0.01em]">
                      {photo.caption}
                    </span>
                  </Link>
                )
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2b. Studio Highlights / By the Numbers — placeholder figures until verified */}
      <section
        aria-label="Studio highlights"
        className="on-dark bg-[var(--brand-charcoal)] text-[var(--brand-white)] border-t border-[rgba(43,43,41,0.12)]"
      >
        <div className="container-arch py-12 sm:py-14 md:py-16">
          <Reveal>
            <dl className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[var(--rule-inverse)] text-center">
              {site.highlights.map((item) => (
                <div
                  key={item.label}
                  className="py-7 first:pt-2 last:pb-2 sm:py-2 sm:px-6 lg:px-10 space-y-2.5"
                >
                  <dd className="text-[clamp(2.35rem,4.2vw,3.5rem)] font-normal tracking-[-0.025em] leading-none text-[var(--brand-white)] tabular-nums">
                    {item.value}
                  </dd>
                  <dt className="eyebrow text-[11px] text-[var(--brand-tan)]">
                    {item.label}
                  </dt>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* 3. Architecture / Interiors / Enterprise Previews */}
      <section className="bg-[var(--brand-beige)] border-y border-[var(--rule-hairline)] py-20 md:py-28">
        <div className="container-arch">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[var(--rule-hairline)]">
              <div className="space-y-3">
                <p className="eyebrow text-[var(--ink-subtle)]">What We Do</p>
                <h2 className="text-[clamp(2rem,3.1vw,2.75rem)] font-normal leading-[1.14] text-[var(--brand-charcoal)]">
                  Architecture, Interiors &amp; Enterprises
                </h2>
              </div>
              <p className="text-[15.5px] sm:text-base text-[var(--ink-muted)] max-w-md leading-[1.7]">
                Three connected divisions supporting projects from architectural
                planning through interior design services and material supply.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-10 lg:gap-12">
            {site.services.map((service, index) => (
              <Reveal key={service.id} delayMs={index * 70}>
                <article className="group h-full flex flex-col">
                  <Link href={service.href} className="block mb-6">
                    <ImageSlot
                      label={service.imageLabel}
                      aspect="4/3"
                      tone={index === 1 ? "tan" : "charcoal"}
                      image={service.image}
                      hoverScale
                    />
                  </Link>

                  <div className="flex items-center gap-3 mb-3">
                    <span className="eyebrow text-[var(--ink-subtle)]">
                      {service.number}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-px flex-1 bg-[rgba(43,43,41,0.18)]"
                    />
                  </div>

                  <h3 className="text-[24px] sm:text-[27px] font-normal tracking-[-0.015em] text-[var(--brand-charcoal)]">
                    <Link
                      href={service.href}
                      className="hover:opacity-75 transition-opacity"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.72] text-[var(--ink-muted)] flex-1">
                    {service.shortDescription}
                  </p>

                  <div className="mt-6 pt-4 border-t border-[rgba(43,43,41,0.14)]">
                    <Link
                      href={service.href}
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--brand-charcoal)] hover:opacity-70 transition-opacity"
                    >
                      Explore {service.title}{" "}
                      <span aria-hidden="true">&rarr;</span>
                    </Link>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Process Section — From First Conversation to Handover */}
      <ProcessSection />

      {/* 5. Selected Projects — asymmetric architectural monograph grid */}
      <section className="bg-[var(--brand-white)] py-20 md:py-28 lg:py-32">
        <div className="container-arch">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5 pb-10 border-b border-[var(--rule-hairline)]">
              <div className="space-y-3 max-w-lg">
                <p className="eyebrow text-[var(--ink-subtle)]">Portfolio</p>
                <h2 className="text-[clamp(2rem,3.1vw,2.75rem)] font-normal leading-[1.14] text-[var(--brand-charcoal)]">
                  Selected Projects
                </h2>
                <p className="text-[15.5px] sm:text-base text-[var(--ink-muted)] leading-[1.7]">
                  Architectural and interior work across residential and
                  commercial briefs in {site.city}.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <Link
                  href="/architecture"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--brand-charcoal)] border-b border-[var(--brand-charcoal)] pb-1 hover:opacity-70 transition-opacity"
                >
                  Explore Architecture Projects{" "}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
                <Link
                  href="/interiors"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--brand-charcoal)] border-b border-[var(--brand-charcoal)] pb-1 hover:opacity-70 transition-opacity"
                >
                  Explore Interior Projects{" "}
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-12 gap-y-12 md:gap-x-8 lg:gap-x-12 items-start">
            {proj1 ? (
              <Reveal className="md:col-span-5">
                <article className="group">
                  <Link href="/architecture" className="block">
                    <ImageSlot
                      label={proj1.placeholderLabel}
                      aspect={proj1.aspect}
                      tone="beige"
                      image={proj1.image}
                      hoverScale
                    />
                  </Link>
                  <div className="mt-4 pt-3 border-t border-[var(--rule-hairline)] flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-[19px] sm:text-[21px] font-normal tracking-[-0.01em] text-[var(--brand-charcoal)]">
                        <Link
                          href="/architecture"
                          className="hover:opacity-70 transition-opacity"
                        >
                          {proj1.title}
                        </Link>
                      </h3>
                      <p className="text-[13px] text-[var(--ink-subtle)] mt-1">
                        {proj1.caption}
                      </p>
                    </div>
                    <span className="eyebrow text-[11px] text-[var(--ink-subtle)] shrink-0">
                      {proj1.portfolioCategory ?? proj1.category}
                    </span>
                  </div>
                </article>
              </Reveal>
            ) : null}

            {proj2 ? (
              <Reveal className="md:col-span-7 md:mt-16" delayMs={80}>
                <article className="group">
                  <Link href="/architecture" className="block">
                    <ImageSlot
                      label={proj2.placeholderLabel}
                      aspect="16/10"
                      tone="tan"
                      image={proj2.image}
                      hoverScale
                    />
                  </Link>
                  <div className="mt-4 pt-3 border-t border-[var(--rule-hairline)] flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-[19px] sm:text-[21px] font-normal tracking-[-0.01em] text-[var(--brand-charcoal)]">
                        <Link
                          href="/architecture"
                          className="hover:opacity-70 transition-opacity"
                        >
                          {proj2.title}
                        </Link>
                      </h3>
                      <p className="text-[13px] text-[var(--ink-subtle)] mt-1">
                        {proj2.caption}
                      </p>
                    </div>
                    <span className="eyebrow text-[11px] text-[var(--ink-subtle)] shrink-0">
                      {proj2.portfolioCategory ?? proj2.category}
                    </span>
                  </div>
                </article>
              </Reveal>
            ) : null}

            {proj3 ? (
              <Reveal className="md:col-span-7" delayMs={40}>
                <article className="group">
                  <Link href="/interiors" className="block">
                    <ImageSlot
                      label={proj3.placeholderLabel}
                      aspect="16/10"
                      tone="tan"
                      image={proj3.image}
                      hoverScale
                    />
                  </Link>
                  <div className="mt-4 pt-3 border-t border-[var(--rule-hairline)] flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-[19px] sm:text-[21px] font-normal tracking-[-0.01em] text-[var(--brand-charcoal)]">
                        <Link
                          href="/interiors"
                          className="hover:opacity-70 transition-opacity"
                        >
                          {proj3.title}
                        </Link>
                      </h3>
                      <p className="text-[13px] text-[var(--ink-subtle)] mt-1">
                        {proj3.caption}
                      </p>
                    </div>
                    <span className="eyebrow text-[11px] text-[var(--ink-subtle)] shrink-0">
                      {proj3.portfolioCategory ?? proj3.category}
                    </span>
                  </div>
                </article>
              </Reveal>
            ) : null}

            {proj4 ? (
              <Reveal className="md:col-span-5 md:mt-12" delayMs={100}>
                <article className="group">
                  <Link href="/interiors" className="block">
                    <ImageSlot
                      label={proj4.placeholderLabel}
                      aspect={proj4.aspect}
                      tone="beige"
                      image={proj4.image}
                      hoverScale
                    />
                  </Link>
                  <div className="mt-4 pt-3 border-t border-[var(--rule-hairline)] flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="text-[19px] sm:text-[21px] font-normal tracking-[-0.01em] text-[var(--brand-charcoal)]">
                        <Link
                          href="/interiors"
                          className="hover:opacity-70 transition-opacity"
                        >
                          {proj4.title}
                        </Link>
                      </h3>
                      <p className="text-[13px] text-[var(--ink-subtle)] mt-1">
                        {proj4.caption}
                      </p>
                    </div>
                    <span className="eyebrow text-[11px] text-[var(--ink-subtle)] shrink-0">
                      {proj4.portfolioCategory ?? proj4.category}
                    </span>
                  </div>
                </article>
              </Reveal>
            ) : null}
          </div>
        </div>
      </section>

      {/* 6. Testimonials Strip (hidden in production while fewer than 3 reviews exist) */}
      <TestimonialsStrip />

      {/* 7. Closing Enquiry Section — faint dark blueprint mask (distinct upper-right crop, clear of footer) */}
      <section className="relative overflow-hidden bg-[var(--brand-white)] py-20 md:py-28 pb-24 md:pb-32">
        <BlueprintMask
          tone="charcoal"
          opacity={0.07}
          position="right -14% top -8%"
          size="min(620px, 64vw) auto"
          lazy
          className="absolute inset-x-0 top-0 h-[78%]"
        />
        <div className="container-arch relative z-10">
          <Reveal>
            <div className="max-w-4xl mx-auto text-center space-y-6">
              <p className="eyebrow text-[var(--ink-subtle)]">
                Start a Conversation
              </p>
              <h2 className="text-[clamp(2.05rem,3.7vw,3.2rem)] font-normal leading-[1.12] text-[var(--brand-charcoal)]">
                Planning an architecture, interior, or material project in{" "}
                {site.city}?
              </h2>
              <p className="text-base sm:text-[17.5px] text-[var(--ink-muted)] max-w-2xl mx-auto leading-[1.72]">
                Speak with our architects and interior designers in Autadwadi
                Handewadi, Nyati County, NIBM, {site.city} about residential,
                commercial, or Spaceline Enterprises enquiries.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <ButtonLink href="/contact" variant="primary" size="lg">
                  Enquire Now <span aria-hidden="true">&rarr;</span>
                </ButtonLink>
                <TrackedAnchor
                  href={site.contact.primaryPhone.href}
                  method="phone"
                  className="inline-flex items-center justify-center px-7 py-4 text-xs font-bold uppercase tracking-[0.14em] border border-[var(--brand-charcoal)] text-[var(--brand-charcoal)] hover:bg-[var(--brand-beige)] transition-colors"
                >
                  Call {site.contact.primaryPhone.display}
                </TrackedAnchor>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
