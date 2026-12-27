"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { site } from "@content/site";

interface BlueprintMaskProps {
  /** "charcoal" for light backgrounds, "tan" for dark (#2B2B29) backgrounds */
  tone?: "charcoal" | "tan";
  /** Visual opacity of the masked linework (e.g. 0.07 behind text) */
  opacity?: number;
  /** CSS mask-position for distinct cropping per section */
  position?: string;
  /** CSS mask-size for distinct scaling per section */
  size?: string;
  /** Optional CSS clip-path (used for progressive reveal in process panel) */
  clipPath?: string;
  /** Defer applying mask URL until near viewport when below the fold */
  lazy?: boolean;
  /** Animate clip-path smoothly when true (respects prefers-reduced-motion) */
  animateClip?: boolean;
  className?: string;
}

/**
 * Renders spaceline-blueprint-linework.webp as a CSS alpha mask so it can be
 * crisp charcoal (#2B2B29) on light surfaces and tan (#DCC29C) on dark surfaces.
 * Never loaded eagerly below the fold when `lazy` is true.
 */
export function BlueprintMask({
  tone = "charcoal",
  opacity = 0.08,
  position = "center center",
  size = "cover",
  clipPath,
  lazy = true,
  animateClip = false,
  className = "",
}: BlueprintMaskProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(!lazy);

  useEffect(() => {
    if (!lazy || loaded) return;
    const node = ref.current;
    if (!node) return;

    if (typeof IntersectionObserver === "undefined") {
      setLoaded(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setLoaded(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: "250px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [lazy, loaded]);

  const maskUrl = `url("${site.logos.blueprint}")`;
  const style: CSSProperties = {
    backgroundColor:
      tone === "tan" ? "var(--brand-tan)" : "var(--brand-charcoal)",
    opacity,
    clipPath,
    ...(loaded
      ? {
          maskImage: maskUrl,
          WebkitMaskImage: maskUrl,
          maskRepeat: "no-repeat",
          WebkitMaskRepeat: "no-repeat",
          maskPosition: position,
          WebkitMaskPosition: position,
          maskSize: size,
          WebkitMaskSize: size,
        }
      : {}),
  };

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        animateClip ? "blueprint-clip-transition" : ""
      } ${className}`}
      style={style}
    />
  );
}
