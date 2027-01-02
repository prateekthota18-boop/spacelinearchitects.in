"use client";

import { useEffect, useState } from "react";
import { site } from "@content/site";

export interface EnterpriseProduct {
  code: string;
  category: "Fluted Panels" | "PVC Louvers" | "PVC Ceiling" | string;
  size: string;
  thickness?: string;
  swatch: string;
  room?: string;
}

const CATEGORIES = ["Fluted Panels", "PVC Louvers", "PVC Ceiling"] as const;
type CategoryName = (typeof CATEGORIES)[number];
type FilterOption = "All" | CategoryName;

function getProductEnquiryUrl(category: string, code: string): string {
  const message = `Hello, I am interested in ${category} design ${code}. Please share details.`;
  return `${site.contact.whatsapp.baseUrl}?text=${encodeURIComponent(message)}`;
}

const PVC_CEILING_ENQUIRY_URL = `${site.contact.whatsapp.baseUrl}?text=${encodeURIComponent(
  "Hello, I am interested in PVC ceiling designs. Please share details."
)}`;

interface EnterpriseCatalogueProps {
  products: EnterpriseProduct[];
}

export function EnterpriseCatalogue({ products }: EnterpriseCatalogueProps) {
  const [selected, setSelected] = useState<FilterOption>("All");
  const [activeItem, setActiveItem] = useState<EnterpriseProduct | null>(null);
  const [swatchMaxW, setSwatchMaxW] = useState<number | undefined>(undefined);

  const visibleCategories: CategoryName[] =
    selected === "All" ? [...CATEGORIES] : [selected];

  const activeCategoryItems = activeItem
    ? products.filter((p) => p.category === activeItem.category)
    : [];
  const activeIndex = activeItem
    ? activeCategoryItems.findIndex((p) => p.code === activeItem.code)
    : -1;

  // Reset measured swatch cap whenever the displayed product changes
  useEffect(() => {
    setSwatchMaxW(undefined);
  }, [activeItem?.code]);

  // Lock background scrolling & handle Esc / ArrowLeft / ArrowRight when popup is open
  useEffect(() => {
    if (!activeItem) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveItem(null);
      } else if (
        event.key === "ArrowRight" &&
        activeCategoryItems.length > 1 &&
        activeIndex >= 0
      ) {
        const next = (activeIndex + 1) % activeCategoryItems.length;
        setActiveItem(activeCategoryItems[next]);
      } else if (
        event.key === "ArrowLeft" &&
        activeCategoryItems.length > 1 &&
        activeIndex >= 0
      ) {
        const prev =
          (activeIndex - 1 + activeCategoryItems.length) %
          activeCategoryItems.length;
        setActiveItem(activeCategoryItems[prev]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeItem, activeCategoryItems, activeIndex]);

  const showPrev = () => {
    if (activeCategoryItems.length <= 1 || activeIndex < 0) return;
    const prev =
      (activeIndex - 1 + activeCategoryItems.length) %
      activeCategoryItems.length;
    setActiveItem(activeCategoryItems[prev]);
  };

  const showNext = () => {
    if (activeCategoryItems.length <= 1 || activeIndex < 0) return;
    const next = (activeIndex + 1) % activeCategoryItems.length;
    setActiveItem(activeCategoryItems[next]);
  };

  return (
    <div className="space-y-16">
      {/* Filter tabs */}
      <div
        role="tablist"
        aria-label="Product categories"
        className="flex flex-wrap items-center gap-2.5 sm:gap-3 pb-8 border-b border-[var(--rule-hairline)]"
      >
        {(["All", ...CATEGORIES] as FilterOption[]).map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={`px-4 sm:px-5 py-2.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                active
                  ? "bg-[var(--brand-charcoal)] text-[var(--brand-white)] border-[var(--brand-charcoal)]"
                  : "bg-transparent text-[var(--brand-charcoal)] border-[rgba(43,43,41,0.28)] hover:border-[var(--brand-charcoal)]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Category sections */}
      {visibleCategories.map((category) => {
        const items = products.filter((p) => p.category === category);
        const sectionId = `cat-${category.toLowerCase().replace(/\s+/g, "-")}`;

        return (
          <section
            key={category}
            aria-labelledby={sectionId}
            className="space-y-8"
          >
            <div className="border-b border-[var(--rule-hairline)] pb-4">
              <h2
                id={sectionId}
                className="text-[clamp(1.75rem,2.8vw,2.35rem)] font-light text-[var(--brand-charcoal)]"
              >
                {category}
              </h2>
            </div>

            {category === "PVC Ceiling" && items.length === 0 ? (
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-4">
                <p className="text-base text-[var(--ink-muted)]">
                  Designs available on request
                </p>
                <a
                  href={PVC_CEILING_ENQUIRY_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] bg-[var(--brand-charcoal)] text-[var(--brand-white)] border border-[var(--brand-charcoal)] hover:bg-[rgba(43,43,41,0.88)] transition-colors shrink-0"
                >
                  Enquire <span aria-hidden="true" className="ml-2">&rarr;</span>
                </a>
              </div>
            ) : (
              /* Centered flex grid: 1 col mobile, 2 cols tablet, 3 cols desktop; incomplete last row centered */
              <div className="flex flex-wrap justify-center gap-x-8 gap-y-10">
                {items.map((product) => {
                  const isLouver =
                    product.category === "PVC Louvers" && Boolean(product.room);
                  const enquiryUrl = getProductEnquiryUrl(
                    product.category,
                    product.code
                  );

                  return (
                    <article
                      key={product.code}
                      className="group w-full md:w-[calc((100%-2rem)/2)] lg:w-[calc((100%-4rem)/3)] flex flex-col border border-[var(--rule-hairline)] bg-[var(--brand-white)]"
                    >
                      {/* Clickable card media + details area opening popup */}
                      <div
                        role="button"
                        tabIndex={0}
                        onClick={() => setActiveItem(product)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setActiveItem(product);
                          }
                        }}
                        aria-label={`View ${product.category} design ${product.code}`}
                        className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--brand-charcoal)] focus-visible:-outline-offset-2"
                      >
                        {isLouver ? (
                          <div className="relative w-full aspect-[13/12] overflow-hidden bg-[var(--brand-beige)]">
                            <img
                              src={`/products/${product.room}`}
                              alt={`${product.category} design ${product.code} installed in a room`}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                            {/* Tall swatch inset (1:3) bottom-right with thin border */}
                            <div className="absolute bottom-3 right-3 w-[18%] min-w-[44px] max-w-[68px] aspect-[1/3] overflow-hidden border border-[var(--brand-white)] shadow-[0_2px_10px_rgba(43,43,41,0.35)] bg-[var(--brand-white)]">
                              <img
                                src={`/products/${product.swatch}`}
                                alt={`${product.category} design ${product.code} panel swatch`}
                                loading="lazy"
                                decoding="async"
                                className="w-full h-full object-cover"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="relative w-full aspect-square overflow-hidden bg-[var(--brand-beige)]">
                            <img
                              src={`/products/${product.swatch}`}
                              alt={`${product.category} design ${product.code} panel swatch`}
                              loading="lazy"
                              decoding="async"
                              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                            />
                          </div>
                        )}

                        <div className="px-6 pt-5 pb-4 border-t border-[var(--rule-hairline)] space-y-1.5">
                          <h3 className="text-xl font-normal text-[var(--brand-charcoal)] tracking-[-0.01em]">
                            {product.code}
                          </h3>
                          <p className="text-sm text-[var(--ink-muted)]">
                            Size: {product.size}
                          </p>
                          {product.thickness ? (
                            <p className="text-sm text-[var(--ink-muted)]">
                              Thickness: {product.thickness}
                            </p>
                          ) : null}
                        </div>
                      </div>

                      {/* Standalone Enquire button (does not trigger popup) */}
                      <div className="px-6 pb-6 mt-auto pt-2">
                        <a
                          href={enquiryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-full px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] border border-[var(--brand-charcoal)] text-[var(--brand-charcoal)] hover:bg-[var(--brand-charcoal)] hover:text-[var(--brand-white)] transition-colors"
                        >
                          Enquire{" "}
                          <span aria-hidden="true" className="ml-2">
                            &rarr;
                          </span>
                        </a>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        );
      })}

      {/* Product Popup Modal */}
      {activeItem ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeItem.category} ${activeItem.code} details`}
          className="fixed inset-0 z-[80] bg-[rgba(43,43,41,0.88)] p-4 sm:p-6 flex items-center justify-center overflow-y-auto"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[92svh] overflow-y-auto bg-[var(--brand-white)] border border-[var(--rule-hairline)] p-5 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header row */}
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--rule-hairline)]">
              <div className="min-w-0">
                <p className="eyebrow text-[10px] text-[var(--ink-subtle)]">
                  {activeItem.category}
                  {activeCategoryItems.length > 1
                    ? ` · ${activeIndex + 1} / ${activeCategoryItems.length}`
                    : ""}
                </p>
                <h3 className="text-2xl sm:text-3xl font-light text-[var(--brand-charcoal)] mt-1">
                  {activeItem.code}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveItem(null)}
                aria-label="Close popup"
                className="shrink-0 w-11 h-11 inline-flex items-center justify-center border border-[var(--brand-charcoal)] text-[var(--brand-charcoal)] hover:bg-[var(--brand-charcoal)] hover:text-[var(--brand-white)] transition-colors cursor-pointer"
              >
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 18 18"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 3L15 15M15 3L3 15"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                </svg>
              </button>
            </div>

            {/* Media area */}
            <div className="relative py-6">
              {activeItem.category === "PVC Louvers" && activeItem.room ? (
                <div className="flex flex-col sm:flex-row items-center sm:items-stretch justify-center gap-5 sm:gap-6">
                  <div className="w-full sm:flex-1 max-w-[520px] aspect-[13/12] overflow-hidden bg-[var(--brand-beige)] border border-[var(--rule-hairline)]">
                    <img
                      src={`/products/${activeItem.room}`}
                      alt={`${activeItem.category} design ${activeItem.code} installed in a room`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div
                    className="w-full shrink-0 flex items-center justify-center overflow-hidden bg-[var(--brand-beige)] border border-[var(--rule-hairline)]"
                    style={{
                      maxWidth: swatchMaxW ? `${swatchMaxW}px` : "260px",
                    }}
                  >
                    <img
                      src={`/products/${activeItem.swatch}`}
                      alt={`${activeItem.category} design ${activeItem.code} panel swatch`}
                      onLoad={(e) => setSwatchMaxW(e.currentTarget.naturalWidth)}
                      style={{
                        maxWidth: swatchMaxW ? `${swatchMaxW}px` : "260px",
                      }}
                      className="w-full h-auto max-h-[55svh] object-contain"
                    />
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <img
                    src={`/products/${activeItem.swatch}`}
                    alt={`${activeItem.category} design ${activeItem.code} panel swatch`}
                    onLoad={(e) => setSwatchMaxW(e.currentTarget.naturalWidth)}
                    style={{
                      maxWidth: swatchMaxW ? `${swatchMaxW}px` : "420px",
                    }}
                    className="w-full h-auto max-h-[58svh] object-contain border border-[var(--rule-hairline)]"
                  />
                </div>
              )}
            </div>

            {/* Footer details + Enquire + Prev/Next */}
            <div className="pt-5 border-t border-[var(--rule-hairline)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5">
              <div className="space-y-1 text-sm text-[var(--ink-muted)]">
                <p>
                  <span className="font-bold text-[var(--brand-charcoal)]">
                    Design Code:
                  </span>{" "}
                  {activeItem.code}
                </p>
                <p>
                  <span className="font-bold text-[var(--brand-charcoal)]">
                    Size:
                  </span>{" "}
                  {activeItem.size}
                </p>
                {activeItem.thickness ? (
                  <p>
                    <span className="font-bold text-[var(--brand-charcoal)]">
                      Thickness:
                    </span>{" "}
                    {activeItem.thickness}
                  </p>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {activeCategoryItems.length > 1 ? (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label={`Previous ${activeItem.category} design`}
                      className="w-11 h-11 inline-flex items-center justify-center border border-[var(--brand-charcoal)] text-[var(--brand-charcoal)] hover:bg-[var(--brand-charcoal)] hover:text-[var(--brand-white)] transition-colors cursor-pointer"
                    >
                      &larr;
                    </button>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label={`Next ${activeItem.category} design`}
                      className="w-11 h-11 inline-flex items-center justify-center border border-[var(--brand-charcoal)] text-[var(--brand-charcoal)] hover:bg-[var(--brand-charcoal)] hover:text-[var(--brand-white)] transition-colors cursor-pointer"
                    >
                      &rarr;
                    </button>
                  </div>
                ) : null}
                <a
                  href={getProductEnquiryUrl(
                    activeItem.category,
                    activeItem.code
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 text-xs font-bold uppercase tracking-[0.14em] bg-[var(--brand-charcoal)] text-[var(--brand-white)] border border-[var(--brand-charcoal)] hover:bg-[rgba(43,43,41,0.88)] transition-colors"
                >
                  Enquire{" "}
                  <span aria-hidden="true" className="ml-2">
                    &rarr;
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
