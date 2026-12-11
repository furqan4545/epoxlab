import type { Metadata } from "next";
import Link from "next/link";
import {
  COMPANY,
  FREE_PRODUCTS,
  FREE_TO_START_PRODUCTS,
  LIVE_PRODUCTS,
  PAID_PRODUCTS,
  PRINCIPLES,
  UPCOMING_PRODUCTS,
  countWord,
  listNames,
} from "@/lib/company";
import { Reveal } from "@/components/reveal";
import { Seam } from "@/components/seam";

const isAre = (n: number) => (n === 1 ? "is" : "are");
const paidCount = countWord(PAID_PRODUCTS.length);

/** How the apps are sold, one short sentence per group, built from company.ts. */
const productsSummary = [
  `We also built ${countWord(LIVE_PRODUCTS.length)} apps.`,
  PAID_PRODUCTS.length > 0 &&
    `${paidCount.charAt(0).toUpperCase() + paidCount.slice(1)} ${isAre(PAID_PRODUCTS.length)} sold on their own websites. You pay by card, and you can cancel a subscription any time from your own billing page.`,
  FREE_TO_START_PRODUCTS.length > 0 &&
    `${listNames(FREE_TO_START_PRODUCTS)} ${isAre(FREE_TO_START_PRODUCTS.length)} free to use, with optional paid extras.`,
  FREE_PRODUCTS.length > 0 &&
    `${listNames(FREE_PRODUCTS)} ${isAre(FREE_PRODUCTS.length)} free.`,
  UPCOMING_PRODUCTS.length > 0 &&
    `${listNames(UPCOMING_PRODUCTS)} ${UPCOMING_PRODUCTS.length === 1 ? "isn't" : "aren't"} out yet.`,
]
  .filter(Boolean)
  .join(" ");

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
              A small team that makes beautiful software.
            </h1>
          </Reveal>
          <Reveal delay={100}>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-mist-400">
              We&rsquo;re {COMPANY.name}. We build software for companies: CRMs,
              dashboards, web apps, Mac apps and phone apps. Then we keep it running.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Seam />
        <div className="grid gap-10 pt-14 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-4">
            <p className="label">The name</p>
          </Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-mist-400 md:col-span-8">
            <Reveal delay={60}>
              <p className="font-display text-[1.75rem] leading-[1.25] text-paper-50 md:text-[2rem]">
                Epoxy is two parts that turn rock solid once you mix them.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p>
                That&rsquo;s the idea. You know your business. We know software. Put the two
                together and you get something that holds.
              </p>
              <p>{productsSummary}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Seam />
        <Reveal className="pt-14">
          <p className="label">How we work</p>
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
            Don&rsquo;t take our word for it.
          </h2>
          <Link
            href="/#work"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-paper-50 px-6 py-3 text-sm font-medium text-ink-950 transition-all duration-300 hover:bg-volt-300"
          >
            See our work
            <span className="transition-transform duration-300 group-hover:translate-x-0.5">&rarr;</span>
          </Link>
        </Reveal>
      </section>
    </>
  );
}
