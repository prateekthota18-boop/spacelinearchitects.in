/**
 * Safe client-side tracking helper.
 * Wired to Meta Pixel + consent state in Phase 4.
 * When no Pixel ID is configured or the user has not consented, every call is a no-op.
 */

export const CONSENT_STORAGE_KEY = "spaceline_tracking_consent";

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
    _fbq?: unknown;
  }
}

export function hasTrackingConsent(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(CONSENT_STORAGE_KEY) === "granted";
  } catch {
    return false;
  }
}

export function createEventId(prefix = "sl"): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return `${prefix}_${crypto.randomUUID()}`;
  }
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
}

export function trackPixelEvent(
  eventName: "PageView" | "Contact" | "Lead",
  params?: Record<string, unknown>,
  eventId?: string
): void {
  if (typeof window === "undefined") return;
  if (!hasTrackingConsent()) return;
  if (typeof window.fbq !== "function") return;

  if (eventId) {
    window.fbq("track", eventName, params ?? {}, { eventID: eventId });
  } else if (params) {
    window.fbq("track", eventName, params);
  } else {
    window.fbq("track", eventName);
  }
}

export function trackContactClick(method: "whatsapp" | "phone"): void {
  trackPixelEvent("Contact", { contact_method: method });
}
