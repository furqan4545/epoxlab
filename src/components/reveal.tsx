"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Fades content up as it enters the viewport.
 *
 * Deliberately not a library: one observer, one class toggle. If JS never runs
 * the content is still in the DOM, and prefers-reduced-motion disables the
 * transition in CSS rather than here.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article" | "header";
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show on entry, but also when the element is already ABOVE the
        // viewport: deep links and restored scroll positions land past it,
        // and it would otherwise stay invisible forever.
        const scrolledPast = entry.boundingClientRect.top < 0;
        if (entry.isIntersecting || scrolledPast) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      // @ts-expect-error polymorphic ref, narrowed by the union above
      ref={ref}
      data-shown={shown}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal ${className}`}
    >
      {children}
    </Tag>
  );
}
