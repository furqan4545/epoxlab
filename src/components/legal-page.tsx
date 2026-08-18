import { Seam } from "./seam";

/**
 * Shared shell for the legal pages. Narrow measure, generous leading, and a
 * visible "last updated" date, which is the first thing a reviewer looks for.
 */
export function LegalPage({
  title,
  updated,
  summary,
  children,
}: {
  title: string;
  updated: string;
  summary: string;
  children: React.ReactNode;
}) {
  return (
    <article className="mx-auto max-w-3xl px-6 pt-32 pb-28 md:pt-40">
      <p className="label">Legal</p>
      <h1 className="font-display mt-5 text-4xl text-paper-50 md:text-5xl">{title}</h1>
      <p className="mt-5 leading-relaxed text-mist-400">{summary}</p>
      <p className="label mt-7">Last updated {updated}</p>
      <Seam className="mt-10" />

      <div
        className="mt-12 space-y-8 leading-relaxed text-mist-400
          [&_a]:text-resin-300 [&_a]:underline [&_a]:underline-offset-4 hover:[&_a]:text-resin-200
          [&_h2]:font-display [&_h2]:mt-14 [&_h2]:text-2xl [&_h2]:text-paper-50 [&_h2]:first:mt-0
          [&_h3]:mt-8 [&_h3]:text-base [&_h3]:font-semibold [&_h3]:text-paper-100
          [&_li]:pl-1 [&_p+p]:mt-4
          [&_strong]:font-medium [&_strong]:text-paper-100
          [&_ul]:list-disc [&_ul]:space-y-2.5 [&_ul]:pl-5 [&_ul]:marker:text-ink-500"
      >
        {children}
      </div>
    </article>
  );
}
