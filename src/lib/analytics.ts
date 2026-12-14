/**
 * Google Analytics key events. Lead actions send GA4's recommended
 * "generate_lead" event; mark it as a key event in GA4 (Admin → Events).
 * gtag is set up in layout.tsx and respects the visitor's cookie choice.
 */

type Gtag = (...args: unknown[]) => void;

export function trackLead(method: "email" | "demo_form" | "booking") {
    const gtag = (window as unknown as { gtag?: Gtag }).gtag;
    gtag?.("event", "generate_lead", { method });
}
