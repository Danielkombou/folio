"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle scroll reveal (220ms fade + 8px rise).
 *
 * - Server HTML is fully visible, so there is no opacity-0 wait and it works
 *   without JavaScript.
 * - On mount, only blocks that start below the fold are hidden, and they are
 *   revealed once they near the viewport. Above-the-fold content is never
 *   touched, so it paints instantly (good for LCP).
 * - prefers-reduced-motion: handled in CSS (globals.css) and here by skipping
 *   the observer entirely.
 */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight) return;

    el.classList.add("reveal-pending");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.remove("reveal-pending");
        el.classList.add("reveal-in");
        io.disconnect();
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={delay ? ({ "--reveal-delay": `${Math.min(delay, 0.2) * 1000}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
