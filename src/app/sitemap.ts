import type { MetadataRoute } from "next";
import { SITE_URL } from "@content/site";
import { hasPublishedReviews } from "@content/reviews";

export const dynamic = "force-static";

const baseRoutes = [
  "",
  "/architecture",
  "/interiors",
  "/enterprises",
  "/about",
  "/contact",
  "/privacy",
];

const routes = hasPublishedReviews ? [...baseRoutes, "/reviews"] : baseRoutes;

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL || "https://example.invalid";
  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified,
    changeFrequency: route === "" ? "monthly" : "monthly",
    priority: route === "" ? 1.0 : route === "/privacy" ? 0.3 : 0.8,
  }));
}
