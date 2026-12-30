import type { Metadata } from "next";
import localFont from "next/font/local";
import { site } from "@content/site";
import {
  getShareImageUrl,
  getValidSiteUrl,
  isIndexableProduction,
} from "@/lib/seo";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { WhatsAppFab } from "@/components/WhatsAppFab";
import { ConsentBanner } from "@/components/ConsentBanner";
import { MetaPixel } from "@/components/MetaPixel";
import { JsonLd, getStudioJsonLd, getFounderJsonLd } from "@/components/JsonLd";
import { IntroOverlay } from "@/components/IntroOverlay";
import "./globals.css";

const lato = localFont({
  src: [
    { path: "./fonts/lato-300.woff2", weight: "300", style: "normal" },
    { path: "./fonts/lato-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/lato-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-lato",
  display: "swap",
});

const validSiteUrl = getValidSiteUrl();
const shareImageUrl = getShareImageUrl();
const allowIndex = isIndexableProduction();

export const metadata: Metadata = {
  // Only set metadataBase when a valid production SITE_URL is configured (never localhost)
  ...(validSiteUrl ? { metadataBase: new URL(validSiteUrl) } : {}),
  title: {
    default: site.seo.defaultTitle,
    template: "%s | Spaceline Architects",
  },
  description: site.seo.defaultDescription,
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title: site.seo.defaultTitle,
    description: site.seo.defaultDescription,
    ...(shareImageUrl
      ? {
          images: [
            {
              url: shareImageUrl,
              width: 1200,
              height: 630,
              alt: "Spaceline Architects — Pune, Maharashtra",
            },
          ],
        }
      : {}),
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.defaultTitle,
    description: site.seo.defaultDescription,
    ...(shareImageUrl ? { images: [shareImageUrl] } : {}),
  },
  robots: allowIndex
    ? { index: true, follow: true }
    : { index: false, follow: false },
};

const introGuardScript = `(function(){try{var p=location.pathname;var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(p!=='/'||r){document.documentElement.dataset.introSkip='1';document.documentElement.dataset.introState='done';}else{document.documentElement.dataset.introState='playing';}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={lato.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGuardScript }} />
      </head>
      <body className="min-h-screen flex flex-col bg-[var(--brand-white)] text-[var(--brand-charcoal)] font-sans">
        <IntroOverlay />
        <JsonLd data={getStudioJsonLd()} />
        <JsonLd data={getFounderJsonLd()} />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:bg-[var(--brand-charcoal)] focus:text-[var(--brand-white)] focus:px-4 focus:py-2 focus:text-xs focus:uppercase focus:tracking-[0.14em]"
        >
          Skip to main content
        </a>

        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <WhatsAppFab />
        <ConsentBanner />
        <MetaPixel />
      </body>
    </html>
  );
}
