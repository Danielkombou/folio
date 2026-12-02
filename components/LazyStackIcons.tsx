"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import type { StackItem } from "@/lib/data";

// The animated grid pulls in framer-motion (~40 KB gzip). It sits below the
// fold, so load it only when the section is about to scroll into view and keep
// it out of the critical JS that gates first paint and LCP.
const StackIcons = dynamic(() => import("./StackIcons").then((m) => m.StackIcons), {
  ssr: false,
});

export function LazyStackIcons({ items }: { items: StackItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [load, setLoad] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setLoad(true);
          io.disconnect();
        }
      },
      { rootMargin: "400px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    // Reserve the grid's height so loading it in never shifts the page.
    <div ref={ref} className="min-h-52">
      {load ? (
        <StackIcons items={items} />
      ) : (
        <ul className="sr-only" aria-label="Tech stack">
          {items.map((item) => (
            <li key={item.name}>{item.name}</li>
          ))}
        </ul>
      )}
    </div>
  );
}
