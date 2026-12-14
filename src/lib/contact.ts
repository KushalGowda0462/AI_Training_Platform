/**
 * Central contact details.
 *
 * Format: full international number, digits only, no "+", no spaces (e.g. "6592388578").
 * Not shown on the page — used only to build the WhatsApp deep link.
 */
export const WHATSAPP_NUMBER = "6592388578";

/** Prefilled message that opens in WhatsApp when a user taps "Contact Us". */
export const WHATSAPP_MESSAGE =
  "Hi AURILEARN.AI, I have a query about your AI training platform.";

/** wa.me deep link — opens the WhatsApp app on mobile and WhatsApp Web on desktop. */
export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

/** The one email address the website shows: Contact page, demo form fallback, policy pages. */
export const CONTACT_EMAIL = "contact@aurilearn.ai";

/**
 * Booking page for the "Book a 30-minute discovery call" button, e.g. a
 * Calendly or Google Calendar appointment link. Empty: the button opens the
 * demo request form instead.
 */
export const BOOKING_URL = "";
