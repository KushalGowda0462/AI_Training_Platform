/**
 * Cookie consent: what the visitor agreed to, kept in localStorage for six
 * months. Google Analytics runs in Consent Mode (see layout.tsx) and only
 * stores cookies once analytics is granted; the Meta Pixel does not load at
 * all until marketing is granted (see MetaPixel.tsx).
 */

export type Consent = {
    analytics: boolean;
    marketing: boolean;
    /** when the choice was made, ISO time */
    at: string;
};

export const CONSENT_KEY = "aurilearn-consent";
/** Ask again after this long. */
const MAX_AGE_DAYS = 182;
/** Fired on window after the visitor saves a choice; detail is the Consent. */
export const CONSENT_EVENT = "aurilearn:consent";
/** Fired on window to reopen the cookie settings (footer link). */
export const SETTINGS_EVENT = "aurilearn:cookie-settings";

type Gtag = (...args: unknown[]) => void;

export function getConsent(): Consent | null {
    try {
        const raw = localStorage.getItem(CONSENT_KEY);
        if (!raw) return null;
        const c = JSON.parse(raw) as Consent;
        const ageDays = (Date.now() - new Date(c.at).getTime()) / 86_400_000;
        return ageDays >= 0 && ageDays < MAX_AGE_DAYS ? c : null;
    } catch {
        return null;
    }
}

export function saveConsent(analytics: boolean, marketing: boolean) {
    const c: Consent = { analytics, marketing, at: new Date().toISOString() };
    try {
        localStorage.setItem(CONSENT_KEY, JSON.stringify(c));
    } catch {
        /* private mode: the choice still applies to this visit */
    }
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    gtag?.("consent", "update", {
        analytics_storage: analytics ? "granted" : "denied",
        ad_storage: marketing ? "granted" : "denied",
        ad_user_data: marketing ? "granted" : "denied",
        ad_personalization: marketing ? "granted" : "denied",
    });
    // A withdrawn consent: remove the analytics cookies already set.
    if (!analytics) {
        document.cookie.split(";").forEach((p) => {
            const name = p.split("=")[0].trim();
            if (name.startsWith("_ga")) {
                const host = location.hostname.replace(/^www\./, "");
                for (const domain of ["", `; domain=${host}`, `; domain=.${host}`]) {
                    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
                }
            }
        });
    }
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: c }));
}

export function openCookieSettings() {
    window.dispatchEvent(new Event(SETTINGS_EVENT));
}
