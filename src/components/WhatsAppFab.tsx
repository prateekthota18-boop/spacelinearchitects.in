"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { site } from "@content/site";
import { trackContactClick } from "@/lib/tracking";

/**
 * Floating WhatsApp action button (official white glyph on #25D366 rounded square).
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

    const headerHeight =
      Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue(
          "--header-height"
        )
      ) || 68;

    const checkInitial = () => {
      const rect = hero.getBoundingClientRect();
      setVisible(rect.bottom <= headerHeight);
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
      { threshold: 0.08, rootMargin: `-${headerHeight}px 0px 0px 0px` }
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
      aria-label="Chat on WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      data-visible={visible ? "true" : "false"}
      className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-30 inline-flex items-center justify-center w-[52px] h-[52px] sm:w-[56px] sm:h-[56px] rounded-[13px] sm:rounded-[14px] bg-[#25D366] text-white shadow-[0_4px_14px_rgba(0,0,0,0.18)] hover:brightness-95 hover:scale-[1.04] transition-[opacity,transform,filter] duration-300 ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-2 pointer-events-none"
      }`}
    >
      {/* Official WhatsApp glyph (unmodified proportions) */}
      <svg
        width="30"
        height="30"
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="w-[30px] h-[30px] sm:w-[32px] sm:h-[32px]"
      >
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}
