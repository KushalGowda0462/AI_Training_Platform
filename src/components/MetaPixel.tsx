"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, getConsent, type Consent } from "@/lib/consent";

const META_PIXEL_ID = "327793394379737";

type Fbq = ((...args: unknown[]) => void) & { callMethod?: (...a: unknown[]) => void; queue: unknown[]; loaded: boolean; version: string; push: unknown };

/** Meta's standard pixel snippet, run only once marketing cookies are accepted. */
function loadPixel() {
    const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
    if (w.fbq) {
        w.fbq("consent", "grant");
        return;
    }
    const n = function (...args: unknown[]) {
        if (n.callMethod) n.callMethod(...args);
        else n.queue.push(args);
    } as Fbq;
    n.push = n;
    n.loaded = true;
    n.version = "2.0";
    n.queue = [];
    w.fbq = n;
    w._fbq = n;
    const s = document.createElement("script");
    s.async = true;
    s.src = "https://connect.facebook.net/en_US/fbevents.js";
    document.head.appendChild(s);
    n("init", META_PIXEL_ID);
    n("track", "PageView");
}

export default function MetaPixel() {
    useEffect(() => {
        if (getConsent()?.marketing) loadPixel();
        const onConsent = (e: Event) => {
            const c = (e as CustomEvent<Consent>).detail;
            const fbq = (window as unknown as { fbq?: Fbq }).fbq;
            if (c.marketing) loadPixel();
            else fbq?.("consent", "revoke");
        };
        window.addEventListener(CONSENT_EVENT, onConsent);
        return () => window.removeEventListener(CONSENT_EVENT, onConsent);
    }, []);
    return null;
}
