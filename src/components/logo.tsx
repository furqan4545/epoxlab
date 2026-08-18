import Link from "next/link";

/**
 * The Epoxlab mark: two tiles pressed together, the joint knocked out of both.
 *
 * Epoxy is two parts that are useless alone and permanent together. The mark is
 * two identical squares overlapped, with their shared area removed, so the seam
 * where they bonded is the only thing you actually see.
 *
 * One path, one colour, evenodd fill. Nothing to register in print, nothing to
 * simplify for embroidery, and it still resolves at a 16px favicon.
 */
const TILE_A =
  "M24 6 H44 A18 18 0 0 1 62 24 V44 A18 18 0 0 1 44 62 H24 A18 18 0 0 1 6 44 V24 A18 18 0 0 1 24 6 Z";
const TILE_B =
  "M56 38 H76 A18 18 0 0 1 94 56 V76 A18 18 0 0 1 76 94 H56 A18 18 0 0 1 38 76 V56 A18 18 0 0 1 56 38 Z";

/** The full mark geometry, exported so the icon and share card stay in sync. */
export const MARK_PATH = `${TILE_A} ${TILE_B}`;

export type MarkVariant = "bond" | "stack";

export function Mark({
  className = "h-8 w-8",
  variant = "bond",
}: {
  className?: string;
  /** "stack" merges the tiles into one solid form instead of cutting the joint. */
  variant?: MarkVariant;
}) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <path
        d={MARK_PATH}
        fill="currentColor"
        fillRule={variant === "bond" ? "evenodd" : "nonzero"}
      />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return <span className={`font-semibold tracking-[-0.03em] ${className}`}>Epoxlab</span>;
}

/** Mark plus wordmark, the standard lockup. */
export function Logo({
  className = "",
  markClass = "h-6 w-6",
  textClass = "text-[1.0625rem]",
}: {
  className?: string;
  markClass?: string;
  textClass?: string;
}) {
  return (
    <Link
      href="/"
      className={`group inline-flex items-center gap-2.5 text-paper-50 ${className}`}
      aria-label="Epoxlab home"
    >
      <Mark className={`${markClass} transition-colors duration-300 group-hover:text-resin-300`} />
      <Wordmark className={textClass} />
    </Link>
  );
}
