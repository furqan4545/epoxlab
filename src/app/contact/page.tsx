import type { Metadata } from "next";
import { COMPANY, LIVE_PRODUCTS } from "@/lib/company";
import { Reveal } from "@/components/reveal";
import { Seam } from "@/components/seam";

export const metadata: Metadata = {
  title: "Contact",
  description: `How to reach ${COMPANY.legalName}: support, billing, privacy, and general enquiries.`,
};

const INCLUDE = [
  {
    title: "A new project",
    body: "What your company does, what is slowing you down, and when you need it fixed. A few lines is plenty.",
    wide: true,
  },
  {
    title: "Account and billing",
    body: "The email address on the account, the product name, and the date of the charge. That is everything we need to find you and fix it.",
  },
  {
    title: "Something is broken",
    body: "What you were doing, what happened instead, and roughly when. A screenshot helps more than a description.",
  },
  {
    title: "Privacy and data",
    body: "Say which right you are exercising, access, correction, or deletion, and we will confirm within 30 days.",
  },
  {
    title: "Legal, press, partnerships",
    body: "Contractual notices, intellectual property claims, and anything commercial. Same address, it reaches the founder.",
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
              Want something built, or need help with one of our apps? Send us an email.
              A real person reads every message and writes back.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-14 md:py-20">
        <Seam />
        <Reveal className="mt-14 rounded-2xl border border-ink-700/70 bg-ink-900 px-8 py-12 text-center md:py-16">
          <p className="label">One address, for everything</p>
          <a
            href={`mailto:${COMPANY.email}`}
            className="font-display mt-5 inline-block text-3xl text-paper-50 transition-colors hover:text-volt-300 md:text-5xl"
          >
            {COMPANY.email}
          </a>
          <p className="mx-auto mt-6 max-w-md leading-relaxed text-mist-400">
            New projects, support, billing, privacy and press all go to the same inbox,
            and the founder reads it.
          </p>
        </Reveal>

        <Reveal className="mt-16">
          <p className="label">What to include</p>
        </Reveal>
        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl bg-ink-700/70 sm:grid-cols-2">
          {INCLUDE.map((r, i) => (
            <Reveal
              key={r.title}
              delay={i * 60}
              className={`bg-ink-900 p-8 ${r.wide ? "sm:col-span-2" : ""}`}
            >
              <h2 className="font-display text-xl text-paper-50">{r.title}</h2>
              <p className="mt-3 leading-relaxed text-mist-400">{r.body}</p>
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
                    href={p.support ? `mailto:${p.support}` : p.url}
                    {...(p.support ? {} : { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-center justify-between gap-4 bg-ink-900 px-5 py-4 transition-colors hover:bg-ink-850"
                  >
                    <span className="text-paper-50 transition-colors group-hover:text-volt-300">
                      {p.name}
                    </span>
                    <span className="font-mono text-xs text-mist-500">{p.support ?? p.domain}</span>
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
              Written notices under any of our terms should be sent to the address above as
              well as by email.
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
