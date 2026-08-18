import Link from "next/link";
import { COMPANY, LIVE_PRODUCTS } from "@/lib/company";
import { Mark, Wordmark } from "./logo";

const LEGAL = [
  { href: "/legal/terms", label: "Terms of service" },
  { href: "/legal/privacy", label: "Privacy policy" },
  { href: "/legal/refunds", label: "Refunds and cancellation" },
];

export function SiteFooter() {
  const { address } = COMPANY;

  return (
    <footer className="border-t border-ink-700/70 bg-ink-900">
      <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Identity */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2.5 text-paper-50">
              <Mark className="h-7 w-7" />
              <Wordmark className="text-[1.0625rem]" />
            </div>
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-mist-500">
              {COMPANY.mission}
            </p>

            <address className="mt-7 not-italic">
              <p className="label mb-2">Registered office</p>
              <p className="text-sm leading-relaxed text-mist-400">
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
              </p>
            </address>
          </div>

          {/* Products */}
          <div className="md:col-span-3">
            <p className="label mb-4">Products</p>
            <ul className="space-y-2.5">
              {LIVE_PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <a
                    href={p.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline text-sm text-mist-400 transition-colors hover:text-paper-50"
                  >
                    {p.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <p className="label mb-4">Company</p>
            <ul className="space-y-2.5">
              <li>
                <Link href="/about" className="link-underline text-sm text-mist-400 transition-colors hover:text-paper-50">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="link-underline text-sm text-mist-400 transition-colors hover:text-paper-50">
                  Contact
                </Link>
              </li>
              {LEGAL.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="link-underline text-sm text-mist-400 transition-colors hover:text-paper-50">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-2">
            <p className="label mb-4">Get in touch</p>
            <ul className="space-y-2.5">
              <li>
                <a href={`mailto:${COMPANY.emails.general}`} className="link-underline text-sm text-mist-400 transition-colors hover:text-paper-50">
                  {COMPANY.emails.general}
                </a>
              </li>
              <li>
                <a href={`mailto:${COMPANY.emails.support}`} className="link-underline text-sm text-mist-400 transition-colors hover:text-paper-50">
                  {COMPANY.emails.support}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink-700/70 pt-7 text-xs text-mist-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {COMPANY.founded}
            {new Date().getFullYear() > Number(COMPANY.founded)
              ? `–${new Date().getFullYear()}`
              : ""}{" "}
            {COMPANY.legalName}. All rights reserved.
          </p>
          <p className="font-mono tracking-wide">{COMPANY.domain}</p>
        </div>
      </div>
    </footer>
  );
}
