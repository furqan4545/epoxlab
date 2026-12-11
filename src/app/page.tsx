import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";
import Link from "next/link";
import {
  COMPANY,
  LIVE_CLIENTS,
  LIVE_PRODUCTS,
  PRINCIPLES,
  UPCOMING_PRODUCTS,
  countWord,
  type Client,
} from "@/lib/company";
import { Reveal } from "@/components/reveal";
import { Seam } from "@/components/seam";
import { Mark } from "@/components/logo";

/**
 * A client can be listed before its screenshot lands in /public. Checked at
 * build time, which works because this page is fully static: a dynamic render
 * on Vercel cannot see /public on disk and would hide every screenshot.
 */
function shotFor(client: Client) {
  const { shot } = client;
  return shot && existsSync(join(process.cwd(), "public", shot.src)) ? shot : undefined;
}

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

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-ink-600 px-3 py-1 text-xs text-mist-500">
      {children}
    </span>
  );
}

/** Not out yet. The accent as a hairline, never a fill. */
function StatusChip({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-volt-400/50 px-3 py-1 text-xs text-volt-300">
      {children}
    </span>
  );
}

/**
 * The last card stretches to fill its row: two columns from sm, three from lg.
 * Written out in full so Tailwind sees every class.
 */
function lastCardSpan(count: number) {
  const sm = count % 2 === 1 ? "sm:col-span-2" : "";
  const lg = ["lg:col-span-1", "lg:col-span-3", "lg:col-span-2"][count % 3];
  return `${sm} ${lg}`;
}

const upcomingNote =
  UPCOMING_PRODUCTS.length > 0
    ? ` ${countWord(UPCOMING_PRODUCTS.length).replace(/^./, (c) => c.toUpperCase())} ${
        UPCOMING_PRODUCTS.length === 1 ? "is" : "are"
      } still on the way.`
    : "";

function ArrowUpRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <path
        d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ClientCase({ client, index }: { client: Client; index: number }) {
  const shot = shotFor(client);

  return (
    <Reveal as="article">
      <div className="grid gap-6 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <p className="label tabular-nums">
            {String(index + 1).padStart(2, "0")} · {client.kind}
          </p>
          <h3 className="font-display mt-4 text-4xl text-paper-50 md:text-5xl">{client.name}</h3>
        </div>
        <div className="md:col-span-7 md:pt-7">
          <p className="max-w-xl text-lg leading-relaxed text-mist-400">{client.built}</p>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {client.tags.map((tag) => (
              <Chip key={tag}>{tag}</Chip>
            ))}
            {client.url ? (
              <a
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group ml-auto inline-flex items-center gap-1.5 text-sm text-paper-50 transition-colors duration-300 hover:text-volt-300"
              >
                <span className="link-underline">Visit {client.domain}</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            ) : null}
          </div>
        </div>
      </div>

      {shot ? (
        <figure className="mt-10 overflow-hidden rounded-2xl border border-ink-600/80 bg-ink-850 shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
          <div className="flex items-center gap-1.5 border-b border-ink-700/70 px-4 py-3" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
            <span className="h-2.5 w-2.5 rounded-full bg-ink-600" />
          </div>
          <Image
            src={shot.src}
            alt={shot.alt}
            width={shot.width}
            height={shot.height}
            sizes="(min-width: 1152px) 1104px, 100vw"
            quality={90}
            className="h-auto w-full"
          />
        </figure>
      ) : null}
    </Reveal>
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
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-volt-400" />
              {COMPANY.name} · Software studio
            </p>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="font-display mt-8 max-w-4xl text-[2.75rem] leading-[1.02] text-paper-50 sm:text-6xl md:text-[4.5rem]">
              We make <span className="text-volt-300">beautiful</span> software for
              companies.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-9 max-w-xl text-lg leading-relaxed text-mist-400">
              Tell us what&rsquo;s slowing your business down. We&rsquo;ll build the software
              that fixes it, and make it look great.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-11 flex flex-wrap items-center gap-3">
              <Link
                href="#work"
                className="group inline-flex items-center gap-2 rounded-full bg-paper-50 px-6 py-3 text-sm font-medium text-ink-950 transition-all duration-300 hover:bg-volt-300"
              >
                See our work
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-ink-600 px-6 py-3 text-sm text-paper-50 transition-all duration-300 hover:border-volt-400 hover:text-volt-300"
              >
                Start a project
              </Link>
            </div>
          </Reveal>

          <Reveal delay={320}>
            <div className="mt-20 flex flex-wrap items-baseline gap-x-12 gap-y-4 border-t border-ink-700/70 pt-8">
              <p className="label basis-full sm:basis-auto">Trusted by</p>
              {LIVE_CLIENTS.map((c) =>
                c.url ? (
                  <a
                    key={c.slug}
                    href={c.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-display text-2xl text-paper-50/80 transition-colors duration-300 hover:text-volt-300"
                  >
                    {c.name}
                  </a>
                ) : (
                  <span key={c.slug} className="font-display text-2xl text-paper-50/80">
                    {c.name}
                  </span>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* What we do                                                          */}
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
                Most business software is ugly and hard to use. Ours isn&rsquo;t.
              </p>
            </Reveal>
            <Reveal delay={120}>
              <p className="mt-8 max-w-2xl text-lg leading-relaxed text-mist-400">
                We build CRMs, dashboards, web apps, Mac apps and phone apps for companies. We design
                them, build them and keep them running. Your team just uses them.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Work                                                                */}
      {/* ------------------------------------------------------------------ */}
      <section id="work" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16 md:py-20">
        <Seam />
        <Reveal className="flex flex-wrap items-end justify-between gap-4 pt-14">
          <div>
            <p className="label">Our work</p>
            <h2 className="font-display mt-4 text-4xl text-paper-50 md:text-5xl">
              Software real teams use every day
            </h2>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-mist-500">
            Real screenshots. Private details are blurred or swapped for sample data.
          </p>
        </Reveal>

        <div className="mt-16 space-y-24 md:space-y-32">
          {LIVE_CLIENTS.map((c, i) => (
            <ClientCase key={c.slug} client={c} index={i} />
          ))}
        </div>

        <Reveal className="mt-28 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label">More we&rsquo;ve built</p>
            <h3 className="font-display mt-4 text-3xl text-paper-50 md:text-4xl">Apps we made</h3>
          </div>
          <p className="max-w-xs text-sm leading-relaxed text-mist-500">
            Each one has its own website.{upcomingNote}
          </p>
        </Reveal>

        <ul className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-ink-700/70 sm:grid-cols-2 lg:grid-cols-3">
          {LIVE_PRODUCTS.map((p, i) => (
            <Reveal
              as="li"
              key={p.slug}
              delay={(i % 3) * 70}
              className={`bg-ink-900 ${i === LIVE_PRODUCTS.length - 1 ? lastCardSpan(LIVE_PRODUCTS.length) : ""}`}
            >
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col justify-between gap-8 p-8 transition-colors duration-500 hover:bg-ink-850 md:p-10"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-display text-2xl text-paper-50 transition-colors duration-300 group-hover:text-volt-300 md:text-3xl">
                      {p.name}
                    </h4>
                    <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-ink-600 text-paper-50 transition-all duration-500 ease-out group-hover:border-volt-400 group-hover:bg-volt-400 group-hover:text-ink-950">
                      <ArrowUpRight />
                      <span className="sr-only">Visit {p.domain}</span>
                    </span>
                  </div>
                  <p className="mt-3 leading-relaxed text-mist-400">{p.tagline}</p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {p.status !== "Live" ? <StatusChip>{p.status}</StatusChip> : null}
                  {[p.delivery, p.billing].map((chip) => (
                    <Chip key={chip}>{chip}</Chip>
                  ))}
                  <span className="ml-auto font-mono text-xs text-mist-500">{p.domain}</span>
                </div>
              </a>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* Disclaimer                                                          */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto max-w-6xl px-6 py-10 md:py-14">
        <Reveal className="rounded-3xl border border-dashed border-volt-400/40 bg-volt-400/[0.03] px-8 py-12 md:px-14 md:py-16">
          <p className="label">Disclaimer</p>
          <p className="font-display mt-5 max-w-3xl text-[2rem] leading-[1.08] text-paper-50 md:text-5xl">
            You might end up paying a lot more in taxes.
          </p>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-mist-400">
            That&rsquo;s what happens when your revenue doubles. Sorry, not sorry.
          </p>
        </Reveal>
      </section>

      {/* ------------------------------------------------------------------ */}
      {/* How we work                                                         */}
      {/* ------------------------------------------------------------------ */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <Seam />
        <Reveal className="pt-14">
          <p className="label">How we work</p>
          <h2 className="font-display mt-4 max-w-2xl text-4xl text-paper-50 md:text-5xl">
            Four simple rules
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl bg-ink-700/70 sm:grid-cols-2">
          {PRINCIPLES.map((p, i) => (
            <Reveal key={p.n} delay={i * 70} className="bg-ink-900 p-8 md:p-10">
              <span className="label text-volt-400/80">{p.n}</span>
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
              Got something to build?
            </h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist-400">
              Tell us what you need. We read every email ourselves.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-paper-50 px-6 py-3 text-sm font-medium text-ink-950 transition-all duration-300 hover:bg-volt-300"
              >
                Start a project
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  &rarr;
                </span>
              </Link>
              <a
                href={`mailto:${COMPANY.email}`}
                className="rounded-full border border-ink-600 px-6 py-3 text-sm text-paper-50 transition-all duration-300 hover:border-volt-400 hover:text-volt-300"
              >
                {COMPANY.email}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
