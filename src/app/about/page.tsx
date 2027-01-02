import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@content/site";
import { ImageSlot } from "@/components/ImageSlot";
import { RuleFrame } from "@/components/RuleFrame";
import { ButtonLink } from "@/components/Button";
import { Reveal } from "@/components/Reveal";
import { JsonLd, getBreadcrumbJsonLd } from "@/components/JsonLd";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Spaceline Architects | Ar. Pranay Ghule, Pune",
  absoluteTitle: true,
  description:
    "About Spaceline Architects, an architecture and interior design studio in Nyati County, NIBM, Pune established in 2020 and led by Ar. Pranay Popatrao Ghule.",
  path: "/about",
});

export default function AboutPage() {
  const [, cabinPhoto, nichesPhoto, waitingPhoto] = site.studioPhotos.items;

  return (
    <>
      <JsonLd
        data={getBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />

      {/* About Hero — Clean header above the complete, uncropped inauguration photograph */}
      <section className="bg-[var(--brand-white)] border-b border-[var(--rule-hairline)] pt-12 pb-14 md:pt-16 md:pb-20">
        <div className="container-arch space-y-10 md:space-y-12">
          <div className="space-y-8">
            <nav aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                <li className="inline-flex items-center gap-2">
                  <Link
                    href="/"
                    className="hover:text-[var(--brand-charcoal)] transition-colors"
                  >
                    Home
                  </Link>
                </li>
                <li className="inline-flex items-center gap-2">
                  <span aria-hidden="true">/</span>
                  <span className="text-[var(--brand-charcoal)] font-bold">
                    About
                  </span>
                </li>
              </ol>
            </nav>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end">
              <div className="lg:col-span-7 space-y-4">
                <p className="eyebrow text-[var(--ink-subtle)]">
                  About Spaceline
                </p>
                <h1 className="text-[clamp(2.2rem,4.3vw,3.8rem)] font-light tracking-[-0.025em] leading-[1.08] text-[var(--brand-charcoal)]">
                  Architecture and interiors, planned around how a space gets
                  used.
                </h1>
              </div>
              <p className="lg:col-span-5 text-base sm:text-[17px] leading-[1.72] text-[var(--ink-muted)] max-w-xl">
                {site.name} is a Pune practice established in {site.established}
                , working across residential and commercial architecture,
                interior design, and material supply.
              </p>
            </div>
          </div>

          {/* Complete original photograph — zero overlay, zero tint, zero cropping */}
          <div className="w-full">
            <picture className="block w-full">
              <source
                type="image/avif"
                srcSet="/images/studio/heroabout-640.avif 640w, /images/studio/heroabout-1024.avif 1024w, /images/studio/heroabout-1600.avif 1600w, /images/studio/heroabout-1920.avif 1920w"
                sizes="(max-width: 1360px) 100vw, 1360px"
              />
              <source
                type="image/webp"
                srcSet="/images/studio/heroabout-640.webp 640w, /images/studio/heroabout-1024.webp 1024w, /images/studio/heroabout-1600.webp 1600w, /images/studio/heroabout-1920.webp 1920w"
                sizes="(max-width: 1360px) 100vw, 1360px"
              />
              <img
                src="/images/studio/heroabout-1920.webp"
                alt="Spaceline Architects office exterior signage and inauguration celebration at the Pune studio"
                width={2000}
                height={1123}
                loading="eager"
                decoding="sync"
                fetchPriority="high"
                className="block w-full h-auto object-contain"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* Section 1: Who We Are — Text Left, Photo Right (_DSC6306.webp) */}
      <section
        id="inside-our-studio"
        className="bg-[var(--brand-beige)] border-b border-[var(--rule-hairline)] py-20 md:py-28 lg:py-32 scroll-mt-24"
      >
        <div className="container-arch">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-5 space-y-6">
                <p className="eyebrow text-[var(--ink-subtle)]">The Practice</p>
                <h2 className="text-[clamp(1.9rem,3.1vw,2.75rem)] font-light leading-[1.14] text-[var(--brand-charcoal)]">
                  Who we are
                </h2>
                <span className="rule-accent" aria-hidden="true" />
                <div className="space-y-4 text-base leading-[1.8] text-[var(--ink-muted)]">
                  <p>
                    Founded in {site.established} in Nyati County, NIBM,{" "}
                    {site.city}, {site.name} handles residential and commercial
                    work from early architectural planning through finished
                    interiors.
                  </p>
                  <p>
                    Rather than treating building layout and interior design as
                    separate jobs, the studio plans structure, daylight,
                    storage, and day-to-day movement together—so rooms fit
                    naturally instead of being fixed later on site.
                  </p>
                </div>
                <dl className="pt-4 grid grid-cols-2 gap-6 border-t border-[rgba(43,43,41,0.18)]">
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
                      Studio
                    </dt>
                    <dd className="mt-1 text-xl font-light text-[var(--brand-charcoal)]">
                      NIBM, {site.city}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7">
                <ImageSlot
                  label={nichesPhoto.image.alt}
                  aspect="3/2"
                  tone="beige"
                  image={nichesPhoto.image}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  hoverScale
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 2: Design & Materials — Photo Left, Text Right (_DSC6333.webp) */}
      <section className="bg-[var(--brand-white)] border-b border-[var(--rule-hairline)] py-20 md:py-28 lg:py-32">
        <div className="container-arch">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="order-2 lg:order-1 lg:col-span-7">
                <ImageSlot
                  label={cabinPhoto.image.alt}
                  aspect="3/2"
                  tone="tan"
                  image={cabinPhoto.image}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  hoverScale
                />
              </div>

              <div className="order-1 lg:order-2 lg:col-span-5 space-y-6">
                <p className="eyebrow text-[var(--ink-subtle)]">
                  Design &amp; Materials
                </p>
                <h2 className="text-[clamp(1.9rem,3.1vw,2.75rem)] font-light leading-[1.14] text-[var(--brand-charcoal)]">
                  From drawings to built detail
                </h2>
                <span className="rule-accent" aria-hidden="true" />
                <div className="space-y-4 text-base leading-[1.8] text-[var(--ink-muted)]">
                  <p>
                    Clear drawings keep site work predictable. The studio
                    prepares coordinated plans, elevations, 3D views, and
                    construction drawings so proportions, lighting, and finishes
                    are agreed before execution begins.
                  </p>
                  <p>
                    Through Spaceline Enterprises, the office also supplies
                    false ceiling products and allied materials—keeping
                    specification and material choices aligned with the approved
                    design.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 3: Working With Us — Text Left, Photo Right (_DSC6326.webp) */}
      <section className="bg-[var(--brand-beige)] py-20 md:py-28 lg:py-32">
        <div className="container-arch">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <div className="lg:col-span-5 space-y-6">
                <p className="eyebrow text-[var(--ink-subtle)]">
                  Working With Us
                </p>
                <h2 className="text-[clamp(1.9rem,3.1vw,2.75rem)] font-light leading-[1.14] text-[var(--brand-charcoal)]">
                  What clients can expect
                </h2>
                <span className="rule-accent" aria-hidden="true" />
                <div className="space-y-4 text-base leading-[1.8] text-[var(--ink-muted)]">
                  <p>
                    Every project starts with a direct conversation about site
                    conditions, requirements, budget, and timeline. Layouts and
                    material options are presented clearly so clients can review
                    and approve each stage without guesswork.
                  </p>
                  <p>
                    Once work moves to site, the studio coordinates directly
                    with contractors through to handover—prioritising clear
                    communication and practical follow-through.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ImageSlot
                  label={waitingPhoto.image.alt}
                  aspect="3/2"
                  tone="beige"
                  image={waitingPhoto.image}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  hoverScale
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Founder Profile — Ar. Pranay Popatrao Ghule + verbatim bio */}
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
                  <div className="relative overflow-hidden aspect-[4/5] bg-[var(--brand-white)] border border-[rgba(43,43,41,0.18)]">
                    <img
                      src="/founder.webp"
                      alt="Ar. Pranay Popatrao Ghule, Founder and Principal Architect"
                      width={930}
                      height={1162}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover object-top"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3.5 left-3.5 w-3.5 h-3.5 border-t border-l border-[rgba(43,43,41,0.32)]"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute bottom-3.5 right-3.5 w-3.5 h-3.5 border-b border-r border-[rgba(43,43,41,0.32)]"
                    />
                  </div>
                </div>
                <div className="lg:col-span-8 space-y-6">
                  <div>
                    <p className="eyebrow text-[var(--brand-charcoal)] opacity-75">
                      {site.founder.role}
                    </p>
                    <h2 className="mt-3 text-[clamp(2rem,3.3vw,3rem)] font-light text-[var(--brand-charcoal)]">
                      Ar. Pranay Popatrao Ghule
                    </h2>
                  </div>
                  <span className="rule-accent" aria-hidden="true" />
                  <p className="text-base sm:text-[17px] leading-[1.8] text-[var(--brand-charcoal)] max-w-2xl">
                    {site.founder.bio}
                  </p>
                  <div className="pt-4 border-t border-[rgba(43,43,41,0.18)] max-w-2xl">
                    <p className="eyebrow text-[11px] text-[var(--brand-charcoal)] opacity-75">
                      Education
                    </p>
                    <ul className="mt-2.5 space-y-1.5 text-sm sm:text-[15px] text-[var(--brand-charcoal)]">
                      {site.founder.education.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </RuleFrame>
          </Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[var(--brand-white)] py-20 md:py-24">
        <div className="container-arch flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <p className="eyebrow text-[var(--ink-subtle)]">
              Visit or Enquire
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-light text-[var(--brand-charcoal)]">
              Speak with our {site.city} studio.
            </h2>
            <p className="text-sm sm:text-base text-[var(--ink-muted)] leading-relaxed">
              {site.contact.address.full}
            </p>
          </div>
          <ButtonLink href="/contact" variant="primary" size="lg">
            Contact Us <span aria-hidden="true">&rarr;</span>
          </ButtonLink>
        </div>
      </section>
    </>
  );
}
