import type { Metadata } from "next";
import { COMPANY } from "@/lib/company";
import { LegalPage } from "@/components/legal-page";

// NOTE(founder): drafted as a working baseline, not as legal advice. Confirm the
// subprocessor list below matches what each product actually calls before launch.

export const metadata: Metadata = {
  title: "Privacy policy",
  description: `How ${COMPANY.legalName} collects, uses, and protects your personal data.`,
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated="18 August 2026"
      summary={`What ${COMPANY.legalName} collects, why, who we share it with, and how to get it back or have it deleted.`}
    >
      <h2>1. Who we are</h2>
      <p>
        {COMPANY.legalName} is the data controller for personal data processed across our
        products. You can reach our privacy contact at{" "}
        <a href={`mailto:${COMPANY.emails.privacy}`}>{COMPANY.emails.privacy}</a>.
      </p>

      <h2>2. What we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li><strong>Account data.</strong> Name, email address, and password hash.</li>
        <li><strong>Billing data.</strong> Billing address and tax details. Card numbers go directly to Stripe and never touch our servers; we store only the last four digits, card brand, and expiry that Stripe returns.</li>
        <li><strong>Content.</strong> Files, video, images, text, and prompts you upload or create in a product.</li>
        <li><strong>Connected accounts.</strong> Where you link a third party account such as TikTok, the access tokens and the profile information that platform returns.</li>
        <li><strong>Support messages.</strong> What you send us and our replies.</li>
      </ul>
      <h3>Information we collect automatically</h3>
      <ul>
        <li><strong>Usage data.</strong> Pages viewed, features used, and actions taken, so we can tell what is working and what is broken.</li>
        <li><strong>Device and log data.</strong> IP address, browser and operating system, timestamps, and error traces.</li>
        <li><strong>Cookies.</strong> Strictly necessary cookies to keep you signed in, and analytics cookies where you have not opted out.</li>
      </ul>

      <h2>3. Why we use it</h2>
      <ul>
        <li>To provide the product you signed up for, which is the performance of our contract with you.</li>
        <li>To take payment and prevent fraud, which is both contractual and a legitimate interest.</li>
        <li>To support you and answer your messages.</li>
        <li>To improve reliability and diagnose faults, which is a legitimate interest.</li>
        <li>To send service emails you cannot opt out of, such as billing receipts and security notices, and marketing emails you can.</li>
        <li>To meet legal and tax obligations.</li>
      </ul>
      <p>
        <strong>We do not sell your personal data, and we do not use your uploaded content
        to train our own models or anyone else&rsquo;s.</strong>
      </p>

      <h2>4. Who we share it with</h2>
      <p>
        We use a small number of processors to run the service. Each is bound by contract
        to process data only on our instructions.
      </p>
      <ul>
        <li><strong>Stripe</strong> for payments and subscription management.</li>
        <li><strong>Supabase</strong> for database, authentication, and file storage.</li>
        <li><strong>Vercel</strong> and <strong>Hetzner</strong> for application hosting and background processing.</li>
        <li><strong>Resend</strong> for transactional email.</li>
        <li><strong>Model and rendering providers</strong> that generate or process media inside our products.</li>
        <li><strong>Analytics and error monitoring</strong> to measure usage and catch faults.</li>
        <li><strong>Third party platforms you choose to connect</strong>, which receive only the content you schedule or publish to them.</li>
      </ul>
      <p>
        We may also disclose data where the law requires it, or to protect our rights,
        safety, or property. If we are ever acquired, data may transfer as part of that
        transaction and you will be told first.
      </p>

      <h2>5. International transfers</h2>
      <p>
        We are based in the United States and our processors operate in the United States
        and the European Union. Where personal data leaves the UK or EEA we rely on
        adequacy decisions or Standard Contractual Clauses.
      </p>

      <h2>6. How long we keep it</h2>
      <ul>
        <li><strong>Account data</strong> for as long as your account is open, then up to 90 days after closure.</li>
        <li><strong>Uploaded content and generated output</strong> until you delete it, or up to 90 days after account closure.</li>
        <li><strong>Billing records</strong> for seven years, because tax law requires it.</li>
        <li><strong>Logs</strong> for up to 12 months.</li>
      </ul>

      <h2>7. Your rights</h2>
      <p>
        Depending on where you live you may have the right to access your data, correct it,
        delete it, restrict or object to processing, receive a portable copy, and withdraw
        consent. California residents have the right to know, delete, correct, and opt out
        of sale or sharing; we do not sell or share personal data as those terms are
        defined under the CCPA.
      </p>
      <p>
        Email <a href={`mailto:${COMPANY.emails.privacy}`}>{COMPANY.emails.privacy}</a> and
        we will respond within 30 days. We will not treat you differently for exercising a
        right. If you are in the UK or EEA and are unhappy with our response, you may
        complain to your local supervisory authority.
      </p>

      <h2>8. Security</h2>
      <p>
        Data is encrypted in transit with TLS and at rest by our infrastructure providers.
        Access to production systems is limited to the people who need it and protected by
        multi factor authentication. No system is perfectly secure, and if a breach affects
        your personal data we will notify you and any regulator as the law requires.
      </p>

      <h2>9. Children</h2>
      <p>
        Our products are not for anyone under 18 and we do not knowingly collect their
        data. If you believe a child has given us personal data, write to us and we will
        delete it.
      </p>

      <h2>10. Changes</h2>
      <p>
        We will post any update here and change the date at the top. Material changes are
        also announced by email.
      </p>

      <h2>11. Contact</h2>
      <p>
        <a href={`mailto:${COMPANY.emails.privacy}`}>{COMPANY.emails.privacy}</a>, or by
        post to {COMPANY.legalName}, {COMPANY.address.line1}, {COMPANY.address.city},{" "}
        {COMPANY.address.region} {COMPANY.address.postal}, {COMPANY.address.country}.
      </p>
    </LegalPage>
  );
}
