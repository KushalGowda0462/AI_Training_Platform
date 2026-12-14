import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import ChatWidget from "@/components/ChatWidget";
import Footer from "@/components/Footer";
import MetaPixel from "@/components/MetaPixel";
import CookieConsent from "@/components/CookieConsent";
import { CONSENT_KEY } from "@/lib/consent";

const GA_MEASUREMENT_ID = "G-TR313K7MP8";

export const metadata: Metadata = {
  title: "AURILEARN.AI",
  description:
    "AURILEARN.AI delivers AI instructor agents that transform legacy technical training into interactive, lab-driven mastery. Enterprise-grade, secure, and deeply integrated.",
  icons: {
    icon: [
      { url: '/aurilearn-logo.svg', type: 'image/svg+xml' },
      { url: '/aurilearn-logo.png', type: 'image/png' },
    ],
    apple: [
      { url: '/aurilearn-logo.png' },
    ],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/svg+xml" href="/aurilearn-logo.svg" />
        <link rel="icon" type="image/png" href="/aurilearn-logo.png" />
        <link rel="apple-touch-icon" href="/aurilearn-logo.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://www.googletagmanager.com" />
      </head>
      <body className="bg-[#FAFAF8] min-h-svh flex flex-col">
        {/* Google tag (gtag.js), in Consent Mode v2: nothing is stored until the
            visitor accepts analytics in the cookie banner (see lib/consent.ts). */}
        <Script id="google-consent-default" strategy="beforeInteractive">
          {`
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('consent', 'default', {
  analytics_storage: 'denied', ad_storage: 'denied',
  ad_user_data: 'denied', ad_personalization: 'denied',
  wait_for_update: 500
});
try {
  var c = JSON.parse(localStorage.getItem('${CONSENT_KEY}') || 'null');
  if (c && (Date.now() - new Date(c.at).getTime()) / 864e5 < 182) {
    gtag('consent', 'update', {
      analytics_storage: c.analytics ? 'granted' : 'denied',
      ad_storage: c.marketing ? 'granted' : 'denied',
      ad_user_data: c.marketing ? 'granted' : 'denied',
      ad_personalization: c.marketing ? 'granted' : 'denied'
    });
  }
} catch (e) {}
          `}
        </Script>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
gtag('js', new Date());
gtag('config', '${GA_MEASUREMENT_ID}');
          `}
        </Script>
        {/* End Google tag */}
        {/* Meta Pixel: loads only after marketing cookies are accepted */}
        <MetaPixel />
        <Navbar />
        <main className="pt-20 flex-1 flex flex-col">{children}</main>
        <Footer />
        <ChatWidget />
        <CookieConsent />
      </body>
    </html>
  );
}
