"use client";

import Link from "next/link";
import Script from "next/script";
import { useSyncExternalStore } from "react";
import { CONSENT_KEY } from "@/lib/analytics";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

type Consent = "granted" | "denied" | null;

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
const read = (): Consent => {
  try {
    return (localStorage.getItem(CONSENT_KEY) as Consent) ?? null;
  } catch {
    return null;
  }
};
const write = (value: Exclude<Consent, null>) => {
  try {
    localStorage.setItem(CONSENT_KEY, value);
  } catch {}
  listeners.forEach((l) => l());
};

/** Reopen the cookie banner, e.g. from the Privacy Policy page. */
export function resetConsent() {
  try {
    localStorage.removeItem(CONSENT_KEY);
  } catch {}
  listeners.forEach((l) => l());
}

/**
 * Google Analytics 4 with Consent Mode v2. Nothing loads until NEXT_PUBLIC_GA_ID
 * is configured, and GA only receives data after the visitor accepts.
 */
export function Analytics() {
  // The server snapshot reports "denied", so the banner only appears after hydration.
  const consent = useSyncExternalStore(subscribe, read, () => "denied" as Consent);

  if (!GA_ID) return null;

  return (
    <>
      {consent === "granted" ? (
        <>
          <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
          <Script id="ga-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;
gtag('consent','default',{ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',analytics_storage:'granted'});
gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      ) : null}

      {consent === null ? (
        <div
          role="region"
          aria-label="Cookie preferences"
          className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-[var(--radius-card)] bg-navy p-5 text-white shadow-[var(--shadow-lift)] sm:bottom-5 sm:p-6"
        >
          <p className="text-[0.95rem] leading-relaxed text-white/85">
            We use analytics cookies to understand how visitors use this site so we can improve it. They
            are only set if you accept.{" "}
            <Link href="/privacy-policy#cookies" className="font-semibold text-sky underline underline-offset-4">
              How we use cookies
            </Link>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => write("granted")}
              className="h-10 rounded-[var(--radius-control)] bg-white px-4 text-[0.9rem] font-semibold text-navy hover:bg-sky-50"
            >
              Accept analytics
            </button>
            <button
              type="button"
              onClick={() => write("denied")}
              className="h-10 rounded-[var(--radius-control)] px-4 text-[0.9rem] font-semibold text-white ring-1 ring-inset ring-white/30 hover:ring-white/60"
            >
              Decline
            </button>
          </div>
        </div>
      ) : null}
    </>
  );
}
