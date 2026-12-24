"use client";

import { useEffect, useRef } from "react";

/**
 * A list whose items rise into place as they come into view: items that
 * arrive together stagger 70 ms apart. The hidden start state is CSS gated on
 * html.js, so without scripts (and under reduced motion) the items are simply
 * there. A `data-stamp` element inside lands like a rubber stamp each time it
 * comes into view.
 */
export default function RiseList({ className, children }: { className: string; children: React.ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const items = Array.from(list.children) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .forEach((e, k) => {
            const el = e.target as HTMLElement;
            el.style.setProperty("--rise-d", `${k * 70}ms`);
            el.classList.add("risen");
            io.unobserve(el);
          });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    items.forEach((el) => io.observe(el));
    // Watched on its parent: the badge itself is scaled up before it lands.
    const stamps = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const el = e.target.querySelector("[data-stamp]");
          if (e.intersectionRatio >= 0.9) el?.classList.add("stamped");
          else if (!e.isIntersecting) el?.classList.remove("stamped");
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: [0, 0.9] },
    );
    list.querySelectorAll("[data-stamp]").forEach((el) => el.parentElement && stamps.observe(el.parentElement));
    return () => {
      io.disconnect();
      stamps.disconnect();
    };
  }, []);

  return (
    <ul ref={ref} className={`${className} rise`}>
      {children}
    </ul>
  );
}
