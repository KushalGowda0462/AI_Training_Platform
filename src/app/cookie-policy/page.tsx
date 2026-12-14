import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import { COMPANY_LOCATION, COMPANY_NAME } from "@/lib/legal";

export const metadata: Metadata = { title: "Cookie Policy | AURILEARN.AI" };

const COOKIES = [
  { name: "aurilearn-consent", provider: "AuriLearn", purpose: "Remembers your cookie choices (stored in your browser's local storage).", type: "Necessary", lasts: "6 months" },
  { name: "_ga", provider: "Google Analytics", purpose: "Tells visits apart so we can count visitors.", type: "Analytics", lasts: "2 years" },
  { name: "_ga_TR313K7MP8", provider: "Google Analytics", purpose: "Keeps track of your session on this site.", type: "Analytics", lasts: "2 years" },
  { name: "_fbp", provider: "Meta (Facebook)", purpose: "Measures how our ads on Facebook and Instagram perform.", type: "Marketing", lasts: "90 days" },
];

export default function CookiePolicyPage() {
  return (
    <PolicyPage title="Cookie Policy" updated="14 December 2026">
      <p>
        This Cookie Policy explains how {COMPANY_NAME}, {COMPANY_LOCATION} (&ldquo;AuriLearn&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) uses cookies and
        similar technologies on aurilearn.ai. It should be read together with our <a href="/privacy-policy/">Privacy Policy</a>.
      </p>

      <h2>What cookies are</h2>
      <p>
        Cookies are small text files that a website stores in your browser. They let the site remember things between pages
        and visits. Similar technologies, such as your browser&rsquo;s local storage, work in the same way and are covered by
        this policy too.
      </p>

      <h2>Your choice</h2>
      <p>
        When you first visit, we ask which cookies you accept. Only necessary cookies are used until you choose. Analytics and
        marketing cookies are set only if you accept them, and you can change or withdraw your choice at any time:
      </p>
      <p>
        <CookieSettingsLink className="btn-gold text-sm px-5 py-2 cursor-pointer no-underline" />
      </p>
      <p>We ask again after six months.</p>

      <h2>The cookies we use</h2>
      <h3>Necessary</h3>
      <p>Needed for the site to work and to remember your cookie choice. These cannot be switched off.</p>
      <h3>Analytics</h3>
      <p>
        We use Google Analytics to understand how visitors use the site, such as which pages are visited and for how long, so
        we can improve it. Google Analytics runs in Google&rsquo;s Consent Mode: if you do not accept analytics cookies, no
        analytics cookies are stored and Google receives only limited, cookieless signals.
      </p>
      <h3>Marketing</h3>
      <p>
        We use the Meta Pixel to measure how our advertising on Facebook and Instagram performs. The Meta Pixel is not loaded
        at all unless you accept marketing cookies.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Cookie</th>
              <th>Provider</th>
              <th>Purpose</th>
              <th>Type</th>
              <th>Lasts</th>
            </tr>
          </thead>
          <tbody>
            {COOKIES.map((c) => (
              <tr key={c.name}>
                <td><code>{c.name}</code></td>
                <td>{c.provider}</td>
                <td>{c.purpose}</td>
                <td>{c.type}</td>
                <td>{c.lasts}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Embedded videos</h2>
      <p>
        Our videos are hosted on YouTube and shown in YouTube&rsquo;s privacy-enhanced mode (youtube-nocookie.com). YouTube does
        not store cookies when the page loads; it may store information in your browser once you press play. See
        Google&rsquo;s <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>.
      </p>

      <h2>Third parties</h2>
      <p>Google and Meta process the data their cookies collect under their own policies:</p>
      <ul>
        <li><a href="https://policies.google.com/technologies/cookies" target="_blank" rel="noopener noreferrer">How Google uses cookies</a></li>
        <li><a href="https://www.facebook.com/privacy/policies/cookies/" target="_blank" rel="noopener noreferrer">Meta Cookies Policy</a></li>
      </ul>

      <h2>Managing cookies in your browser</h2>
      <p>
        Most browsers let you block or delete cookies in their settings. Blocking necessary cookies or local storage may mean
        we cannot remember your cookie choice.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy when the cookies we use change. The date at the top shows when it was last updated.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy: <a href="mailto:contact@aurilearn.ai">contact@aurilearn.ai</a>.
      </p>
    </PolicyPage>
  );
}
