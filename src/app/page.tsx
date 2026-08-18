import Link from "next/link";
import { COMPANY, LIVE_PRODUCTS, PRINCIPLES, PRODUCTS } from "@/lib/company";
import { Reveal } from "@/components/reveal";
import { Seam } from "@/components/seam";
import { Mark } from "@/components/logo";

const liveCount = LIVE_PRODUCTS.length;
const buildingCount = PRODUCTS.length - liveCount;

/** Oversized mark bleeding off the right edge of the closing card. */
function ClosingMark() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-16 top-1/2 hidden -translate-y-1/2 text-ink-800 lg:block"
    >
      <Mark className="h-72 w-72" />
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* ------------------------------------------------------------------ */}
      {/* Hero                                                                */}
      {/* ------------------------------------------------------------------ */}
      <section className="relative overflow-hidden pt-32 pb-24 md:pt-44 md:pb-32">
        <div className="grid-field absolute inset-0 -z-10" aria-hidden="true" />
        <div className="bloom absolute inset-x-0 -top-40 h-[520px] -z-10" aria-hidden="true" />

        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="label flex items-center gap-3">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-resin-400" />
              {COMPANY.legalName} · Independent studio
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display mt-8 max-w-4xl text-[2.75rem] leading-[1.02] text-paper-50 sm:text-6xl md:text-[4.5rem]">
              The first one is craft.
              <br />
              The next hundred
              <br className="hidden sm:block" />{" "}
              <span className="text-resin-300">should be software.</span>
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-9 max-w-xl text-lg leading-relaxed text-mist-400">
              We build tools that turn one good piece of work into a hundred. One video
              becomes twenty. One calendar posts for a month. One recording ships looking
              edited.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-11 flex flex-wrap items-center gap-3">
              <Link
                href="#portfolio"
                className="group inline-flex items-center gap-2 rounded-full bg-paper-50 px-6 py-3 text-sm font-medium text-ink-950 transition-all duration-300 hover:bg-resin-300"
              >
                See the portfolio
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-ink-600 px-6 py-3 text-sm text-paper-50 transition-all duration-300 hover:border-resin-400 hover:text-resin-300"
              >
                Get in touch
              </Link>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <dl className="mt-20 flex flex-wrap gap-x-14 gap-y-6 border-t border-ink-700/70 pt-8">
              {[
                { k: "Products live", v: String(liveCount).padStart(2, "0") },
                { k: "In development", v: String(buildingCount).padStart(2, "0") },
                { k: "Founded", v: COMPANY.founded },
                { k: "Billing", v: "Monthly, self serve" },
              ].map((s) => (
                <div key={s.k}>
                  <dt className="label">{s.k}</dt>
                  <dd className="font-display mt-1.5 text-2xl text-paper-50">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Thesis                                                              */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Seam />
        <div className="grid gap-10 pt-14 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4">
            <p className="label">What we do</p>
          </Reveal>
          <div className="md:col-span-8">
            <Reveal delay={60}>
              <p className="font-display text-[1.75rem] leading-[1.25] text-paper-50 md:text-[2.25rem]">
                Every product here started as a job somebody was doing by hand, badly,
                because the tool for it did not exist.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-2xl leading-relaxed text-mist-400">
                {COMPANY.descriptionLong}
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Portfolio                                                           */}
      {/* ------------------------------------------------------------------ */}
      <section id="portfolio" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16 md:py-20">
        <Seam />
        <Reveal className="flex flex-wrap items-end justify-between gap-4 pt-14">
          <div>
            <p className="label">Portfolio</p>
            <h2 className="font-display mt-4 text-4xl text-paper-50 md:text-5xl">
              What we build and sell
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-mist-500">
            Each product is sold on its own site, on its own subscription, to its own
            customers.
          </p>
        </Reveal>

        <ul className="mt-16">
          {LIVE_PRODUCTS.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={i * 70}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block border-t border-ink-700/70 py-10 transition-colors duration-500 hover:border-resin-400/50 md:py-12"
              >
                {/* amber wash on hover */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-full origin-top scale-y-0 bg-linear-to-b from-resin-400/[0.06] to-transparent transition-transform duration-500 ease-out group-hover:scale-y-100"
                />

                <div className="relative grid gap-6 md:grid-cols-12 md:gap-10">
                  <div className="flex items-start gap-5 md:col-span-4">
                    <span className="label pt-2.5 tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-3xl text-paper-50 transition-colors duration-300 group-hover:text-resin-300 md:text-[2.125rem]">
                        {p.name}
                      </h3>
                      <p className="mt-2 text-sm text-mist-500">{p.tagline}</p>
                    </div>
                  </div>

                  <div className="md:col-span-6">
                    <p className="max-w-xl leading-relaxed text-mist-400">{p.description}</p>
                    <div className="mt-6 flex flex-wrap gap-2">
                      {[p.category, p.delivery, p.billing].map((chip) => (
                        <span
                          key={chip}
                          className="rounded-full border border-ink-600 px-3 py-1 text-xs text-mist-500"
                        >
                          {chip}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 md:col-span-2 md:flex-col md:items-end md:justify-start md:gap-4">
                    <span className="font-mono text-xs text-mist-500 transition-colors duration-300 group-hover:text-resin-300/80">
                      {p.domain}
                    </span>
                    <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink-600 text-paper-50 transition-all duration-500 ease-out group-hover:border-resin-400 group-hover:bg-resin-400 group-hover:text-ink-950">
                      <svg viewBox="0 0 16 16" className="h-4 w-4" fill="none" aria-hidden="true">
                        <path
                          d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span className="sr-only">Visit {p.domain}</span>
                    </span>
                  </div>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
        <div className="border-t border-ink-700/70" />
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Principles                                                          */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Seam />
        <Reveal className="pt-14">
          <p className="label">How we build</p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl text-paper-50 md:text-5xl">
            Four rules that have not changed
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-ink-700/70 sm:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 70} className="bg-ink-900 p-8 md:p-10">
              <span className="label text-resin-400/80">{p.n}</span>
              <h3 className="font-display mt-4 text-2xl text-paper-50">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-mist-400">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Closing                                                             */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto max-w-6xl px-6 pb-28 md:pb-36">
        <Reveal className="relative overflow-hidden rounded-3xl border border-ink-700/70 bg-ink-900 px-8 py-16 md:px-16 md:py-20">
          <div className="bloom absolute inset-x-0 -top-24 h-72" aria-hidden="true" />
          <ClosingMark />
          <div className="relative">
            <h2 className="font-display max-w-2xl text-4xl leading-[1.06] text-paper-50 md:text-5xl">
              Using one of our tools, or thinking about building with us?
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-mist-400">
              Support questions go to the product you are using. Everything else, including
              partnerships and press, comes to the studio directly.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-paper-50 px-6 py-3 text-sm font-medium text-ink-950 transition-all duration-300 hover:bg-resin-300"
              >
                Contact the studio
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </Link>
              <a
                href={`mailto:${COMPANY.emails.general}`}
                className="rounded-full border border-ink-600 px-6 py-3 text-sm text-paper-50 transition-all duration-300 hover:border-resin-400 hover:text-resin-300"
              >
                {COMPANY.emails.general}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
