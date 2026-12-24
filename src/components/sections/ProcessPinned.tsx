"use client";

import { useEffect, useRef, useState } from "react";
import { CircleCheck, Code2, LifeBuoy, MessagesSquare, PenTool, Rocket, ShieldCheck, type LucideIcon } from "lucide-react";
import { useLenis } from "@/components/layout/MotionProvider";
import { cardStyle, progressState } from "@/components/sections/deckMotion";
import type { Step } from "@/data/services";

type Props = { steps: Step[]; title: string; lede: string };

/** One icon per step of the build process, in order. */
const ICONS: LucideIcon[] = [MessagesSquare, PenTool, Code2, ShieldCheck, Rocket, LifeBuoy];

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Home process as a stacked deck. On desktop with motion the section pins:
 * the six cards share one spot, the next two peek out below, and scrolling
 * lifts the top card away while the next comes forward (GSAP ScrollTrigger,
 * loaded only here), settling card by card. A step index beside it lights a
 * dot as the line reaches each step. Phones and tablets get a sticky pile
 * (CSS only); reduced motion and no-JS get a plain list.
 */
export default function ProcessPinned({ steps, title, lede }: Props) {
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLOListElement>(null);
  const fillRef = useRef<HTMLElement>(null);
  const rowsRef = useRef<HTMLLIElement[]>([]);
  const [pinned, setPinned] = useState(false);
  const total = pad(steps.length);
  // Snapping goes through Lenis when it is running; a ref lets the scroll code see it once it loads.
  const lenis = useLenis();
  const lenisRef = useRef(lenis);
  useEffect(() => {
    lenisRef.current = lenis;
  }, [lenis]);

  useEffect(() => {
    const section = sectionRef.current;
    const deck = deckRef.current;
    const fill = fillRef.current;
    if (!section || !deck || !fill) return;

    const wide = window.matchMedia("(min-width: 901px)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let revert: (() => void) | undefined;
    let cancelled = false;
    let run = 0; // bumps on every setup, so a slow GSAP import can't finish an outdated one
    const cards = Array.from(deck.children) as HTMLElement[];
    const rows = rowsRef.current;
    const n = cards.length - 1;

    const clearStyles = () =>
      cards.forEach((c) => {
        c.style.transform = "";
        c.style.opacity = "";
        c.style.removeProperty("--dim");
        c.style.removeProperty("--words");
        c.classList.remove("on", "gone");
      });

    /**
     * p is 0..1 through the pinned range (from the scrubbed tween, so the deck
     * never runs ahead of the smoothing). The top card is d = 0; cards with
     * d < 0 are lifting away; d > 0 wait below, smaller and dimmer.
     */
    const setProgress = (p: number) => {
      p = Math.min(1, Math.max(0, p));
      const pos = p * n;
      const prog = progressState(pos, n);
      fill.style.transform = `scaleY(${prog.fill.toFixed(4)})`;
      rows.forEach((r, i) => {
        r.classList.toggle("cur", i === prog.active);
        r.firstElementChild?.classList.toggle("on", i < prog.dotsOn);
      });
      cards.forEach((c, i) => {
        const d = i - pos;
        const s = cardStyle(d);
        c.classList.toggle("on", i === prog.active);
        c.classList.toggle("gone", d <= -0.5);
        c.style.transform = s.transform;
        c.style.opacity = s.opacity.toFixed(3);
        c.style.setProperty("--words", s.words.toFixed(3));
        c.style.setProperty("--dim", s.dim.toFixed(3));
      });
    };

    const setup = async () => {
      const mine = ++run;
      revert?.();
      revert = undefined;
      clearStyles();

      if (!wide.matches || reduce.matches) {
        setPinned(false);
        section.classList.remove("gsap");
        return;
      }

      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled || mine !== run) return;
      gsap.registerPlugin(ScrollTrigger);
      section.classList.add("gsap");
      setPinned(true);

      let snapTimer: number | undefined;
      let st: ScrollTrigger | undefined;
      /**
       * Once scrolling rests, settle on a card in the direction of travel:
       * past 10% of a step moves on, less returns. Declared before the tween
       * because ScrollTrigger may fire onUpdate while it is created.
       */
      const snapToCard = () => {
        if (!st || st.progress <= 0 || st.progress >= 1) return;
        const pos = st.progress * n;
        const base = Math.floor(pos + 1e-6);
        const frac = pos - base;
        if (frac < 0.002) return;
        const target = st.direction > 0 ? (frac > 0.1 ? base + 1 : base) : frac < 0.9 ? base : base + 1;
        const y = st.start + (target / n) * (st.end - st.start);
        if (Math.abs(y - window.scrollY) < 2) return;
        if (lenisRef.current) lenisRef.current.scrollTo(y, { duration: 0.6 });
        else window.scrollTo({ top: y, behavior: "smooth" });
      };
      const proxy = { p: 0 };
      const ctx = gsap.context(() => {
        const tween = gsap.to(proxy, {
          p: 1,
          ease: "none",
          onUpdate: () => setProgress(proxy.p),
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => "+=" + Math.round(n * window.innerHeight * 0.7),
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: () => {
              window.clearTimeout(snapTimer);
              snapTimer = window.setTimeout(() => snapToCard(), 140);
            },
          },
        });
        st = tween.scrollTrigger;
        setProgress(proxy.p);
      }, section);
      revert = () => {
        window.clearTimeout(snapTimer);
        ctx.revert();
      };
      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    void setup();
    // Rebuild when crossing the 900px breakpoint or when the motion setting changes.
    const onChange = () => void setup();
    wide.addEventListener("change", onChange);
    reduce.addEventListener("change", onChange);
    return () => {
      cancelled = true;
      wide.removeEventListener("change", onChange);
      reduce.removeEventListener("change", onChange);
      revert?.();
    };
  }, []);

  return (
    // The wrapper keeps GSAP's pin spacer inside a node React owns.
    <div>
      <section ref={sectionRef} className={`dark-band proc${pinned ? " gsap" : ""}`} aria-labelledby="h-proc">
        <div className="wrap proc-in">
          <div className="proc-head">
            <h2 id="h-proc">{title}</h2>
            <p>{lede}</p>
            {/* Step index: the line fills down and lights each step's dot as it arrives. */}
            <ol className="prog" aria-hidden="true">
              <i className="fill" ref={fillRef} />
              {steps.map((s, i) => (
                <li
                  key={s.title}
                  className={i === 0 ? "cur" : undefined}
                  ref={(el) => {
                    if (el) rowsRef.current[i] = el;
                  }}
                >
                  <span className={i === 0 ? "dot on" : "dot"} />
                  {s.title}
                </li>
              ))}
            </ol>
          </div>
          <ol className="deck" ref={deckRef}>
            {steps.map((s, i) => {
              const Icon = ICONS[i] ?? CircleCheck;
              return (
                <li key={s.title} className={i === 0 ? "deck-c on" : "deck-c"} style={{ "--i": i } as React.CSSProperties}>
                  <div className="dc-top" aria-hidden="true">
                    <span className="dc-n">
                      {pad(i + 1)}
                      <small> / {total}</small>
                    </span>
                    <span className="dc-ic">
                      <Icon />
                    </span>
                  </div>
                  <h3>
                    <span className="sr-only">Step {i + 1}: </span>
                    {s.title}
                  </h3>
                  <p>{s.text}</p>
                  {s.gets && (
                    <p className="dc-gets">
                      <CircleCheck aria-hidden="true" />
                      <span>
                        <b>You get:</b> {s.gets}
                      </span>
                    </p>
                  )}
                </li>
              );
            })}
          </ol>
        </div>
      </section>
    </div>
  );
}
