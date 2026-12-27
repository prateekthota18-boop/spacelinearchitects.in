/**
 * Verified client Google reviews for the Home testimonials strip and /reviews page.
 * Wording is preserved verbatim. Rating-only reviews have no quote text.
 * Do not add review structured data (AggregateRating / Review JSON-LD).
 */

export interface Review {
  id: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text?: string;
  clientName: string;
  sourceLabel: string;
  projectType?: string;
  location?: string;
}

export const overallRating = {
  score: "4.9",
  value: 4.9,
  outOf: 5,
  caption: "Based on 14 Google reviews",
} as const;

// Alternates written and rating-only cards where possible in the seamless loop
export const reviews: Review[] = [
  {
    id: "review-01",
    rating: 5,
    text: "Excellent architectural services! Pranay Ghule has a great eye for space planning and innovative design. The professionalism and transparency throughout the process made the entire project seamless.",
    clientName: "Amit Bhujbal",
    sourceLabel: "Google review",
  },
  {
    id: "review-rating-01",
    rating: 5,
    clientName: "Creators Group & Honrao Associates",
    sourceLabel: "Google review",
  },
  {
    id: "review-02",
    rating: 5,
    text: "Excellent design sense, perfect space planning, and smooth execution. Spaceline Architects delivers quality work with creativity and professionalism. 100% satisfied!",
    clientName: "Kajal Khade",
    sourceLabel: "Google review",
  },
  {
    id: "review-rating-02",
    rating: 5,
    clientName: "Toothshine Dental Care",
    sourceLabel: "Google review",
  },
  {
    id: "review-03",
    rating: 5,
    text: "Great team fast work and good quality of work.",
    clientName: "Bhushan Patel",
    sourceLabel: "Google review",
  },
  {
    id: "review-04",
    rating: 5,
    text: "Great work.. Fast response innovative team with very good ideas..",
    clientName: "Bhushan",
    sourceLabel: "Google review",
  },
];

export const hasPublishedReviews = reviews.length > 0;
export const hasEnoughReviewsForHomeStrip = reviews.length >= 3;

export function getDisplayReviews(): Review[] {
  return reviews;
}
