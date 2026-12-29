"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@content/site";
import { Picture } from "./Picture";

const stages = site.process.stages;

interface PathGeometry {
  d: string;
  width: number;
  height: number;
  totalLength: number;
  nodeFractions: number[];
}

/**
 * Computes one continuous right-angle orthogonal path (like a floor-plan wall)
 * threading through every measured numbered node center.
 */
function buildOrthogonalPath(
  container: HTMLElement,
  nodeEls: (HTMLSpanElement | null)[]
): PathGeometry | null {
  const cRect = container.getBoundingClientRect();
  if (cRect.width === 0 || cRect.height === 0) return null;

  const pts = nodeEls
    .map((el) => {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return {
        x: r.left - cRect.left + r.width / 2,
        y: r.top - cRect.top + r.height / 2,
      };
    })
    .filter((p): p is { x: number; y: number } => p !== null);

  if (pts.length !== stages.length) return null;

  const waypoints: { x: number; y: number }[] = [];
  const leadY = Math.max(0, pts[0].y - 36);
  waypoints.push({ x: pts[0].x, y: leadY });
  waypoints.push(pts[0]);

  const nodeWaypointIdx: number[] = [1];

  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (Math.abs(a.x - b.x) < 2) {
      waypoints.push(b);
    } else {
      const midY = a.y + (b.y - a.y) * 0.5;
      waypoints.push({ x: a.x, y: midY });
      waypoints.push({ x: b.x, y: midY });
      waypoints.push(b);
    }
    nodeWaypointIdx.push(waypoints.length - 1);
  }

  const last = pts[pts.length - 1];
  const tailY = Math.min(cRect.height, last.y + 40);
  waypoints.push({ x: last.x, y: tailY });

  const cumLengths: number[] = [0];
  let total = 0;
  for (let i = 1; i < waypoints.length; i++) {
    const seg =
      Math.abs(waypoints[i].x - waypoints[i - 1].x) +
      Math.abs(waypoints[i].y - waypoints[i - 1].y);
    total += seg;
    cumLengths.push(total);
  }

  const safeTotal = Math.max(total, 1);
  const d = waypoints
    .map((p, idx) =>
      idx === 0
        ? `M ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
        : `L ${p.x.toFixed(1)} ${p.y.toFixed(1)}`
    )
    .join(" ");

  const nodeFractions = nodeWaypointIdx.map((wi) => cumLengths[wi] / safeTotal);

  return {
    d,
    width: cRect.width,
    height: cRect.height,
    totalLength: safeTotal,
    nodeFractions,
  };
}

/**
 * Scroll-drawn orthogonal floor-plan wall timeline.
 * Performance: updates SVG stroke-dashoffset directly via DOM ref on scroll
 * (zero React re-renders per scroll frame; state only updates when crossing a node).
 */
export function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const activePathRef = useRef<SVGPathElement>(null);
  const nodeRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const geoRef = useRef<PathGeometry | null>(null);
  const reducedRef = useRef(false);

  const [geo, setGeo] = useState<PathGeometry | null>(null);
  const [reached, setReached] = useState<boolean[]>(() =>
    stages.map(() => false)
  );
  const [enhanced, setEnhanced] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      reducedRef.current = mq.matches;
      setReducedMotion(mq.matches);
      if (mq.matches) {
        if (activePathRef.current) {
          activePathRef.current.style.strokeDashoffset = "0";
        }
        setReached(stages.map(() => true));
      }
    };
    update();
    setEnhanced(true);
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const container = trackRef.current;
    if (!container) return;

    let rafId = 0;

    const applyProgress = () => {
      rafId = 0;
      const g = geoRef.current;
      if (!g) return;

      if (reducedRef.current) {
        if (activePathRef.current) {
          activePathRef.current.style.strokeDashoffset = "0";
        }
        return;
      }

      const rect = container.getBoundingClientRect();
      const anchorY = window.innerHeight * 0.68;
      const span = Math.max(rect.height, 1);
      const raw = (anchorY - rect.top) / span;
      const clamped = Math.min(1, Math.max(0, raw));
      const mapped = Math.min(1, Math.max(0, (clamped - 0.02) / 0.88));

      // Mutate SVG attribute directly — zero React reconciliation on scroll!
      if (activePathRef.current) {
        activePathRef.current.style.strokeDashoffset = String(
          g.totalLength * (1 - mapped)
        );
      }

      setReached((prev) => {
        const next = g.nodeFractions.map((frac) => mapped >= frac - 0.008);
        if (next.every((v, i) => v === prev[i])) return prev;
        return next;
      });
    };

    const remeasure = () => {
      const nextGeo = buildOrthogonalPath(container, nodeRefs.current);
      if (nextGeo) {
        geoRef.current = nextGeo;
        setGeo(nextGeo);
      }
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyProgress);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyProgress);
      }
    };

    remeasure();
    const ro = new ResizeObserver(remeasure);
    ro.observe(container);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", remeasure, { passive: true });
    window.addEventListener("load", remeasure);

    return () => {
      ro.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", remeasure);
      window.removeEventListener("load", remeasure);
    };
  }, []);

  return (
    <section
      id="process"
      aria-labelledby="process-heading"
      className="bg-[var(--brand-white)] border-b border-[var(--rule-hairline)] py-20 md:py-28 lg:py-32 overflow-x-clip"
    >
      <div className="container-arch">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-10 border-b border-[var(--rule-hairline)]">
          <div className="space-y-3">
            <p className="eyebrow text-[var(--ink-subtle)]">
              {site.process.eyebrow}
            </p>
            <h2
              id="process-heading"
              className="text-[clamp(2rem,3.1vw,2.75rem)] font-normal leading-[1.14] text-[var(--brand-charcoal)]"
            >
              {site.process.heading}
            </h2>
          </div>
          <p className="text-xs uppercase tracking-[0.14em] text-[var(--ink-subtle)]">
            {site.process.caption} &middot; Six stages
          </p>
        </div>

        {/* Continuous scroll-drawn orthogonal floor-plan wall timeline */}
        <div ref={trackRef} className="relative mt-14 md:mt-20 py-4">
          {geo ? (
            <svg
              aria-hidden="true"
              width={geo.width}
              height={geo.height}
              viewBox={`0 0 ${geo.width} ${geo.height}`}
              fill="none"
              className="pointer-events-none absolute inset-0 z-0 overflow-visible"
            >
              <path
                d={geo.d}
                stroke="rgba(43, 43, 41, 0.16)"
                strokeWidth="1.5"
                strokeLinecap="square"
                strokeLinejoin="miter"
              />
              <path
                ref={activePathRef}
                d={geo.d}
                stroke="#2B2B29"
                strokeWidth="1.75"
                strokeLinecap="square"
                strokeLinejoin="miter"
                strokeDasharray={geo.totalLength}
                strokeDashoffset={reducedMotion ? 0 : geo.totalLength}
                className="floorplan-draw-path"
              />
            </svg>
          ) : null}

          <ol className="relative z-10 space-y-14 sm:space-y-16 lg:space-y-24">
            {stages.map((stage, index) => {
              const isLeft = index % 2 === 0;
              const isNodeFilled = reducedMotion || !enhanced || reached[index];

              return (
                <li
                  key={stage.id}
                  id={stage.id}
                  className="grid grid-cols-[40px_1fr] lg:grid-cols-12 gap-x-5 lg:gap-x-0 items-start lg:items-center"
                >
                  <div
                    className={`flex justify-center pt-1 lg:pt-0 lg:row-start-1 ${
                      isLeft
                        ? "lg:col-start-6 lg:col-span-1 lg:justify-center"
                        : "lg:col-start-7 lg:col-span-1 lg:justify-center"
                    }`}
                  >
                    <span
                      ref={(el) => {
                        nodeRefs.current[index] = el;
                      }}
                      className={`inline-flex items-center justify-center w-9 h-9 lg:w-10 lg:h-10 border text-[11px] font-bold tracking-[0.1em] transition-colors duration-300 ${
                        isNodeFilled
                          ? "bg-[var(--brand-charcoal)] text-[var(--brand-white)] border-[var(--brand-charcoal)]"
                          : "bg-[var(--brand-white)] text-[var(--brand-charcoal)] border-[rgba(43,43,41,0.38)]"
                      }`}
                    >
                      {stage.number}
                    </span>
                  </div>

                  <div
                    data-enhanced={enhanced && !reducedMotion ? "true" : "false"}
                    data-reached={isNodeFilled ? "true" : "false"}
                    className={`process-stage-content lg:row-start-1 ${
                      isLeft
                        ? "lg:col-start-1 lg:col-span-5 lg:pr-8 lg:text-right"
                        : "lg:col-start-8 lg:col-span-5 lg:pl-8 lg:text-left"
                    }`}
                  >
                    <figure className="space-y-4">
                      <div className="aspect-[4/3] w-full overflow-hidden border border-[var(--rule-hairline)] bg-[var(--brand-beige)]">
                        <Picture
                          image={stage.image}
                          sizes="(max-width: 1024px) 84vw, 44vw"
                        />
                      </div>
                      <figcaption className="space-y-1.5">
                        <h3 className="text-[23px] sm:text-[26px] font-normal tracking-[-0.015em] text-[var(--brand-charcoal)]">
                          {stage.title}
                        </h3>
                        <p
                          className={`text-[15px] sm:text-[16px] leading-[1.72] text-[var(--ink-muted)] max-w-md ${
                            isLeft ? "lg:ml-auto" : ""
                          }`}
                        >
                          {stage.description}
                        </p>
                      </figcaption>
                    </figure>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>

        <p className="mt-14 pt-6 border-t border-[var(--rule-hairline)] text-center text-[11px] uppercase tracking-[0.16em] text-[var(--ink-subtle)]">
          {site.process.caption}
        </p>
      </div>
    </section>
  );
}
