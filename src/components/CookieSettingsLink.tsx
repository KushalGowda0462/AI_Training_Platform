"use client";

import { openCookieSettings } from "@/lib/consent";

/** Reopens the cookie banner so visitors can change or withdraw consent. */
export default function CookieSettingsLink({ className = "" }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie Settings
    </button>
  );
}
