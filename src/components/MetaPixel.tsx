"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { hasTrackingConsent } from "@/lib/tracking";

const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";

function initMetaPixel(pixelId: string) {
  if (typeof window === "undefined") return;
  if (typeof window.fbq === "function") return;

  /* eslint-disable @typescript-eslint/no-explicit-any */
  const fbq: any = function (...args: unknown[]) {
    fbq.callMethod ? fbq.callMethod.apply(fbq, args) : fbq.queue.push(args);
  };
  fbq.push = fbq;
  fbq.loaded = true;
  fbq.version = "2.0";
  fbq.queue = [];
  window.fbq = fbq;
  window._fbq = fbq;
  /* eslint-enable @typescript-eslint/no-explicit-any */

  const script = document.createElement("script");
  script.async = true;
  script.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.appendChild(script);

  fbq("init", pixelId);
  fbq("track", "PageView");
}

/**
 * Env-gated, consent-gated Meta Pixel loader.
 * Loads zero scripts when NEXT_PUBLIC_META_PIXEL_ID is empty or consent is not granted.
 */
export function MetaPixel() {
  const pathname = usePathname();
  const initializedRef = useRef(false);

  useEffect(() => {
    if (!META_PIXEL_ID) return;

    const tryInit = () => {
      if (initializedRef.current) return;
      if (!hasTrackingConsent()) return;
      initializedRef.current = true;
      initMetaPixel(META_PIXEL_ID);
    };

    tryInit();

    const onConsent = (event: Event) => {
      const custom = event as CustomEvent<{ value?: string }>;
      if (custom.detail?.value === "granted") {
        tryInit();
      }
    };

    window.addEventListener("spaceline:consent", onConsent);
    return () => window.removeEventListener("spaceline:consent", onConsent);
  }, []);

  useEffect(() => {
    if (!META_PIXEL_ID || !initializedRef.current) return;
    if (!hasTrackingConsent() || typeof window.fbq !== "function") return;
    window.fbq("track", "PageView");
  }, [pathname]);

  return null;
}
