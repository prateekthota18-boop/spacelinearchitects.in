import type { Review } from "@content/reviews";

interface ReviewCardProps {
  review: Review;
  className?: string;
  isDuplicate?: boolean;
}

function StarRating({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "lg";
}) {
  const px = size === "lg" ? "w-5 h-5 sm:w-6 sm:h-6" : "w-3.5 h-3.5";
  const gap = size === "lg" ? "gap-1.5" : "gap-1";

  return (
    <div
      className={`flex items-center ${gap}`}
      aria-label={`${rating} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 24 24"
          fill={n <= rating ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth="1.5"
          aria-hidden="true"
          className={`${px} text-[var(--brand-charcoal)]`}
        >
          <path d="M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.3l-5.8 3.06 1.11-6.46-4.7-4.58 6.49-.94L12 2.5z" />
        </svg>
      ))}
    </div>
  );
}

export function ReviewCard({
  review,
  className = "",
  isDuplicate = false,
}: ReviewCardProps) {
  const isRatingOnly = !review.text;
  const metaParts = [review.projectType, review.location].filter(Boolean);

  // Intentional centered editorial layout for rating-only cards with larger stars
  if (isRatingOnly) {
    return (
      <article
        tabIndex={isDuplicate ? -1 : 0}
        className={`flex flex-col items-center justify-center text-center bg-[var(--brand-beige)] border border-[rgba(43,43,41,0.28)] p-8 sm:p-10 text-[var(--brand-charcoal)] focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
      >
        <div className="space-y-5 flex flex-col items-center">
          <StarRating rating={review.rating} size="lg" />
          <span className="rule-accent" aria-hidden="true" />
          <p className="text-lg sm:text-xl font-light leading-snug text-[var(--brand-charcoal)] max-w-[240px]">
            {review.clientName}
          </p>
          <span className="eyebrow text-[10px] text-[var(--ink-subtle)] pt-1">
            {review.sourceLabel}
          </span>
        </div>
      </article>
    );
  }

  return (
    <article
      tabIndex={isDuplicate ? -1 : 0}
      className={`flex flex-col justify-between bg-[var(--brand-white)] border border-[rgba(43,43,41,0.22)] p-7 sm:p-8 text-[var(--brand-charcoal)] focus-visible:outline-2 focus-visible:outline-offset-2 ${className}`}
    >
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <StarRating rating={review.rating} size="sm" />
          <span className="eyebrow text-[10px] text-[var(--ink-subtle)]">
            {review.sourceLabel}
          </span>
        </div>

        <p className="text-sm sm:text-[15px] leading-[1.75] text-[var(--ink-muted)]">
          &ldquo;{review.text}&rdquo;
        </p>
      </div>

      <footer className="mt-7 pt-4 border-t border-[var(--rule-hairline)] space-y-0.5">
        <p className="text-sm font-bold text-[var(--brand-charcoal)]">
          {review.clientName}
        </p>
        {metaParts.length > 0 ? (
          <p className="text-xs text-[var(--ink-subtle)]">
            {metaParts.join(" · ")}
          </p>
        ) : null}
      </footer>
    </article>
  );
}
