import { overallRating } from "@content/reviews";

/**
 * Centered black (#2B2B29) overall rating highlight panel with thin tan rule frame.
 * Displays 5 tan (#DCC29C) stars precisely filled to 4.9/5 (no review structured data).
 */
export function OverallRatingBlock() {
  const starPath =
    "M12 2.5l2.9 5.88 6.49.94-4.7 4.58 1.11 6.46L12 17.3l-5.8 3.06 1.11-6.46-4.7-4.58 6.49-.94L12 2.5z";

  return (
    <div className="w-full max-w-md mx-auto bg-[var(--brand-charcoal)] text-[var(--brand-white)] border border-[rgba(220,194,156,0.55)] px-8 py-10 sm:px-12 sm:py-12 text-center space-y-5">
      {/* Large light score + smaller /5 */}
      <div className="flex items-baseline justify-center gap-1.5 leading-none">
        <span className="text-[clamp(3.75rem,8vw,5.25rem)] font-light tracking-[-0.03em] text-[var(--brand-white)]">
          {overallRating.score}
        </span>
        <span className="text-xl sm:text-2xl font-light text-[rgba(233,222,213,0.78)]">
          /{overallRating.outOf}
        </span>
      </div>

      {/* 5 stars filled precisely to 4.9 (5th star filled 90%) in tan #DCC29C */}
      <div
        className="flex items-center justify-center gap-2"
        aria-label={`${overallRating.score} out of ${overallRating.outOf} stars`}
      >
        {[1, 2, 3, 4, 5].map((index) => {
          const fill = Math.min(1, Math.max(0, overallRating.value - (index - 1)));
          const widthPct = `${Math.round(fill * 100)}%`;

          return (
            <span
              key={index}
              className="relative inline-block w-6 h-6 sm:w-7 sm:h-7"
              aria-hidden="true"
            >
              {/* Outline star */}
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="#DCC29C"
                strokeWidth="1.4"
                className="w-full h-full"
              >
                <path d={starPath} />
              </svg>

              {/* Filled portion clipped to exact fraction (90% on 5th star for 4.9) */}
              {fill > 0 ? (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: widthPct }}
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="#DCC29C"
                    stroke="#DCC29C"
                    strokeWidth="1.4"
                    className="w-6 h-6 sm:w-7 sm:h-7 max-w-none"
                  >
                    <path d={starPath} />
                  </svg>
                </span>
              ) : null}
            </span>
          );
        })}
      </div>

      <p className="eyebrow text-[11px] text-[rgba(233,222,213,0.88)] pt-1">
        {overallRating.caption}
      </p>
    </div>
  );
}
