import type { Metadata } from "next";
import Link from "next/link";
import { COMPANY, LIVE_PRODUCTS, PRINCIPLES } from "@/lib/company";
import { Reveal } from "@/components/reveal";
import { Seam } from "@/components/seam";

export const metadata: Metadata = {
  title: "About",
  description: COMPANY.descriptionLong,
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-20 md:pt-44">
        <div className="bloom absolute inset-x-0 -top-40 h-[420px] -z-10" aria-hidden="true" />
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <p className="label">About</p>
            <h1 className="font-display mt-7 max-w-3xl text-[2.75rem] leading-[1.04] text-paper-50 sm:text-6xl">
              Four products. One small team.
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist-400">
              {COMPANY.legalName} is the studio that builds {LIVE_PRODUCTS.length} software
              products. We do not raise, we do not flip, and we do not build anything we
              would not use on our own work the same week.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Seam />
        <div className="grid gap-10 pt-14 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4">
            <p className="label">The company</p>
          </Reveal>
          <div className="space-y-6 leading-relaxed text-mist-400 md:col-span-8">
            <Reveal delay={60}>
              <p className="font-display text-[1.75rem] leading-[1.25] text-paper-50 md:text-[2rem]">
                Epoxy is two parts that are useless alone and permanent together.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p>
                That is roughly the bet. On one side, generation models that can do a
                startling amount and almost nothing reliably. On the other, the unglamorous
                machinery that makes output arrive on time, on brand, and on someone&rsquo;s
                calendar. Neither is a product. Bonded, they are.
              </p>
              <p>
                So every tool in the portfolio owns its own hard part. The render workers,
                the schedulers, the generation engines and the billing spines are ours,
                which is why the products can be priced on what they actually cost to run
                rather than on what a vendor charges us this quarter.
              </p>
              <p>
                Customers subscribe on each product&rsquo;s own site and are billed monthly
                by card. Everything is self serve, month to month, and cancellable from the
                customer&rsquo;s own billing page without an email to us.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Seam />
        <Reveal className="pt-14">
          <p className="label">Operating principles</p>
        </Reveal>
        <div className="mt-12 space-y-px overflow-hidden rounded-2xl bg-ink-700/70">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 60} className="grid gap-4 bg-ink-900 p-8 md:grid-cols-12 md:gap-10 md:p-10">
              <div className="md:col-span-4">
                <span className="label text-volt-400/80">{p.n}</span>
                <h2 className="font-display mt-3 text-2xl text-paper-50">{p.title}</h2>
              </div>
              <p className="leading-relaxed text-mist-400 md:col-span-8">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-28">
        <Reveal className="rounded-3xl border border-ink-700/70 bg-ink-900 px-8 py-14 md:px-14">
          <h2 className="font-display max-w-xl text-3xl leading-tight text-paper-50 md:text-4xl">
            The products are the argument.
          </h2>
          <Link
            href="/#portfolio"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-paper-50 px-6 py-3 text-sm font-medium text-ink-950 transition-all duration-300 hover:bg-volt-300"
          >
            See the portfolio
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">&rarr;</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
