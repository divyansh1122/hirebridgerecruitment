"use client";

import { resetConsent } from "./Analytics";

/** Lets visitors reopen the cookie banner and change their analytics choice. */
export function CookieSettingsButton() {
  if (!process.env.NEXT_PUBLIC_GA_ID) return null;
  return (
    <button
      type="button"
      onClick={resetConsent}
      className="font-semibold text-blue underline decoration-blue/30 underline-offset-4 hover:decoration-blue"
    >
      Change cookie settings
    </button>
  );
}
