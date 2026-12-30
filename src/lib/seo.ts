import type { Metadata } from "next";
import { site, SITE_URL } from "@content/site";

const OG_IMAGE_PATH = "/brand/og-image.png";
const OG_IMAGE_ALT = "Spaceline Architects — Pune, Maharashtra";

/**
 * Returns a validated production origin (e.g. "https://spacelinearchitects.in")
 * or null when SITE_URL is unset, invalid, localhost, or a placeholder domain.
 * Never invents a domain and never returns localhost / *.invalid URLs.
 */
export function getValidSiteUrl(): string | null {
  const raw = SITE_URL.trim();
  if (!raw) return null;

  try {
    const parsed = new URL(raw);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host.endsWith(".invalid") ||
      host.endsWith(".local")
    ) {
      return null;
    }
    return raw.replace(/\/+$/, "");
  } catch {
    return null;
  }
}

/**
 * Detects preview / non-production deployments across Netlify, Cloudflare Pages,
 * and explicit NEXT_PUBLIC_IS_PREVIEW overrides.
 */
export function isPreviewDeployment(): boolean {
  if (process.env.NEXT_PUBLIC_IS_PREVIEW === "true") return true;

  // Netlify deploy contexts: "production" | "deploy-preview" | "branch-deploy" | "dev"
  if (process.env.CONTEXT && process.env.CONTEXT !== "production") {
    return true;
  }

  // Cloudflare Pages branch detection
  if (
    process.env.CF_PAGES_BRANCH &&
    process.env.CF_PAGES_BRANCH !== "main" &&
    process.env.CF_PAGES_BRANCH !== "production"
  ) {
    return true;
  }

  return false;
}

/**
 * Indexing is allowed ONLY on production deployments with a valid SITE_URL configured.
 * Temporary hosting URLs, deploy previews, branch deploys, and unconfigured builds
 * automatically receive noindex.
 */
export function isIndexableProduction(): boolean {
  return !isPreviewDeployment() && getValidSiteUrl() !== null;
}

function resolveAbsoluteUrl(path: string): string | undefined {
  const base = getValidSiteUrl();
  if (!base) return undefined;
  return `${base}${path}`;
}

export function getShareImageUrl(): string | undefined {
  return resolveAbsoluteUrl(OG_IMAGE_PATH);
}

interface PageMetadataOptions {
  /** Page title (templated with "| Spaceline Architects" unless absoluteTitle is true). */
  title: string;
  /** Set true when title already includes the full brand suffix. */
  absoluteTitle?: boolean;
  /** Page meta, Open Graph, and Twitter description. */
  description: string;
  /** Route path starting with "/", e.g. "/architecture" or "/". */
  path: string;
  /** Optional per-page indexing override (can only restrict, never force index on preview). */
  index?: boolean;
}

/**
 * Builds complete, non-inherited page metadata so Next.js shallow-merging never
 * strips og:type, og:image, og:url, or page-specific Twitter tags.
 */
export function buildPageMetadata({
  title,
  absoluteTitle = false,
  description,
  path,
  index = true,
}: PageMetadataOptions): Metadata {
  const fullTitle = absoluteTitle ? title : `${title} | ${site.name}`;
  const canonicalUrl = resolveAbsoluteUrl(path);
  const ogImageUrl = getShareImageUrl();
  const allowIndex = index && isIndexableProduction();

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(canonicalUrl ? { alternates: { canonical: canonicalUrl } } : {}),
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: site.name,
      title: fullTitle,
      description,
      ...(canonicalUrl ? { url: canonicalUrl } : {}),
      ...(ogImageUrl
        ? {
            images: [
              {
                url: ogImageUrl,
                width: 1200,
                height: 630,
                alt: OG_IMAGE_ALT,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      ...(ogImageUrl ? { images: [ogImageUrl] } : {}),
    },
    robots: allowIndex
      ? { index: true, follow: true }
      : { index: false, follow: false },
  };
}
