import type { ReactNode } from "react";

interface RuleFrameProps {
  children: ReactNode;
  gapLabel?: string;
  gapPosition?: "top-right" | "top-left";
  className?: string;
  borderColorClass?: string;
}

/**
 * Stationery-inspired architectural rule frame with one deliberate gap
 * where a label or element breaks through the border, echoing the business card.
 * Use sparingly (1-2 key sections per page).
 */
export function RuleFrame({
  children,
  gapLabel,
  gapPosition = "top-right",
  className = "",
  borderColorClass = "border-[var(--brand-charcoal)]",
}: RuleFrameProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Three full edges + top split edges to create one crisp deliberate gap */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 border-b border-l border-r ${borderColorClass}`}
      />
      {gapPosition === "top-right" ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 flex items-center"
        >
          <span className={`block flex-1 border-t ${borderColorClass}`} />
          <span className="block w-44 sm:w-56 shrink-0" />
          <span className={`block w-8 sm:w-12 border-t ${borderColorClass}`} />
        </div>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-0 right-0 flex items-center"
        >
          <span className={`block w-8 sm:w-12 border-t ${borderColorClass}`} />
          <span className="block w-44 sm:w-56 shrink-0" />
          <span className={`block flex-1 border-t ${borderColorClass}`} />
        </div>
      )}

      {gapLabel ? (
        <span
          className={`absolute -top-2.5 ${
            gapPosition === "top-right"
              ? "right-10 sm:right-14"
              : "left-10 sm:left-14"
          } eyebrow text-[var(--brand-charcoal)] bg-transparent px-2 text-center`}
        >
          {gapLabel}
        </span>
      ) : null}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
