"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { CONSENT_STORAGE_KEY } from "@/lib/tracking";

const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";

/**
 * Minimal opt-in consent banner shown ONLY when NEXT_PUBLIC_META_PIXEL_ID is configured
 * and the visitor has not yet chosen. Dispatches `spaceline:consent` so MetaPixel loads cleanly.
 */
export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!META_PIXEL_ID) return;
    try {
      const existing = window.localStorage.getItem(CONSENT_STORAGE_KEY);
      if (!existing) {
        setVisible(true);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  if (!META_PIXEL_ID || !visible) return null;

  function choose(value: "granted" | "denied") {
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
    } catch {
      // ignore storage errors
    }
    setVisible(false);
    window.dispatchEvent(
      new CustomEvent("spaceline:consent", { detail: { value } })
    );
  }

  return (
    <div
      role="dialog"
      aria-live="polite"
      aria-label="Analytics consent"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-md z-50 bg-[var(--brand-charcoal)] text-[var(--brand-white)] border border-[rgba(220,194,156,0.45)] p-5 space-y-4"
    >
      <p className="text-xs leading-relaxed text-[var(--ink-inverse-muted)]">
        We use optional analytics to understand visits and enquiries. Nothing
        loads unless you accept.{" "}
        <Link
          href="/privacy"
          className="text-[var(--brand-tan)] underline underline-offset-4 hover:text-[var(--brand-white)]"
        >
          Privacy Policy
        </Link>
      </p>
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => choose("granted")}
          className="px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] bg-[var(--brand-tan)] text-[var(--brand-charcoal)] hover:bg-[var(--brand-white)] transition-colors"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => choose("denied")}
          className="px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] border border-[rgba(233,222,213,0.45)] text-[var(--brand-white)] hover:bg-[var(--brand-white)] hover:text-[var(--brand-charcoal)] transition-colors"
        >
          Decline
        </button>
      </div>
    </div>
  );
}
