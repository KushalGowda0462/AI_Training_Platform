"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getConsent, saveConsent, SETTINGS_EVENT } from "@/lib/consent";

function Toggle({ checked, onChange, disabled, label }: { checked: boolean; onChange?: (v: boolean) => void; disabled?: boolean; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={`relative w-10 h-6 rounded-full shrink-0 transition-colors ${checked ? "bg-[var(--gold)]" : "bg-[#CBD5E1]"} ${disabled ? "opacity-60 cursor-not-allowed" : "cursor-pointer"}`}
    >
      <span className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-4" : ""}`} />
    </button>
  );
}

/** The cookie banner: shown until the visitor chooses, and again from the footer's "Cookie settings". */
export default function CookieConsent() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    // shown just after the first paint, so it never delays the page itself
    const first = window.setTimeout(() => {
      if (!getConsent()) setOpen(true);
    }, 0);
    const reopen = () => {
      const now = getConsent();
      setAnalytics(now?.analytics ?? false);
      setMarketing(now?.marketing ?? false);
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(SETTINGS_EVENT, reopen);
    return () => {
      window.clearTimeout(first);
      window.removeEventListener(SETTINGS_EVENT, reopen);
    };
  }, []);

  if (!open) return null;

  const choose = (a: boolean, m: boolean) => {
    saveConsent(a, m);
    setOpen(false);
    setCustom(false);
  };

  const rows = [
    { key: "necessary", title: "Necessary", desc: "Keep the site working and remember this choice. Always on.", checked: true, disabled: true },
    { key: "analytics", title: "Analytics", desc: "Google Analytics: counts visits and pages so we can improve the site.", checked: analytics, onChange: setAnalytics },
    { key: "marketing", title: "Marketing", desc: "Meta Pixel: measures our ads on Facebook and Instagram.", checked: marketing, onChange: setMarketing },
  ];

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-label="Cookie preferences"
      className="fixed bottom-4 left-4 right-4 sm:right-24 z-[10000] max-w-2xl rounded-2xl bg-white border border-[#E7E2D8] shadow-[0_20px_60px_rgba(15,23,42,0.18)] p-5"
      style={{ animation: "slideUp 0.25s ease" }}
    >
      <h2 className="text-base font-semibold text-[#0F172A] mb-1">We value your privacy</h2>
      <p className="text-sm text-[#475569] leading-relaxed">
        We use cookies to run this site and, with your permission, to understand how it is used and to measure our ads.
        Read our <Link href="/cookie-policy" className="underline underline-offset-2 text-[#0F172A] hover:text-[var(--gold-hover)]">Cookie Policy</Link>.
      </p>

      {custom && (
        <ul className="mt-4 divide-y divide-[#F1ECE2] rounded-xl border border-[#E7E2D8]">
          {rows.map((r) => (
            <li key={r.key} className="flex items-center justify-between gap-4 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-[#0F172A]">{r.title}</p>
                <p className="text-xs text-[#64748B] leading-snug">{r.desc}</p>
              </div>
              <Toggle checked={r.checked} disabled={r.disabled} onChange={r.onChange} label={`${r.title} cookies`} />
            </li>
          ))}
        </ul>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {custom ? (
          <button onClick={() => choose(analytics, marketing)} className="btn-gold text-sm px-5 py-2 cursor-pointer">
            Save choices
          </button>
        ) : (
          <button onClick={() => choose(true, true)} className="btn-gold text-sm px-5 py-2 cursor-pointer">
            Accept all
          </button>
        )}
        <button
          onClick={() => choose(false, false)}
          className="text-sm font-semibold px-5 py-2 rounded-lg border border-[#E7E2D8] text-[#0F172A] hover:border-[#C8BFA8] transition-colors cursor-pointer"
        >
          Reject all
        </button>
        {custom ? (
          <button onClick={() => choose(true, true)} className="text-sm font-semibold px-3 py-2 text-[var(--gold-hover)] hover:text-[#0F172A] transition-colors cursor-pointer">
            Accept all
          </button>
        ) : (
          <button onClick={() => setCustom(true)} className="text-sm font-semibold px-3 py-2 text-[var(--gold-hover)] hover:text-[#0F172A] transition-colors cursor-pointer">
            Customize
          </button>
        )}
      </div>
    </div>
  );
}
