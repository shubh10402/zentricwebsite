"use client";

import { useEffect, useRef, useState } from "react";

type Tag = "span" | "strong" | "td";

/** Digits grouped in threes, the same on the server and in every browser. */
const group = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

/**
 * A number drawn through data-t (so it is not page text) that counts from
 * `from` to `to` the first time it is on screen: ease-out over `ms`, after
 * `delay`. Reduced motion, and no scripts, show the final value.
 */
export default function CountUp({
  as: El = "span",
  from = 0,
  to,
  prefix = "",
  suffix = "",
  ms = 1400,
  delay = 150,
  className,
}: {
  as?: Tag;
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  ms?: number;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const final = `${prefix}${group(to)}${suffix}`;
  const [text, setText] = useState(final);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    let timer = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setOn(true);
        return;
      }
      setText(`${prefix}${group(from)}${suffix}`);
      setOn(true);
      timer = window.setTimeout(() => {
        const t0 = performance.now();
        const tick = (now: number) => {
          const t = Math.min(1, (now - t0) / ms);
          const eased = 1 - Math.pow(1 - t, 3);
          setText(`${prefix}${group(from + (to - from) * eased)}${suffix}`);
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }, delay);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
      cancelAnimationFrame(raf);
    };
  }, [from, to, prefix, suffix, ms, delay]);

  return (
    <El
      ref={ref as React.Ref<never>}
      className={className}
      data-t={text}
      data-cu={final}
      data-cu-on={on ? "" : undefined}
    />
  );
}
