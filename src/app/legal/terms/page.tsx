import type { Metadata } from "next";
import { COMPANY } from "@/lib/company";
import { LegalPage } from "@/components/legal-page";

// NOTE(founder): drafted as a working baseline, not as legal advice. Have
// counsel review before launch, and replace every [bracketed] placeholder.

export const metadata: Metadata = {
  title: "Terms of service",
  description: `The agreement between you and ${COMPANY.legalName} when you use our products.`,
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of service"
      updated="18 August 2026"
      summary={`These terms govern your use of software published by ${COMPANY.legalName}. Each product may add its own terms; where they conflict, the product's terms win for that product.`}
    >
      <h2>1. Who you are contracting with</h2>
      <p>
        The services described on this site are provided by {COMPANY.legalName}, a limited
        liability company registered in {COMPANY.address.region}, {COMPANY.address.country}
        (&ldquo;Epoxlab&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;). By creating an account
        on any of our products, or by paying for a subscription, you agree to these terms.
      </p>
      <p>
        If you are agreeing on behalf of a company, you confirm you have authority to bind
        that company, and &ldquo;you&rdquo; means that company.
      </p>

      <h2>2. Accounts</h2>
      <ul>
        <li>You must be at least 18 years old and able to form a binding contract.</li>
        <li>You are responsible for everything that happens under your account, including keeping your credentials secret.</li>
        <li>One person or company per account. Sharing a single seat across an organisation is not permitted where a product prices by seat.</li>
        <li>Tell us promptly at <a href={`mailto:${COMPANY.emails.support}`}>{COMPANY.emails.support}</a> if you believe your account has been accessed without your permission.</li>
      </ul>

      <h2>3. Subscriptions, billing, and renewal</h2>
      <p>
        Our products are sold as subscriptions billed in advance, monthly unless the
        product states otherwise. Payments are processed by Stripe; we do not store your
        full card details.
      </p>
      <ul>
        <li><strong>Automatic renewal.</strong> Subscriptions renew automatically at the end of each billing period at the then current price, until you cancel.</li>
        <li><strong>Cancelling.</strong> You can cancel at any time from the billing page inside the product. Cancellation takes effect at the end of the period you have already paid for, and you keep access until then.</li>
        <li><strong>Free trials.</strong> Where a product offers a trial, a payment method is collected upfront and the first charge is taken when the trial ends unless you cancel before that date.</li>
        <li><strong>Price changes.</strong> We will give at least 30 days notice by email before a price change affects your renewal. Continuing after that date is acceptance of the new price.</li>
        <li><strong>Taxes.</strong> Prices exclude sales tax and VAT unless stated. Where we are required to collect them, they are added at checkout.</li>
        <li><strong>Failed payments.</strong> If a charge fails we may retry it and may suspend access until payment succeeds.</li>
      </ul>
      <p>
        Refunds are governed by our <a href="/legal/refunds">refunds and cancellation policy</a>.
      </p>

      <h2>4. Usage limits and metered features</h2>
      <p>
        Some products meter usage, for example by the number of connected accounts, the
        number of scheduled posts, or the seconds of video processed. Your plan sets those
        limits, they are shown in the product before you spend against them, and exceeding
        them may pause the feature until the next period or until you upgrade.
      </p>
      <p>
        Where a product sells credits, credits included with a subscription expire at the
        end of each billing period. Credits bought as a one off pack do not expire while
        your account is open.
      </p>

      <h2>5. Your content</h2>
      <p>
        You keep ownership of everything you upload, and of the output our products
        generate for you. You grant us a limited licence to host, process, and transmit
        that content strictly to operate the service for you, including passing it to the
        infrastructure and model providers listed in our{" "}
        <a href="/legal/privacy">privacy policy</a>.
      </p>
      <p>You are responsible for having the rights to what you upload. In particular you confirm that:</p>
      <ul>
        <li>You own or are licensed to use any footage, images, audio, logos, and brand assets you supply.</li>
        <li>Where a product renders a person&rsquo;s likeness or voice, you have that person&rsquo;s written and informed consent for the use you are making.</li>
        <li>Your use complies with the rules of any third party platform you publish to, including their automation, disclosure, and synthetic media policies.</li>
      </ul>

      <h2>6. Acceptable use</h2>
      <p>You may not use our products to:</p>
      <ul>
        <li>Create content that depicts a real person without their consent, including sexual, defamatory, or deceptive depictions.</li>
        <li>Impersonate a person or organisation, or misrepresent the origin of content in a way likely to deceive.</li>
        <li>Produce or distribute unlawful, harassing, or infringing material.</li>
        <li>Attempt to break, overload, reverse engineer, or gain unauthorised access to the service or its infrastructure.</li>
        <li>Resell or white label the service without a written agreement with us.</li>
        <li>Evade platform rules, rate limits, or bans imposed by a third party service.</li>
      </ul>
      <p>
        We may suspend or terminate an account that breaches this section, and where the
        breach is serious we may do so without notice.
      </p>

      <h2>7. Availability</h2>
      <p>
        We work to keep the products running, but we do not promise uninterrupted service.
        We may change, suspend, or retire a feature. Where a change materially reduces what
        you have paid for, we will tell you by email and, if you ask within 30 days, refund
        the unused portion of your current period.
      </p>

      <h2>8. Intellectual property</h2>
      <p>
        The software, interfaces, models we have trained, brand names, and marks used
        across our products remain ours. These terms grant you a limited, non exclusive,
        non transferable right to use the products while your subscription is active, and
        nothing more.
      </p>

      <h2>9. Disclaimers and liability</h2>
      <p>
        The products are provided &ldquo;as is&rdquo;. To the fullest extent permitted by
        law we disclaim implied warranties of merchantability, fitness for a particular
        purpose, and non infringement. Generative features produce output that can be
        wrong, and reviewing output before publishing it is your responsibility.
      </p>
      <p>
        To the fullest extent permitted by law, our total liability arising out of these
        terms is limited to the amount you paid us in the 12 months before the event giving
        rise to the claim, and we are not liable for lost profits, lost revenue, lost data,
        or indirect or consequential loss.
      </p>

      <h2>10. Indemnity</h2>
      <p>
        You agree to indemnify us against claims arising from content you upload or
        publish, from your breach of these terms, and from your violation of a third
        party&rsquo;s rights.
      </p>

      <h2>11. Termination</h2>
      <p>
        You may stop using the products at any time by cancelling. We may terminate for
        material breach, for non payment, or where required by law. On termination your
        right to use the products ends and we may delete your data after the retention
        period set out in the privacy policy.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of the State of {COMPANY.address.region},
        United States, without regard to its conflict of laws rules. The courts located in
        {" "}{COMPANY.address.region} have exclusive jurisdiction, and each party waives any
        objection to venue there.
      </p>

      <h2>13. Changes to these terms</h2>
      <p>
        We may update these terms. If a change is material we will give notice by email or
        in the product at least 30 days before it takes effect. The date at the top of this
        page always reflects the current version.
      </p>

      <h2>14. Contact</h2>
      <p>
        Questions about these terms go to{" "}
        <a href={`mailto:${COMPANY.emails.legal}`}>{COMPANY.emails.legal}</a>, or by post to{" "}
        {COMPANY.legalName}, {COMPANY.address.line1}, {COMPANY.address.city},{" "}
        {COMPANY.address.region} {COMPANY.address.postal}, {COMPANY.address.country}.
      </p>
    </LegalPage>
  );
}
