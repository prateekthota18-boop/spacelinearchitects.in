"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@content/site";
import { trackContactClick } from "@/lib/tracking";

/**
 * Floating WhatsApp action button.
 * Hidden while the Home hero (#home-hero) is on screen, shown smoothly after scrolling past.
 * On pages without #home-hero, remains available without covering content or form buttons.
 */
export function WhatsAppFab() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(pathname !== "/");

  useEffect(() => {
    const hero = document.getElementById("home-hero");
    if (!hero) {
      setVisible(true);
      return;
    }

    // Start hidden on initial hero screen until scrolled past
    const checkInitial = () => {
      const rect = hero.getBoundingClientRect();
      setVisible(rect.bottom <= 80);
    };
    checkInitial();

    if (typeof IntersectionObserver === "undefined") {
      window.addEventListener("scroll", checkInitial, { passive: true });
      return () => window.removeEventListener("scroll", checkInitial);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(!entry.isIntersecting);
        }
      },
      { threshold: 0.08, rootMargin: "-72px 0px 0px 0px" }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  return (
    <a
      href={site.contact.whatsapp.href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackContactClick("whatsapp")}
      aria-label="Chat with Spaceline Architects on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      data-visible={visible ? "true" : "false"}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center gap-2.5 bg-[var(--brand-charcoal)] text-[var(--brand-white)] border border-[rgba(220,194,156,0.55)] px-4 py-3 text-[11px] font-bold uppercase tracking-[0.14em] hover:bg-[var(--brand-tan)] hover:text-[var(--brand-charcoal)] hover:border-[var(--brand-charcoal)] transition-[opacity,transform,background-color,border-color,color] duration-300 ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-2 pointer-events-none"
      }`}
    >
      <svg
        width="16"
        height="16"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="square"
        strokeLinejoin="miter"
        aria-hidden="true"
      >
        <path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20.5l1.6-5.2A8.5 8.5 0 1 1 21 11.5Z" />
        <path d="M8.8 9.2c.2-.5.6-.6 1-.4l1.1.7c.3.2.4.5.2.9l-.4.7c.5.9 1.2 1.6 2.1 2.1l.7-.4c.4-.2.7-.1.9.2l.7 1.1c.2.4.1.8-.4 1-.9.5-2.1.4-3.6-.4-1.5-.9-2.8-2.2-3.7-3.7-.8-1.5-.9-2.7-.4-3.6" />
      </svg>
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
