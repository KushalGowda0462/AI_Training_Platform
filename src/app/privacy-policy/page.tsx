import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";
import CookieSettingsLink from "@/components/CookieSettingsLink";
import { COMPANY_LOCATION, COMPANY_NAME, GRIEVANCE_OFFICER, PRIVACY_EMAIL, REGISTERED_ADDRESS } from "@/lib/legal";

export const metadata: Metadata = { title: "Privacy Policy | AURILEARN.AI" };

/** A placeholder email shows as text; a real one becomes a mailto link. */
function Email({ address }: { address: string }) {
  return address.includes("@") ? <a href={`mailto:${address}`}>{address}</a> : <>{address}</>;
}

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy Policy" updated="14 December 2026">
      <p>
        This Privacy Policy explains how {COMPANY_NAME}, {COMPANY_LOCATION} (&ldquo;AuriLearn&rdquo;, &ldquo;we&rdquo;,
        &ldquo;us&rdquo;) collects and uses personal information through aurilearn.ai (the &ldquo;site&rdquo;).
      </p>
      <p>
        We process personal information in line with the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of
        2021), India&rsquo;s Digital Personal Data Protection Act, 2023 (&ldquo;DPDP Act&rdquo;) and, for visitors in the
        European Economic Area and the United Kingdom, the General Data Protection Regulation (&ldquo;GDPR&rdquo;).
      </p>

      <h2>Information we collect</h2>
      <h3>Information you give us</h3>
      <p>When you request a demo, we collect the details you enter in the form:</p>
      <ul>
        <li>your first and last name</li>
        <li>your work email address</li>
        <li>your job role</li>
        <li>your telephone number and country</li>
      </ul>
      <p>If you email us, we receive your email address and whatever you include in your message.</p>
      <h3>Information collected automatically</h3>
      <p>
        With your consent, we use Google Analytics and the Meta Pixel to learn how the site is used and how our ads perform.
        See our <a href="/cookie-policy/">Cookie Policy</a> for details.
      </p>
      <p>
        Like any website, our hosting provider&rsquo;s servers record technical information such as your IP address, browser
        type and the pages requested, to keep the site running and secure.
      </p>

      <h2>How we use it</h2>
      <ul>
        <li>to respond to your demo request and arrange the demo</li>
        <li>to answer your questions</li>
        <li>to understand and improve the site, where you have accepted analytics cookies</li>
        <li>to measure our advertising, where you have accepted marketing cookies</li>
        <li>to protect the site against abuse, such as spam submissions</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>Legal basis and consent</h2>
      <p>
        We process demo requests to take steps at your request, analytics and marketing data on the basis of your consent,
        and server logs on the basis of our legitimate interest in keeping the site secure, or on the equivalent grounds
        under the laws that apply to you.
      </p>
      <p>
        You can withdraw your consent at any time using the <CookieSettingsLink className="underline underline-offset-2 text-[#0F172A] hover:text-[var(--gold-hover)] cursor-pointer" /> link
        in the footer. Withdrawing consent does not affect processing that took place before you withdrew it.
      </p>

      <h2>Who we share it with</h2>
      <p>We share personal information only with service providers that help us run the site and our business:</p>
      <ul>
        <li>our website hosting and email providers, which deliver your demo request to our team</li>
        <li>Google (analytics) and Meta (advertising measurement), only with your consent</li>
      </ul>
      <p>We may also disclose information where the law requires it.</p>

      <h2>International transfers</h2>
      <p>
        Our service providers may process information in countries other than yours. Where required, we rely on appropriate
        safeguards for these transfers.
      </p>

      <h2>How long we keep it</h2>
      <p>
        We keep demo requests and related correspondence for as long as needed to follow up with you and for our legitimate
        business records, and then delete them. Cookie lifetimes are listed in our <a href="/cookie-policy/">Cookie Policy</a>.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, you may have the right to access, correct or delete your personal information, to object
        to or restrict how we use it, to receive a copy of it, and to withdraw your consent at any time. You may also complain
        to your local data protection authority.
      </p>
      <h3>Users in India</h3>
      <p>Under the DPDP Act, you also have the right:</p>
      <ul>
        <li>to nominate another person to exercise your rights on your behalf in the event of your death or incapacity</li>
        <li>
          to have your grievances addressed by our Grievance Officer, and, if you are not satisfied with the response, to
          complain to the Data Protection Board of India
        </li>
      </ul>
      <p>
        Users in India can request this notice in English or any Indian language listed in the Eighth Schedule to the
        Constitution of India.
      </p>
      <p>To exercise any of these rights, contact us using the details below.</p>

      <h2>Children</h2>
      <p>The site is intended for businesses and is not directed at children.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top shows when it was last updated.</p>

      <h2>Contact</h2>
      <p>
        {COMPANY_NAME}
        <br />
        {REGISTERED_ADDRESS}
        <br />
        {COMPANY_LOCATION}
      </p>
      <p>
        Privacy questions and requests: <Email address={PRIVACY_EMAIL} />
      </p>
      <h3>Grievance Officer</h3>
      <p>
        {GRIEVANCE_OFFICER}
        <br />
        Email: <Email address={PRIVACY_EMAIL} />
      </p>
      <p>We will resolve your grievance within 90 days of receiving it.</p>
    </PolicyPage>
  );
}
