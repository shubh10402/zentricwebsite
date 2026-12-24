"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Adds the "ready" class once the element scrolls into view, which starts the
 * CSS animations inside a mock (code lines, chart line). Used for mocks shown
 * on their own, outside the homepage tabs.
 */
export default function ReadyOnView({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          requestAnimationFrame(() => requestAnimationFrame(() => setReady(true)));
          io.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className={`${className}${ready ? " ready" : ""}`}>
      {children}
    </div>
  );
}
