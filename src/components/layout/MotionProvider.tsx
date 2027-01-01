"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import type Lenis from "lenis";

const LenisContext = createContext<Lenis | null>(null);

export const useLenis = () => useContext(LenisContext);

const prefersReduced = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Smooth-scrolls to an element: through Lenis when it runs, natively otherwise. */
export function useScrollTo() {
  const lenis = useLenis();
  return useCallback(
    (el: HTMLElement | null) => {
      if (!el) return;
      // Lenis reads scroll-padding-top from <html>, which already leaves room for the top bar.
      if (lenis) lenis.scrollTo(el);
      else el.scrollIntoView({ behavior: prefersReduced() ? "auto" : "smooth" });
    },
    [lenis],
  );
}

/**
 * Lenis smooth scrolling driven by the GSAP ticker, so pinned ScrollTrigger
 * sections stay in sync. Both libraries load after the page is idle and never
 * when the visitor prefers reduced motion, so they cost nothing on first paint.
 */
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const firstRender = useRef(true);

  useEffect(() => {
    if (prefersReduced()) return;
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    const start = async () => {
      const [{ default: LenisCtor }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const instance = new LenisCtor({ lerp: 0.1 });
      instance.on("scroll", ScrollTrigger.update);
      const tick = (time: number) => instance.raf(time * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
      setLenis(instance);
      cleanup = () => {
        gsap.ticker.remove(tick);
        instance.destroy();
      };
    };

    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const handle = idle(() => void start());
    return () => {
      cancelled = true;
      (window.cancelIdleCallback ?? window.clearTimeout)(handle as number);
      cleanup?.();
      setLenis(null);
    };
  }, []);

  // Kept in a ref so the navigation effect below runs on path changes only,
  // not again when Lenis finishes loading.
  const lenisRef = useRef<Lenis | null>(null);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  // On client-side navigation: jump to the top, refresh triggers, and move focus to the new H1.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    lenisRef.current?.scrollTo(0, { immediate: true, force: true });
    const raf = requestAnimationFrame(() => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => ScrollTrigger.refresh()).catch(() => {});
      const h1 = document.querySelector<HTMLElement>("main h1");
      if (h1) {
        h1.tabIndex = -1;
        h1.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname]);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}
