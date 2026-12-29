"use client";

import { useState } from "react";
import Link from "next/link";
import { getDisplayReviews, hasPublishedReviews } from "@content/reviews";
import { ReviewCard } from "./ReviewCard";
import { OverallRatingBlock } from "./OverallRatingBlock";

/**
 * Continuous right-to-left seamless testimonials marquee strip.
 * - Highlighted 4.9/5 black panel with tan stars sits centered above the strip.
 * - Alternates written and rating-only cards; repeats seamlessly for wide screens.
 * - Duplicates hidden from screen readers.
 * - Pauses on hover, touch, and keyboard focus; swipeable row under prefers-reduced-motion.
 */
export function TestimonialsStrip() {
  const items = getDisplayReviews();
  const [touchPaused, setTouchPaused] = useState(false);

  if (items.length < 3) {
    return null;
  }

  return (
    <section
      aria-labelledby="testimonials-heading"
      className="bg-[var(--brand-tan)] border-y border-[rgba(43,43,41,0.2)] py-20 md:py-28 overflow-x-clip"
    >
      <div className="container-arch space-y-10 pb-12 border-b border-[rgba(43,43,41,0.22)]">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
          <div className="space-y-3">
            <p className="eyebrow text-[var(--brand-charcoal)] opacity-75">
              Testimonials
            </p>
            <h2
              id="testimonials-heading"
              className="text-[clamp(2rem,3.1vw,2.75rem)] font-normal leading-[1.14] text-[var(--brand-charcoal)]"
            >
              Client Reviews
            </h2>
          </div>

          {hasPublishedReviews ? (
            <Link
              href="/reviews"
              prefetch={false}
              className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-[var(--brand-charcoal)] border-b border-[var(--brand-charcoal)] pb-1 self-start sm:self-auto hover:opacity-70 transition-opacity"
            >
              View All Reviews <span aria-hidden="true">&rarr;</span>
            </Link>
          ) : null}
        </div>

        {/* Centered 4.9/5 overall rating highlight panel */}
        <OverallRatingBlock />
      </div>

      {/* Continuous marquee track (switches to normal swipeable row under prefers-reduced-motion) */}
      <div
        className="testimonials-viewport mt-12 overflow-hidden"
        data-touch-paused={touchPaused ? "true" : "false"}
        onTouchStart={() => setTouchPaused(true)}
        onTouchEnd={() => setTouchPaused(false)}
        onTouchCancel={() => setTouchPaused(false)}
      >
        <div className="testimonials-track flex w-max">
          {/* First half: real set (accessible) */}
          <div className="flex gap-6 pr-6 shrink-0">
            {items.map((review) => (
              <ReviewCard
                key={review.id}
                review={review}
                className="w-[290px] sm:w-[350px] shrink-0"
              />
            ))}
          </div>

          {/* Second half: duplicate for seamless infinite loop (hidden from screen readers & reduced-motion) */}
          <div
            aria-hidden="true"
            className="testimonials-duplicate flex gap-6 pr-6 shrink-0"
          >
            {items.map((review) => (
              <ReviewCard
                key={`loop-${review.id}`}
                review={review}
                isDuplicate
                className="w-[290px] sm:w-[350px] shrink-0"
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
