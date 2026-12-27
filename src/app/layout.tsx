import type { Metadata } from "next";
import localFont from "next/font/local";
import { site, SITE_URL } from "@content/site";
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

const isPreview = process.env.CF_PAGES_BRANCH
  ? process.env.CF_PAGES_BRANCH !== "main" &&
    process.env.CF_PAGES_BRANCH !== "production"
  : process.env.NEXT_PUBLIC_IS_PREVIEW === "true";

export const metadata: Metadata = {
  // Uses SITE_URL when confirmed; falls back locally to localhost without inventing a domain
  metadataBase: new URL(SITE_URL || "http://localhost:3000"),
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
    images: [
      {
        url: "/brand/og-image.png",
        width: 1200,
        height: 630,
        alt: "Spaceline Architects — Pune, Maharashtra",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.defaultTitle,
    description: site.seo.defaultDescription,
    images: ["/brand/og-image.png"],
  },
  robots: isPreview
    ? { index: false, follow: false }
    : { index: true, follow: true },
};

const introGuardScript = `(function(){try{var p=location.pathname;var r=matchMedia('(prefers-reduced-motion: reduce)').matches;var s=sessionStorage.getItem('spaceline_intro_seen')==='1';if(p!=='/'||r||s){document.documentElement.dataset.introSkip='1';document.documentElement.dataset.introState='done';}else{document.documentElement.dataset.introState='playing';}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={lato.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGuardScript }} />
        <link
          rel="preload"
          as="image"
          href="/brand/spaceline-logo-white-md.webp"
          type="image/webp"
        />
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
