"use client";

import { useEffect, useState } from "react";
import type { ProjectEntry, SlotImageData } from "@content/projects";
import { ImageSlot } from "./ImageSlot";
import { Picture } from "./Picture";

interface PortfolioGridProps {
  projects: ProjectEntry[];
  categoryOrder: readonly string[];
  ariaLabel: string;
}

function getProjectImages(project: ProjectEntry): SlotImageData[] {
  if (project.gallery && project.gallery.length > 0) return project.gallery;
  return project.image ? [project.image] : [];
}

/**
 * Reusable category-based portfolio filter and uniform editorial grid
 * for /architecture and /interiors.
 *
 * - Automatically derives visible filter buttons from categories that have
 *   verified project entries (preserving categoryOrder), so no empty tabs appear.
 * - "All" shows every project, including uncategorized studies.
 * - Supports multi-image projects via `gallery` and opens a clean keyboard-
 *   accessible lightbox viewer when clicking any project image.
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
  const [activeProject, setActiveProject] = useState<ProjectEntry | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const visibleProjects =
    selected === "All"
      ? projects
      : projects.filter((p) => p.portfolioCategory === selected);

  const activeImages = activeProject ? getProjectImages(activeProject) : [];
  const currentImage = activeImages[activeSlide] ?? activeImages[0];

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      } else if (e.key === "ArrowRight" && activeImages.length > 1) {
        setActiveSlide((s) => (s + 1) % activeImages.length);
      } else if (e.key === "ArrowLeft" && activeImages.length > 1) {
        setActiveSlide((s) => (s - 1 + activeImages.length) % activeImages.length);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeProject, activeImages.length]);

  const openViewer = (project: ProjectEntry) => {
    if (getProjectImages(project).length === 0) return;
    setActiveProject(project);
    setActiveSlide(0);
  };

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
          const images = getProjectImages(project);
          const coverImage = images[0];
          const badge = project.portfolioCategory ?? project.category;
          const isPortrait =
            Boolean(coverImage?.width && coverImage?.height) &&
            coverImage!.height! > coverImage!.width!;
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
              <button
                type="button"
                onClick={() => openViewer(project)}
                aria-label={`View ${project.title} images`}
                className="relative block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[var(--brand-charcoal)] focus-visible:-outline-offset-2"
              >
                <ImageSlot
                  label={project.placeholderLabel}
                  aspect="4/3"
                  tone={slotTone}
                  image={coverImage}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  imageClassName={
                    isPortrait
                      ? "w-full h-full object-contain bg-[var(--brand-beige)]"
                      : undefined
                  }
                  showFrame={false}
                  hoverScale
                />
                {images.length > 1 ? (
                  <span className="pointer-events-none absolute top-3 right-3 bg-[var(--brand-charcoal)] text-[var(--brand-white)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]">
                    {images.length} Photos
                  </span>
                ) : null}
              </button>

              <div className="p-5 sm:p-6 border-t border-[var(--rule-hairline)] flex items-baseline justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-lg sm:text-xl font-normal text-[var(--brand-charcoal)]">
                    <button
                      type="button"
                      onClick={() => openViewer(project)}
                      className="text-left hover:opacity-70 transition-opacity cursor-pointer"
                    >
                      {project.title}
                    </button>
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

      {/* Zero-dependency architectural lightbox viewer */}
      {activeProject && currentImage ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${activeProject.title} gallery`}
          className="fixed inset-0 z-[80] bg-[rgba(43,43,41,0.94)] flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setActiveProject(null)}
        >
          {/* Top bar */}
          <div
            className="flex items-start justify-between gap-4 text-[var(--brand-white)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="min-w-0">
              <p className="eyebrow text-[10px] text-[var(--brand-tan)]">
                {activeProject.portfolioCategory ?? activeProject.category}
                {activeImages.length > 1
                  ? ` · ${activeSlide + 1} / ${activeImages.length}`
                  : ""}
              </p>
              <h3 className="text-xl sm:text-2xl font-light mt-1">
                {activeProject.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close image viewer"
              className="shrink-0 w-11 h-11 inline-flex items-center justify-center border border-[rgba(255,255,255,0.3)] text-[var(--brand-white)] hover:bg-[var(--brand-white)] hover:text-[var(--brand-charcoal)] transition-colors cursor-pointer"
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M3 3L15 15M15 3L3 15" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            </button>
          </div>

          {/* Center image */}
          <div
            className="relative flex-1 my-4 flex items-center justify-center min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {activeImages.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  setActiveSlide(
                    (s) => (s - 1 + activeImages.length) % activeImages.length
                  )
                }
                aria-label="Previous image"
                className="absolute left-0 sm:left-2 z-10 w-11 h-11 inline-flex items-center justify-center bg-[rgba(43,43,41,0.75)] border border-[rgba(255,255,255,0.3)] text-[var(--brand-white)] hover:bg-[var(--brand-white)] hover:text-[var(--brand-charcoal)] transition-colors cursor-pointer"
              >
                &larr;
              </button>
            ) : null}

            <div className="w-full h-full flex items-center justify-center px-2 sm:px-14">
              <Picture
                image={currentImage}
                sizes="100vw"
                priority
                className="max-w-full max-h-[70svh] w-auto h-auto mx-auto object-contain"
              />
            </div>

            {activeImages.length > 1 ? (
              <button
                type="button"
                onClick={() =>
                  setActiveSlide((s) => (s + 1) % activeImages.length)
                }
                aria-label="Next image"
                className="absolute right-0 sm:right-2 z-10 w-11 h-11 inline-flex items-center justify-center bg-[rgba(43,43,41,0.75)] border border-[rgba(255,255,255,0.3)] text-[var(--brand-white)] hover:bg-[var(--brand-white)] hover:text-[var(--brand-charcoal)] transition-colors cursor-pointer"
              >
                &rarr;
              </button>
            ) : null}
          </div>

          {/* Caption / thumbnails */}
          <div
            className="text-center text-xs sm:text-sm text-[rgba(233,222,213,0.88)] max-w-3xl mx-auto space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <p>{activeProject.caption}</p>
            {activeImages.length > 1 ? (
              <div className="flex items-center justify-center gap-2">
                {activeImages.map((img, i) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveSlide(i)}
                    aria-label={`View image ${i + 1} of ${activeImages.length}`}
                    className={`px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] border transition-colors cursor-pointer ${
                      i === activeSlide
                        ? "bg-[var(--brand-tan)] text-[var(--brand-charcoal)] border-[var(--brand-tan)]"
                        : "border-[rgba(233,222,213,0.35)] text-[var(--brand-white)] hover:border-[var(--brand-white)]"
                    }`}
                  >
                    {i + 1}
                  </button>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}
