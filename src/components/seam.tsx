/**
 * Section divider. A hairline with one bright segment offset to the left,
 * echoing the overshooting middle layer in the mark.
 */
export function Seam({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-px w-full bg-ink-700/70 ${className}`} aria-hidden="true">
      <span className="absolute left-0 top-0 h-px w-24 bg-linear-to-r from-resin-400/80 to-transparent" />
    </div>
  );
}
