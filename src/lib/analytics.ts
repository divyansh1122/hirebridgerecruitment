/**
 * Conversion tracking. Events only reach Google Analytics after the visitor
 * accepts analytics cookies (see components/analytics/Analytics.tsx).
 */
type GtagFn = (...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: GtagFn;
    dataLayer?: unknown[];
  }
}

export function trackEvent(name: string, params: Record<string, string | number | undefined> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", name, params);
}

export const CONSENT_KEY = "hb-analytics-consent";
