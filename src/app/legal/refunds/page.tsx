import type { Metadata } from "next";
import { COMPANY } from "@/lib/company";
import { LegalPage } from "@/components/legal-page";

// NOTE(founder): the compute rule below mirrors the policy already live in
// HardLaunch. Confirm it matches every product before launch.

export const metadata: Metadata = {
  title: "Refunds and cancellation",
  description: `How cancellation, renewals, and refunds work across ${COMPANY.legalName} products.`,
};

export default function RefundsPage() {
  return (
    <LegalPage
      title="Refunds and cancellation"
      updated="11 December 2026"
      summary="Cancel any time from inside the product, keep access until the end of the period you paid for, and get your money back where we have not already spent it on your behalf."
    >
      <p>
        Some products set their own refund terms on their own website, like the EscapeCouch
        founder pass. Where a product does, its own terms apply to that product.
      </p>

      <h2>1. Cancelling</h2>
      <p>
        Every subscription is month to month and cancellable by you, at any time, from the
        billing page inside the product. You do not need to email us and there is no
        cancellation fee or notice period.
      </p>
      <p>
        Cancelling stops the next renewal. You keep full access until the end of the period
        you have already paid for, and we do not prorate a partial month back to you.
      </p>

      <h2>2. Free trials</h2>
      <p>
        Where a product offers a trial, we collect a payment method upfront and charge
        nothing until the trial ends. Cancel before the end date shown in your account and
        you are not charged at all.
      </p>

      <h2>3. When we refund</h2>
      <p>We will refund you in full, on request within 14 days of the charge, when:</p>
      <ul>
        <li>You were charged after cancelling.</li>
        <li>You were charged twice for the same period.</li>
        <li>A fault on our side made the product substantially unusable for most of the period, and support could not fix it.</li>
        <li>We materially reduced or retired something you were paying for, as described in our <a href="/legal/terms">terms of service</a>.</li>
        <li>The charge was not authorised by you. Tell us and we will refund it and secure the account.</li>
      </ul>

      <h2>4. When we do not refund</h2>
      <p>
        Our products call paid generation and rendering engines on your behalf. Those
        providers bill us the moment a job is submitted, whatever comes back. Once that has
        happened the money is spent and we cannot return it.
      </p>
      <p>So the following are not refundable:</p>
      <ul>
        <li><strong>Work already generated.</strong> Credits or usage consumed by a job that reached the generation engine, including where you did not like the result.</li>
        <li><strong>An unused period.</strong> A month you paid for but did not log into. Cancel before renewal to avoid the next one.</li>
        <li><strong>Change of mind after use.</strong> Where you have used the product meaningfully during the period.</li>
        <li><strong>Third party account action.</strong> A platform suspending, banning, or rate limiting an account you connected. We do not control those decisions.</li>
        <li><strong>One time licences after download</strong>, except where the software does not run on a supported system and we cannot fix it.</li>
      </ul>
      <p>
        Where a job fails <em>before</em> it reached a generation engine, or you cancel it
        before processing starts, nothing is charged and any credits are returned
        automatically.
      </p>

      <h2>5. How to ask</h2>
      <p>
        Email <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> from
        the address on the account, with the product name and the date of the charge.
        Approved refunds go back to the original payment method, and Stripe typically takes
        5 to 10 business days to settle it.
      </p>

      <h2>6. Chargebacks</h2>
      <p>
        If something looks wrong on your statement, please write to us first. We can almost
        always resolve it faster than your bank can, and a chargeback opened before you
        contact us may result in the account being suspended while the dispute runs.
      </p>

      <h2>7. Statutory rights</h2>
      <p>
        Nothing here removes rights you have under the consumer law of your country. Where
        local law gives you a stronger right to cancel or be refunded, that right applies.
      </p>

      <h2>8. Contact</h2>
      <p>
        <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a> for
        anything about a charge, a renewal, or a refund.
      </p>
    </LegalPage>
  );
}
