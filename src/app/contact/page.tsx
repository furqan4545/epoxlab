import type { Metadata } from "next";
import { COMPANY, LIVE_PRODUCTS } from "@/lib/company";
import { Reveal } from "@/components/reveal";
import { Seam } from "@/components/seam";

export const metadata: Metadata = {
  title: "Contact",
  description: `How to reach ${COMPANY.legalName}: support, billing, privacy, and general enquiries.`,
};

const ROUTES = [
  {
    label: "Product support and billing",
    email: COMPANY.emails.support,
    body: "Anything about your account, your subscription, a charge on your card, or a product that is misbehaving. Include the email address on the account so we can find it.",
  },
  {
    label: "Privacy and data requests",
    email: COMPANY.emails.privacy,
    body: "Access, correction, or deletion of your personal data, and anything else covered by the privacy policy.",
  },
  {
    label: "Legal notices",
    email: COMPANY.emails.legal,
    body: "Contractual notices, intellectual property claims, and law enforcement requests.",
  },
  {
    label: "Everything else",
    email: COMPANY.emails.general,
    body: "Partnerships, press, and questions that do not fit anywhere above.",
  },
];

export default function ContactPage() {
  const { address } = COMPANY;

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-16 md:pt-44">
        <div className="bloom absolute inset-x-0 -top-40 h-[420px] -z-10" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="label">Contact</p>
            <h1 className="font-display mt-7 max-w-2xl text-[2.75rem] leading-[1.04] text-paper-50 sm:text-6xl">
              Talk to a person.
            </h1>
            <p className="mt-8 max-w-lg text-lg leading-relaxed text-mist-400">
              We answer every message ourselves. Pick the address that matches what you
              need and you will skip a forwarding step.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <Seam />
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl bg-ink-700/70 sm:grid-cols-2">
          {ROUTES.map((r, i) => (
            <Reveal key={r.email} delay={i * 60} className="bg-ink-900 p-8 md:p-10">
              <p className="label">{r.label}</p>
              <a
                href={`mailto:${r.email}`}
                className="link-underline font-display mt-4 inline-block text-2xl text-paper-50 transition-colors hover:text-resin-300"
              >
                {r.email}
              </a>
              <p className="mt-4 leading-relaxed text-mist-400">{r.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <Seam />
        <div className="grid gap-12 pt-14 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-6">
            <p className="label">Support for a specific product</p>
            <p className="mt-4 leading-relaxed text-mist-400">
              Each product runs its own support desk, staffed by the people who built it.
              If your question is about one of these, start there.
            </p>
            <ul className="mt-8 space-y-px overflow-hidden rounded-xl bg-ink-700/70">
              {LIVE_PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 bg-ink-900 px-5 py-4 transition-colors hover:bg-ink-850"
                  >
                    <span className="text-paper-50 transition-colors group-hover:text-resin-300">
                      {p.name}
                    </span>
                    <span className="font-mono text-xs text-mist-500">{p.domain}</span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80} className="md:col-span-6">
            <p className="label">Registered office</p>
            <address className="mt-4 not-italic leading-relaxed text-mist-400">
              {COMPANY.legalName}
              <br />
              {address.line1}
              {address.line2 ? (
                <>
                  <br />
                  {address.line2}
                </>
              ) : null}
              <br />
              {address.city}, {address.region} {address.postal}
              <br />
              {address.country}
            </address>
            <p className="mt-8 leading-relaxed text-mist-500">
              Written notices under any of our terms should be sent to{" "}
              <a
                href={`mailto:${COMPANY.emails.legal}`}
                className="text-resin-300 underline underline-offset-4 hover:text-resin-200"
              >
                {COMPANY.emails.legal}
              </a>{" "}
              as well as the postal address above.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
