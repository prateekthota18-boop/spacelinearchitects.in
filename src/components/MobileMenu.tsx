"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { site } from "@content/site";
import { hasPublishedReviews } from "@content/reviews";
import { ButtonLink } from "./Button";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

export function MobileMenu({ open, onClose, pathname }: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  const navItems = hasPublishedReviews
    ? [...site.nav, { label: "Reviews", href: "/reviews" }]
    : [...site.nav];

  return (
    <div
      id="mobile-navigation"
      role="dialog"
      aria-modal="true"
      aria-label="Site navigation"
      className="fixed inset-0 z-50 lg:hidden flex flex-col bg-[var(--brand-white)]"
    >
      {/* Top row matching header height */}
      <div className="container-arch max-[769px]:!px-5 h-[68px] min-[769px]:h-[72px] lg:h-[84px] flex items-center justify-between hairline-b shrink-0">
        <Link
          href="/"
          onClick={onClose}
          className="inline-flex items-center shrink-0"
          aria-label="Spaceline Architects home"
        >
          <img
            src={site.logos.charcoalSm}
            alt="Spaceline Architects"
            width={280}
            height={203}
            decoding="async"
            className="h-[46px] min-[769px]:h-[52px] w-auto object-contain"
          />
        </Link>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close navigation menu"
          className="inline-flex items-center justify-center w-11 h-11 max-[769px]:border-0 border border-[var(--brand-charcoal)] text-[var(--brand-charcoal)] hover:bg-[var(--brand-charcoal)] hover:text-[var(--brand-white)] transition-colors"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 18 18"
            fill="none"
            aria-hidden="true"
            className="w-[22px] h-[22px] min-[769px]:w-[18px] min-[769px]:h-[18px]"
          >
            <path
              d="M3 3L15 15M15 3L3 15"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </svg>
        </button>
      </div>

      {/* Links */}
      <nav
        aria-label="Mobile navigation"
        className="container-arch flex-1 overflow-y-auto py-8 flex flex-col justify-between gap-10"
      >
        <ul className="divide-y divide-[var(--rule-hairline)]">
          {navItems.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  prefetch={false}
                  onClick={onClose}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center justify-between py-5 text-2xl font-light tracking-[-0.01em] transition-colors ${
                    active
                      ? "text-[var(--brand-charcoal)]"
                      : "text-[rgba(43,43,41,0.72)] hover:text-[var(--brand-charcoal)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <span className="eyebrow text-[10px]">Current</span>
                  ) : (
                    <span aria-hidden="true" className="text-base">
                      &rarr;
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="space-y-6 pb-4">
          <ButtonLink
            href="/contact"
            onClick={onClose}
            variant="primary"
            size="lg"
            className="w-full"
          >
            Enquire Now
          </ButtonLink>

          <div className="pt-4 hairline-t grid grid-cols-1 gap-2 text-sm text-[var(--ink-muted)]">
            <a
              href={site.contact.primaryPhone.href}
              className="hover:text-[var(--brand-charcoal)] transition-colors"
            >
              {site.contact.primaryPhone.display}
            </a>
            <a
              href={site.contact.email.href}
              className="hover:text-[var(--brand-charcoal)] transition-colors break-all"
            >
              {site.contact.email.display}
            </a>
          </div>
        </div>
      </nav>
    </div>
  );
}
