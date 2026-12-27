import type { Metadata } from "next";
import { ButtonLink } from "@/components/Button";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="bg-[var(--brand-white)] py-24 md:py-36">
      <div className="container-arch">
        <div className="max-w-2xl space-y-6">
          <p className="eyebrow text-[var(--ink-subtle)]">Error 404</p>
          <h1 className="text-[clamp(2.75rem,5.5vw,4.5rem)] font-light tracking-[-0.025em] leading-[1.05] text-[var(--brand-charcoal)]">
            This page could not be found.
          </h1>
          <p className="text-base sm:text-[17px] leading-[1.7] text-[var(--ink-muted)]">
            The page you requested may have moved or does not exist. Use the
            links below to return to the studio website.
          </p>
          <div className="pt-4 flex flex-wrap gap-3.5">
            <ButtonLink href="/" variant="primary" size="lg">
              Back to Home <span aria-hidden="true">&rarr;</span>
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline" size="lg">
              Contact Us
            </ButtonLink>
          </div>
          <div className="pt-8 border-t border-[var(--rule-hairline)] flex flex-wrap gap-x-8 gap-y-3 text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]">
            <Link
              href="/architecture"
              className="hover:text-[var(--brand-charcoal)] transition-colors"
            >
              Architecture
            </Link>
            <Link
              href="/interiors"
              className="hover:text-[var(--brand-charcoal)] transition-colors"
            >
              Interiors
            </Link>
            <Link
              href="/enterprises"
              className="hover:text-[var(--brand-charcoal)] transition-colors"
            >
              Enterprises
            </Link>
            <Link
              href="/about"
              className="hover:text-[var(--brand-charcoal)] transition-colors"
            >
              About
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
