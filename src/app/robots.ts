import type { MetadataRoute } from "next";
import { SITE_URL } from "@content/site";

export const dynamic = "force-static";

const isPreview = process.env.CF_PAGES_BRANCH
  ? process.env.CF_PAGES_BRANCH !== "main" &&
    process.env.CF_PAGES_BRANCH !== "production"
  : process.env.NEXT_PUBLIC_IS_PREVIEW === "true";

export default function robots(): MetadataRoute.Robots {
  if (isPreview) {
    return {
      rules: {
        userAgent: "*",
        disallow: "/",
      },
    };
  }

  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    ...(SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
