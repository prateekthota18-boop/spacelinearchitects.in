"use client";

import { useEffect, useState } from "react";
import { site } from "@content/site";
import { ButtonLink } from "./Button";
import { Picture } from "./Picture";
import { BlueprintMask } from "./BlueprintMask";

/**
 * Full-viewport split Home hero:
 * - Desktop (lg+): 42% white text column | thin 1px seam line | 58% edge-to-edge photo
 *   with a one-time drawing-to-photo left-to-right wipe on load.
 * - Mobile (< lg): photo (34svh), label, 2-line headline, two side-by-side buttons,
 *   then supporting paragraph. Both buttons fit without scrolling at 360x640.
 */
export function HeroSection() {
  const [revealPhase, setRevealPhase] = useState<"idle" | "start" | "running" | "done">("idle");

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      document.documentElement.dataset.introState === "playing" ||
      document.documentElement.dataset.introState === "revealing"
    ) {
      setRevealPhase("done");
      return;
    }

    // Only play the horizontal drawing-to-photo seam reveal once on desktop load
    if (window.innerWidth < 1024) {
      setRevealPhase("done");
      return;
    }

    setRevealPhase("start");
    let raf1 = 0;
    let raf2 = 0;
    const timer = window.setTimeout(() => setRevealPhase("done"), 1300);

    raf1 = window.requestAnimationFrame(() => {
      raf2 = window.requestAnimationFrame(() => {
        setRevealPhase("running");
      });
    });

    return () => {
      window.cancelAnimationFrame(raf1);
      window.cancelAnimationFrame(raf2);
      window.clearTimeout(timer);
    };
  }, []);

  const isAnimating = revealPhase === "start" || revealPhase === "running";

  return (
    <section
      id="home-hero"
      className="relative w-full border-b border-[var(--rule-hairline)] bg-[var(--brand-white)] lg:grid lg:grid-cols-[42%_58%] lg:h-[calc(100svh-84px)] lg:min-h-[560px] lg:max-h-[960px] overflow-x-clip"
    >
      {/* Photo column — first on mobile (34svh), right 58% edge-to-edge on desktop */}
      <div className="relative order-1 lg:order-2 h-[34svh] min-h-[196px] max-h-[380px] lg:h-full lg:max-h-none w-full overflow-hidden bg-[var(--brand-beige)] lg:border-l lg:border-[var(--brand-charcoal)]">
        {/* Faint architectural drawing layer — unmounted cleanly once the one-shot reveal completes */}
        {isAnimating ? (
          <BlueprintMask
            tone="charcoal"
            opacity={0.18}
            position="right 15% top 18%"
            size="min(980px, 85vw) auto"
            lazy={false}
            className="absolute inset-0"
          />
        ) : null}

        {/* Hero photo with one-time left-to-right reveal on desktop load */}
        <div
          className={`absolute inset-0 ${
            revealPhase === "running" ? "hero-reveal-clip" : ""
          }`}
          style={{
            clipPath:
              revealPhase === "start"
                ? "inset(0% 100% 0% 0%)"
                : "inset(0% 0% 0% 0%)",
          }}
        >
          <Picture
            image={site.hero.image}
            sizes="(max-width: 1024px) 100vw, 100vw"
            priority
            className="w-full h-full object-cover object-[76%_48%] lg:object-[74%_50%]"
          />
        </div>

        {/* Thin vertical line sweeping across from the text/photo seam during reveal */}
        {isAnimating ? (
          <span
            aria-hidden="true"
            className={`hidden lg:block pointer-events-none absolute top-0 bottom-0 z-20 w-[1.5px] bg-[var(--brand-charcoal)] shadow-[0_0_0_1px_rgba(255,255,255,0.65)] ${
              revealPhase === "running" ? "hero-reveal-line" : ""
            }`}
            style={{
              left: revealPhase === "start" ? "0%" : "100%",
              opacity: revealPhase === "running" ? 1 : 0.9,
            }}
          />
        ) : null}
      </div>

      {/* Text column — below photo on mobile, left 42% on solid white on desktop */}
      <div className="order-2 lg:order-1 bg-[var(--brand-white)] flex flex-col justify-center px-4 min-[360px]:px-5 sm:px-8 lg:px-12 xl:px-16 2xl:px-20 pt-5 pb-8 sm:pt-7 sm:pb-10 lg:py-12">
        <div className="flex flex-col max-w-xl">
          <p className="hero-stagger hero-stagger-1 eyebrow text-[11px] text-[var(--ink-subtle)] mb-2.5 lg:mb-5">
            Pune, India, Est. {site.established}
          </p>

          {/* Exact two lines broken after comma — clamped so neither line wraps down to 320px */}
          <h1 className="hero-stagger hero-stagger-2 font-light tracking-[-0.025em] leading-[1.08] text-[var(--brand-charcoal)] text-[clamp(1.62rem,7.8vw,2.75rem)] lg:text-[clamp(2.2rem,3.6vw,4.1rem)]">
            <span className="block whitespace-nowrap">Designing Spaces,</span>
            <span className="block whitespace-nowrap">Defining Futures</span>
          </h1>

          {/* Supporting paragraph: after buttons on mobile, before buttons on desktop */}
          <p className="hero-stagger hero-stagger-3 order-4 lg:order-3 mt-5 lg:mt-6 text-sm sm:text-base lg:text-[17px] leading-[1.68] text-[var(--ink-muted)] max-w-md">
            {site.hero.supportingLine}
          </p>

          {/* Two side-by-side buttons: visible above the fold at 360x640 */}
          <div className="hero-stagger hero-stagger-4 order-3 lg:order-4 mt-4 lg:mt-9 flex flex-row flex-wrap min-[350px]:flex-nowrap items-stretch gap-2.5 sm:gap-3.5">
            <ButtonLink
              href={site.hero.primaryCta.href}
              variant="primary"
              size="md"
              className="flex-1 sm:flex-none !px-3.5 sm:!px-7 !py-3 sm:!py-3.5 !text-[10.5px] sm:!text-xs !tracking-[0.11em] sm:!tracking-[0.14em]"
            >
              {site.hero.primaryCta.label}
              <span aria-hidden="true">&rarr;</span>
            </ButtonLink>
            <ButtonLink
              href={site.hero.secondaryCta.href}
              variant="outline"
              size="md"
              className="flex-1 sm:flex-none !px-3.5 sm:!px-7 !py-3 sm:!py-3.5 !text-[10.5px] sm:!text-xs !tracking-[0.11em] sm:!tracking-[0.14em]"
            >
              {site.hero.secondaryCta.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
