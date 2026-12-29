import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@content/site";
import { homeFeaturedProjects } from "@content/projects";
import { ButtonLink } from "@/components/Button";
import { ImageSlot } from "@/components/ImageSlot";
import { Reveal } from "@/components/Reveal";
import { TrackedAnchor } from "@/components/TrackedAnchor";
import { BlueprintMask } from "@/components/BlueprintMask";
import { ProcessSection } from "@/components/ProcessSection";
import { HeroSection } from "@/components/HeroSection";
import { TestimonialsStrip } from "@/components/TestimonialsStrip";

export const metadata: Metadata = {
  title: {
    absolute: "Architects & Interior Designers in Pune | Spaceline Architects",
  },
  description:
    "Spaceline Architects is an architecture and interior design studio in Pune, Maharashtra, established in 2020. Residential, commercial, and false ceiling solutions.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const [proj1, proj2, proj3, proj4] = homeFeaturedProjects;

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
                <h2 className="text-[clamp(1.85rem,3.1vw,2.75rem)] font-light leading-[1.15] text-[var(--brand-charcoal)]">
                  Architecture and interior design in Pune, grounded in
                  proportion and quiet comfort.
                </h2>
                <p className="text-base sm:text-[17px] leading-[1.75] text-[var(--ink-muted)]">
                  Established in {site.established} in {site.city},{" "}
                  {site.state}, {site.name} is a multidisciplinary architecture
                  firm and interior design studio. We approach every commission
                  with restraint and care—bringing together residential and
                  commercial architecture, interiors, and material solutions to
                  turn ideas into meaningful spaces.
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-[0.16em] text-[var(--brand-charcoal)]">
                  <Link
                    href="/about#inside-our-studio"
                    className="inline-flex items-center gap-2 border-b border-[var(--brand-charcoal)] pb-1 hover:opacity-70 transition-opacity"
                  >
                    Discover Our Studio <span aria-hidden="true">&rarr;</span>
                  </Link>
                  <span className="text-[var(--ink-subtle)] font-normal tracking-[0.12em]">
                    Est. {site.established} &middot; {site.city}
                  </span>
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
                    <span className="block text-xs text-[var(--ink-subtle)] tracking-[0.02em]">
                      {photo.caption}
                    </span>
                  </Link>
                )
              )}
            </div>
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
                <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] font-light text-[var(--brand-charcoal)]">
                  Architecture, Interiors &amp; Materials
                </h2>
              </div>
              <p className="text-sm sm:text-base text-[var(--ink-muted)] max-w-md leading-relaxed">
                Three connected areas of practice supporting built spaces from
                planning through interior detail and materials.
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

                  <h3 className="text-2xl sm:text-[26px] font-light text-[var(--brand-charcoal)]">
                    <Link
                      href={service.href}
                      className="hover:opacity-75 transition-opacity"
                    >
                      {service.title}
                    </Link>
                  </h3>

                  <p className="mt-3 text-sm sm:text-[15px] leading-[1.7] text-[var(--ink-muted)] flex-1">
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
              <div className="space-y-3">
                <p className="eyebrow text-[var(--ink-subtle)]">Portfolio</p>
                <h2 className="text-[clamp(1.9rem,3vw,2.6rem)] font-light text-[var(--brand-charcoal)]">
                  Selected Projects
                </h2>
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
                      <h3 className="text-lg font-normal text-[var(--brand-charcoal)]">
                        <Link
                          href="/architecture"
                          className="hover:opacity-70 transition-opacity"
                        >
                          {proj1.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-[var(--ink-subtle)] mt-0.5">
                        {proj1.caption}
                      </p>
                    </div>
                    <span className="eyebrow text-[10px] text-[var(--ink-subtle)] shrink-0">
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
                      <h3 className="text-lg font-normal text-[var(--brand-charcoal)]">
                        <Link
                          href="/architecture"
                          className="hover:opacity-70 transition-opacity"
                        >
                          {proj2.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-[var(--ink-subtle)] mt-0.5">
                        {proj2.caption}
                      </p>
                    </div>
                    <span className="eyebrow text-[10px] text-[var(--ink-subtle)] shrink-0">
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
                      <h3 className="text-lg font-normal text-[var(--brand-charcoal)]">
                        <Link
                          href="/interiors"
                          className="hover:opacity-70 transition-opacity"
                        >
                          {proj3.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-[var(--ink-subtle)] mt-0.5">
                        {proj3.caption}
                      </p>
                    </div>
                    <span className="eyebrow text-[10px] text-[var(--ink-subtle)] shrink-0">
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
                      <h3 className="text-lg font-normal text-[var(--brand-charcoal)]">
                        <Link
                          href="/interiors"
                          className="hover:opacity-70 transition-opacity"
                        >
                          {proj4.title}
                        </Link>
                      </h3>
                      <p className="text-xs text-[var(--ink-subtle)] mt-0.5">
                        {proj4.caption}
                      </p>
                    </div>
                    <span className="eyebrow text-[10px] text-[var(--ink-subtle)] shrink-0">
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
              <h2 className="text-[clamp(2rem,3.6vw,3.15rem)] font-light leading-[1.12] text-[var(--brand-charcoal)]">
                Planning an architectural or interior project in {site.city}?
              </h2>
              <p className="text-base sm:text-[17px] text-[var(--ink-muted)] max-w-2xl mx-auto leading-[1.7]">
                Discuss your residential, commercial, or material enquiry
                directly with {site.name} in Mohammadwadi, NIBM, {site.city}.
              </p>
              <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                <ButtonLink href="/contact" variant="primary" size="lg">
                  Contact Us <span aria-hidden="true">&rarr;</span>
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
