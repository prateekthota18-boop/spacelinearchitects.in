import type { Metadata } from "next";
import { getDisplayReviews, hasPublishedReviews } from "@content/reviews";
import { PageHeader } from "@/components/PageHeader";
import { ReviewCard } from "@/components/ReviewCard";
import { OverallRatingBlock } from "@/components/OverallRatingBlock";
import { ButtonLink } from "@/components/Button";

export const metadata: Metadata = {
  title: {
    absolute: "Client Reviews | Spaceline Architects, Pune",
  },
  description:
    "Read Google reviews from clients who worked with Spaceline Architects in Pune across architecture and interior design projects.",
  alternates: { canonical: "/reviews" },
  robots: hasPublishedReviews
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

export default function ReviewsPage() {
  const items = getDisplayReviews();

  return (
    <>
      <PageHeader
        eyebrow="Testimonials"
        title="Client Reviews"
        description="Google reviews from clients across architecture and interior design projects with Spaceline Architects in Pune."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Reviews" },
        ]}
        tone="white"
      />

      <section className="bg-[var(--brand-white)] py-16 md:py-24">
        <div className="container-arch space-y-14">
          {/* Highlighted 4.9/5 rating panel at top of /reviews */}
          <div className="pb-4">
            <OverallRatingBlock />
          </div>

          {items.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {items.map((review) => (
                <ReviewCard key={review.id} review={review} className="h-full" />
              ))}
            </div>
          ) : (
            <div className="border border-[var(--rule-hairline)] bg-[var(--brand-beige)] p-10 sm:p-14 max-w-2xl space-y-4">
              <p className="eyebrow text-[var(--ink-subtle)]">Reviews</p>
              <h2 className="text-2xl sm:text-3xl font-light text-[var(--brand-charcoal)]">
                Client reviews will be published here.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-muted)]">
                We only share verified client feedback. In the meantime, feel
                free to reach out directly with any questions about our studio
                and work.
              </p>
            </div>
          )}

          <div className="pt-10 border-t border-[var(--rule-hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
            <p className="text-lg font-light text-[var(--brand-charcoal)]">
              Planning an architectural, interior, or material requirement?
            </p>
            <ButtonLink href="/contact" variant="primary" size="lg">
              Enquire Now <span aria-hidden="true">&rarr;</span>
            </ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
