"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@content/site";

interface Aperture {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

/**
 * Full-screen cinematic architectural intro on fresh document loads of `/`:
 * 1. Draws the exact geometric rectangular outline from the supplied logo (SVG stroke-draw).
 * 2. Reveals the original SPACELINE lettering and ARCHITECTS text inside it (zero redrawing).
 * 3. Shows a thin progress line synchronized to real hero image load readiness.
 * 4. Expands the geometric rectangle outward toward the viewport edges using a synchronized
 *    clip-path aperture so the real homepage hero emerges directly out of the logo frame.
 * 5. Plays on every fresh load/refresh/new tab of `/`, never replays on client-side
 *    navigation back to `/`, never blocks navigation, and skips instantly under
 *    prefers-reduced-motion.
 */
export function IntroOverlay() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<
    "idle" | "drawing" | "settling" | "expanding" | "done"
  >("idle");
  const [progress, setProgress] = useState(0);
  const [aperture, setAperture] = useState<Aperture | null>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const html = document.documentElement;

    // Only run on a fresh document load of the home page when motion is allowed.
    // Because IntroOverlay stays mounted in RootLayout, client-side navigations
    // back to `/` do not re-run this effect and will not replay the intro.
    const skip =
      html.dataset.introSkip === "1" ||
      window.location.pathname !== "/" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (skip) {
      html.dataset.introState = "done";
      setPhase("done");
      return;
    }

    html.dataset.introState = "playing";
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    setPhase("drawing");

    // Preload real hero image and wait until ready before expanding the frame
    // (long safety ceiling only for unreachable/offline networks so we never show a blank screen)
    const heroReadyPromise = new Promise<void>((resolve) => {
      const heroImg = document.querySelector<HTMLImageElement>(
        "#home-hero picture img"
      );
      if (heroImg && heroImg.complete && heroImg.naturalWidth > 0) {
        resolve();
        return;
      }

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        window.clearTimeout(safetyTimer);
        resolve();
      };
      const safetyTimer = window.setTimeout(done, 8000);

      if (heroImg) {
        heroImg.addEventListener("load", done, { once: true });
        heroImg.addEventListener("error", done, { once: true });
      } else {
        const preload = new Image();
        preload.src = `${site.hero.image.src}-1600.webp`;
        preload.onload = done;
        preload.onerror = done;
      }
    });

    // Timeline:
    //   0.0s – 0.8s : SVG outline draws
    //   0.8s – 1.6s : SPACELINE & ARCHITECTS reveal and settle
    //   1.6s – 2.0s : progress indicator completes (waits for hero image if still loading)
    //   2.0s – 3.0s : rectangular frame expands smoothly revealing homepage
    const tProgressStart = window.setTimeout(() => {
      setPhase("settling");
      setProgress(70);
    }, 1600);

    let cancelled = false;
    let expandTimer = 0;
    let doneTimer = 0;

    Promise.all([
      heroReadyPromise,
      new Promise<void>((r) => window.setTimeout(r, 1900)),
    ]).then(() => {
      if (cancelled) return;
      setProgress(100);

      // Begin frame expansion at ~2.0s (once hero image is confirmed ready)
      expandTimer = window.setTimeout(() => {
        if (cancelled) return;

        const rect = frameRef.current?.getBoundingClientRect();
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        if (rect && vw > 0 && vh > 0) {
          setAperture({
            top: Math.max(0, rect.top),
            right: Math.max(0, vw - rect.right),
            bottom: Math.max(0, vh - rect.bottom),
            left: Math.max(0, rect.left),
          });
        } else {
          setAperture({
            top: vh * 0.38,
            right: vw * 0.38,
            bottom: vh * 0.38,
            left: vw * 0.38,
          });
        }

        setPhase("expanding");
        html.dataset.introState = "revealing";

        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            if (!cancelled) setExpanded(true);
          });
        });

        // Unmount cleanly after the 1.0s frame expansion completes (~3.0s total)
        doneTimer = window.setTimeout(() => {
          if (cancelled) return;
          document.body.style.overflow = prevOverflow;
          html.dataset.introState = "done";
          setPhase("done");
        }, 1020);
      }, 100);
    });

    return () => {
      cancelled = true;
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(tProgressStart);
      window.clearTimeout(expandTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  if (phase === "done") return null;

  const isDrawing =
    phase === "drawing" || phase === "settling" || phase === "expanding";
  const isSettling = phase === "settling" || phase === "expanding";
  const isExpanding = phase === "expanding";

  // Synchronized clip-path polygon creates a hollow rectangular window expanding outward
  // through the solid #2B2B29 backdrop — zero flash, zero blank frames!
  const topPx = expanded ? 0 : (aperture?.top ?? 0);
  const rightPx = expanded ? 0 : (aperture?.right ?? 0);
  const bottomPx = expanded ? 0 : (aperture?.bottom ?? 0);
  const leftPx = expanded ? 0 : (aperture?.left ?? 0);

  const vw = typeof window !== "undefined" ? window.innerWidth : 1440;
  const vh = typeof window !== "undefined" ? window.innerHeight : 900;
  const holeR = Math.max(0, vw - rightPx);
  const holeB = Math.max(0, vh - bottomPx);

  // Use consistent `px` units across all polygon vertices so CSS interpolation is 100% silky-smooth
  const maskClipPath = isExpanding
    ? `polygon(evenodd, 0px 0px, ${vw}px 0px, ${vw}px ${vh}px, 0px ${vh}px, 0px 0px, ${leftPx}px ${topPx}px, ${leftPx}px ${holeB}px, ${holeR}px ${holeB}px, ${holeR}px ${topPx}px, ${leftPx}px ${topPx}px)`
    : undefined;

  return (
    <div
      id="spaceline-intro"
      aria-hidden="true"
      className="fixed inset-0 z-[100] pointer-events-none select-none"
      data-phase={phase}
    >
      {/* Solid #2B2B29 backdrop carved open from the logo's rectangular outline */}
      <div
        className={`intro-backdrop absolute inset-0 bg-[var(--brand-charcoal)] ${
          isExpanding ? "intro-backdrop-expanding" : ""
        }`}
        style={{
          clipPath: maskClipPath,
          opacity: isExpanding && expanded ? 0 : 1,
        }}
      />

      {/* Expanding thin architectural line — GPU-composited transform (zero CLS / layout thrash) */}
      {isExpanding && aperture
        ? (() => {
            const fullW = vw + 8;
            const fullH = vh + 8;
            const apW = Math.max(1, vw - aperture.left - aperture.right);
            const apH = Math.max(1, vh - aperture.top - aperture.bottom);
            const dx = aperture.left + apW / 2 - vw / 2;
            const dy = aperture.top + apH / 2 - vh / 2;
            const sx = apW / fullW;
            const sy = apH / fullH;
            return (
              <span
                className={`intro-expand-frame pointer-events-none fixed -inset-1 border border-[rgba(220,194,156,0.9)] ${
                  expanded ? "intro-expand-frame-open" : ""
                }`}
                style={{
                  transform: expanded
                    ? "translate3d(0px, 0px, 0px) scale(1, 1)"
                    : `translate3d(${dx.toFixed(2)}px, ${dy.toFixed(2)}px, 0px) scale(${sx.toFixed(5)}, ${sy.toFixed(5)})`,
                  opacity: expanded ? 0 : 1,
                }}
              />
            );
          })()
        : null}

      {/* Centered exact logo reveal unit */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 ${
          isExpanding ? "intro-logo-exit" : ""
        }`}
      >
        <div
          className={`relative w-[min(320px,76vw)] sm:w-[370px] lg:w-[410px] aspect-[1852/1340] ${
            isDrawing ? "intro-logo-scale" : ""
          }`}
        >
          {/* Invisible coordinate anchor matching the exact rectangular frame in 1852x1340 asset */}
          <div
            ref={frameRef}
            className="pointer-events-none absolute"
            style={{
              left: "33.32%",
              top: "0%",
              width: "66.62%",
              height: "85.07%",
            }}
          />

          {/* 1. Architectural geometric rectangular outline drawn first via SVG stroke-dashoffset */}
          <svg
            viewBox="0 0 1852 1340"
            fill="none"
            className="absolute inset-0 w-full h-full overflow-visible"
            aria-hidden="true"
          >
            {/* Exact open-rectangle perimeter matching the PNG asset (strokeWidth 79px) */}
            <path
              d="M 617 39.5 L 1810.5 39.5 L 1810.5 1100 L 656.5 1100 L 656.5 621"
              stroke="#FFFFFF"
              strokeWidth="79"
              strokeLinecap="butt"
              strokeLinejoin="miter"
              pathLength="100"
              className={`intro-frame-draw ${
                isDrawing ? "intro-frame-draw-active" : ""
              }`}
            />
          </svg>

          {/* 2. Original SPACE lettering revealed cleanly inside original PNG asset */}
          <img
            src={site.logos.whiteMd}
            alt=""
            width={640}
            height={463}
            decoding="sync"
            className={`intro-piece-space absolute inset-0 w-full h-full object-contain ${
              isDrawing ? "intro-piece-space-active" : ""
            }`}
          />

          {/* 3. Original LINE lettering revealed cleanly right behind SPACE */}
          <img
            src={site.logos.whiteMd}
            alt=""
            width={640}
            height={463}
            decoding="sync"
            className={`intro-piece-line absolute inset-0 w-full h-full object-contain ${
              isDrawing ? "intro-piece-line-active" : ""
            }`}
          />

          {/* 4. Original ARCHITECTS sub-label revealed underneath */}
          <img
            src={site.logos.whiteMd}
            alt=""
            width={640}
            height={463}
            decoding="sync"
            className={`intro-piece-sub absolute inset-0 w-full h-full object-contain ${
              isDrawing ? "intro-piece-sub-active" : ""
            }`}
          />
        </div>

        {/* Subtle architectural loading progress indicator beneath logo */}
        <div
          className={`mt-9 w-[min(220px,54vw)] transition-opacity duration-200 ${
            isSettling && !isExpanding ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="h-px w-full bg-[rgba(233,222,213,0.2)] overflow-hidden">
            <div
              className="h-full bg-[var(--brand-tan)] transition-[width] duration-[380ms] ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
