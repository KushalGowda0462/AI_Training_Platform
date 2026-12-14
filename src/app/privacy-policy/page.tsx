import type { Metadata } from "next";
import PolicyPage from "@/components/PolicyPage";

export const metadata: Metadata = { title: "Privacy Policy | AURILEARN.AI" };

export default function PrivacyPolicyPage() {
  return (
    <PolicyPage title="Privacy Policy" updated="14 December 2026">
      <p>
        This Privacy Policy explains how AURILEARN.AI Inc. (&ldquo;AuriLearn&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) collects and
        uses personal information through aurilearn.ai (the &ldquo;site&rdquo;).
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
        See our <a href="/cookie-policy/">Cookie Policy</a> for details and to change your choice.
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

      <h2>Legal basis</h2>
      <p>
        Where data protection laws such as the GDPR apply, we process demo requests to take steps at your request, analytics
        and marketing data on the basis of your consent, and server logs on the basis of our legitimate interest in keeping
        the site secure.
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
        to your local data protection authority. To exercise these rights, contact us at the address below.
      </p>

      <h2>Children</h2>
      <p>The site is intended for businesses and is not directed at children.</p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top shows when it was last updated.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy or your information: <a href="mailto:contact@aurilearn.ai">contact@aurilearn.ai</a>.
      </p>
    </PolicyPage>
  );
}
