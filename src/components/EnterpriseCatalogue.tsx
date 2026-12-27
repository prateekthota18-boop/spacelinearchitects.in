"use client";

import { useState } from "react";
import {
  products,
  productCategories,
  type ProductCategory,
} from "@content/products";
import { ImageSlot } from "./ImageSlot";
import { ButtonLink } from "./Button";

type FilterOption = "All" | ProductCategory;

export function EnterpriseCatalogue() {
  const [selected, setSelected] = useState<FilterOption>("All");

  const visibleCategories =
    selected === "All" ? productCategories : [selected];

  return (
    <div className="space-y-16">
      {/* Sharp architectural filter bar — only verified categories */}
      <div
        role="tablist"
        aria-label="Product categories"
        className="flex flex-wrap items-center gap-3 pb-8 border-b border-[var(--rule-hairline)]"
      >
        {(["All", ...productCategories] as FilterOption[]).map((category) => {
          const active = selected === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelected(category)}
              className={`px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] border transition-colors ${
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
        return (
          <section
            key={category}
            aria-labelledby={`cat-${category.toLowerCase().replace(/\s+/g, "-")}`}
            className="space-y-10"
          >
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
              <div className="space-y-2">
                <p className="eyebrow text-[var(--ink-subtle)]">Category</p>
                <h2
                  id={`cat-${category.toLowerCase().replace(/\s+/g, "-")}`}
                  className="text-[clamp(1.75rem,2.8vw,2.4rem)] font-light text-[var(--brand-charcoal)]"
                >
                  {category}
                </h2>
              </div>
              <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
                Details &amp; specifications on request
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
              {items.map((product) => (
                <article
                  key={product.id}
                  className="group flex flex-col border border-[var(--rule-hairline)] bg-[var(--brand-white)]"
                >
                  <ImageSlot
                    label={product.placeholderLabel}
                    aspect="4/3"
                    tone={category === "False Ceiling" ? "beige" : "tan"}
                    image={product.image}
                    showFrame={false}
                    hoverScale
                  />

                  <div className="p-6 flex flex-col flex-1 border-t border-[var(--rule-hairline)]">
                    <p className="eyebrow text-[10px] text-[var(--ink-subtle)] mb-2">
                      {product.category}
                    </p>
                    <h3 className="text-xl font-normal text-[var(--brand-charcoal)]">
                      {product.name}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      {product.description}
                    </p>

                    <dl className="mt-5 pt-4 border-t border-[var(--rule-hairline)] text-xs text-[var(--ink-muted)] space-y-1 flex-1">
                      <dt className="eyebrow text-[10px] text-[var(--ink-subtle)]">
                        Specifications
                      </dt>
                      <dd>{product.specifications}</dd>
                    </dl>

                    <div className="mt-6">
                      <ButtonLink
                        href="/contact?service=Enterprises"
                        variant="outline"
                        size="sm"
                        className="w-full"
                      >
                        Enquire <span aria-hidden="true">&rarr;</span>
                      </ButtonLink>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
