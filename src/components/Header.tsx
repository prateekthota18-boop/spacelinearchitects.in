"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@content/site";
import { hasPublishedReviews } from "@content/reviews";
import { ButtonLink } from "./Button";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = hasPublishedReviews
    ? [...site.nav, { label: "Reviews", href: "/reviews" }]
    : [...site.nav];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[var(--brand-white)] border-b border-[var(--rule-hairline)]">
        <div className="container-arch max-[769px]:!px-5 h-[68px] min-[769px]:h-[72px] lg:h-[84px] flex items-center justify-between gap-6">
          {/* Brand logo — charcoal on white */}
          <Link
            href="/"
            className="inline-flex items-center shrink-0"
            aria-label="Spaceline Architects home"
          >
            <img
              src={site.logos.charcoalSm}
              alt="Spaceline Architects"
              width={280}
              height={203}
              decoding="async"
              className="h-[46px] min-[769px]:h-[52px] lg:h-[60px] w-auto object-contain"
            />
          </Link>

          {/* Desktop navigation — 6 links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 xl:gap-9"
          >
            {navItems.map((item) => {
              const active =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  prefetch={false}
                  aria-current={active ? "page" : undefined}
                  className={`relative py-2 text-[13px] tracking-[0.06em] uppercase transition-colors ${
                    active
                      ? "text-[var(--brand-charcoal)] font-bold"
                      : "text-[rgba(43,43,41,0.82)] font-normal hover:text-[var(--brand-charcoal)]"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`block absolute left-0 right-0 bottom-0 h-[1.5px] bg-[var(--brand-charcoal)] transition-transform duration-200 origin-left ${
                      active ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Right action */}
          <div className="hidden lg:flex items-center shrink-0">
            <ButtonLink href="/contact" variant="primary" size="sm">
              Enquire
            </ButtonLink>
          </div>

          {/* Mobile menu trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 max-[769px]:border-0 border border-[var(--brand-charcoal)] text-[var(--brand-charcoal)] hover:bg-[var(--brand-charcoal)] hover:text-[var(--brand-white)] transition-colors"
          >
            <svg
              width="24"
              height="16"
              viewBox="0 0 24 16"
              fill="none"
              aria-hidden="true"
              className="w-6 h-4 min-[769px]:w-[20px] min-[769px]:h-[14px]"
            >
              <path
                d="M0 1H24M0 8H24M0 15H24"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
          </button>
        </div>
      </header>

      <MobileMenu
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        pathname={pathname}
      />
    </>
  );
}
