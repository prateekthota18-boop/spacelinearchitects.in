"use client";

import { useState } from "react";
import type { ProjectEntry } from "@content/projects";
import { ImageSlot } from "./ImageSlot";

interface PortfolioGridProps {
  projects: ProjectEntry[];
  categoryOrder: readonly string[];
  ariaLabel: string;
}

/**
 * Reusable category-based portfolio filter and uniform editorial grid
 * for /architecture and /interiors.
 *
 * - Automatically derives visible filter buttons from categories that have
 *   verified project entries (preserving categoryOrder), so no empty tabs appear.
 * - "All" shows every project, including uncategorized studies.
 * - Uses Spaceline's sharp architectural framing, Lato type, and brand palette.
 */
export function PortfolioGrid({
  projects,
  categoryOrder,
  ariaLabel,
}: PortfolioGridProps) {
  const availableCategories = categoryOrder.filter((cat) =>
    projects.some((p) => p.portfolioCategory === cat)
  );
  const filterOptions = ["All", ...availableCategories];

  const [selected, setSelected] = useState<string>("All");

  const visibleProjects =
    selected === "All"
      ? projects
      : projects.filter((p) => p.portfolioCategory === selected);

  return (
    <div className="space-y-12">
      {/* Sharp architectural filter bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 pb-8 border-b border-[var(--rule-hairline)]">
        <div
          role="tablist"
          aria-label={ariaLabel}
          className="flex flex-wrap items-center gap-2.5 sm:gap-3"
        >
          {filterOptions.map((category) => {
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

        <p
          aria-live="polite"
          className="text-xs uppercase tracking-[0.14em] text-[var(--ink-subtle)] shrink-0"
        >
          {visibleProjects.length}{" "}
          {visibleProjects.length === 1 ? "entry" : "entries"}
        </p>
      </div>

      {/* Uniform editorial project grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 lg:gap-x-10 gap-y-10 lg:gap-y-12">
        {visibleProjects.map((project, index) => {
          const badge = project.portfolioCategory ?? project.category;
          const isPortrait =
            Boolean(project.image?.width && project.image?.height) &&
            (project.image!.height! > project.image!.width!);
          const slotTone =
            project.discipline === "Architecture"
              ? index % 2 === 0
                ? "charcoal"
                : "tan"
              : index % 2 === 0
                ? "beige"
                : "tan";

          return (
            <article
              key={project.id}
              className="group flex flex-col border border-[var(--rule-hairline)] bg-[var(--brand-white)]"
            >
              <ImageSlot
                label={project.placeholderLabel}
                aspect="4/3"
                tone={slotTone}
                image={project.image}
                sizes="(max-width: 768px) 100vw, 50vw"
                imageClassName={
                  isPortrait
                    ? "w-full h-full object-contain bg-[var(--brand-beige)]"
                    : undefined
                }
                showFrame={false}
                hoverScale
              />

              <div className="p-5 sm:p-6 border-t border-[var(--rule-hairline)] flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-normal text-[var(--brand-charcoal)]">
                    {project.title}
                  </h3>
                  <p className="text-xs text-[var(--ink-subtle)] mt-1">
                    {project.caption}
                  </p>
                </div>
                <span className="eyebrow text-[10px] text-[var(--ink-subtle)] shrink-0 text-right">
                  {badge}
                </span>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
