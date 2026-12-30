import type { MetadataRoute } from "next";
import { hasPublishedReviews } from "@content/reviews";
import { getValidSiteUrl, isIndexableProduction } from "@/lib/seo";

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
  // Never emit placeholder/invalid domains (e.g. example.invalid) or preview URLs
  if (!isIndexableProduction()) {
    return [];
  }

  const baseUrl = getValidSiteUrl();
  if (!baseUrl) {
    return [];
  }

  const lastModified = new Date();

  return routes.map((route) => ({
    url: `${baseUrl}${route || "/"}`,
    lastModified,
    changeFrequency: "monthly",
    priority: route === "" ? 1.0 : route === "/privacy" ? 0.3 : 0.8,
  }));
}
