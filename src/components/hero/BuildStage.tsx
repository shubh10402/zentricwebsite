"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, ShoppingBag } from "lucide-react";
import { IoBatteryFull, IoCellular, IoWifi } from "react-icons/io5";
import { MdBakeryDining } from "react-icons/md";
import { PiGiftFill } from "react-icons/pi";

type Copy = {
  url: string;
  logo: string;
  headline: string;
  primary: string;
  secondary: string;
  cards: string[];
  phoneHeadline: string;
  phoneItem: string;
  phonePrice: string;
  phoneButton: string;
  toastTitle: string;
  toastText: string;
  /** Product cards show an "Add to cart" pill. */
  store?: boolean;
};

// Sample client (illustration only). The strings are drawn by CSS from data-t
// attributes, so they never become indexable page text.
type Variant = "site" | "store";

const VARIANTS: Record<Variant, Copy> = {
  site: {
    url: "crumbandco.in",
    logo: "Crumb & Co.",
    headline: "Fresh bakes, delivered every morning",
    primary: "Order now",
    secondary: "Menu",
    cards: ["Sourdough", "Croissants", "Custom cakes"],
    phoneHeadline: "Fresh bakes, every morning",
    phoneItem: "Butter croissant",
    phonePrice: "₹120",
    phoneButton: "Order now",
    toastTitle: "New order received",
    toastText: "2 sourdough loaves, 7:30 am",
  },
  store: {
    url: "crumbandco.in/shop",
    logo: "Crumb & Co.",
    headline: "Gift boxes, shipped across India",
    primary: "Shop now",
    secondary: "Gifts",
    cards: ["Sourdough", "Cookie tin", "Gift box"],
    phoneHeadline: "Gift boxes, shipped fast",
    phoneItem: "Festive box",
    phonePrice: "₹899",
    phoneButton: "Add to cart",
    toastTitle: "New order received",
    toastText: "1 gift box, paid online",
    store: true,
  },
};

const STEPS = ["Wireframe", "Design", "Live"];
/** Every stage (Wireframe, Design, Live) shows for the same time. */
const STAGE = 5000;
/** The finished site fades out over the last 300 ms; the next build starts at CYCLE. */
const CYCLE = 3 * STAGE;
const FADE_AT = CYCLE - 300;
/** Gap after a reset, so the empty frame renders before the build-in starts. */
const LEAD = 60;

/**
 * Signature hero visual: a browser and a phone build a client site from
 * wireframe to design to live, hold, then rebuild in a loop (alternating the
 * site and the store when `alternate` is set). Decorative (aria-hidden).
 * The loop runs only while on screen; Pause/Play controls it (WCAG 2.2.2).
 * Reduced motion shows the finished frame with no loop.
 */
export default function BuildStage({
  variant = "site",
  alternate = false,
}: {
  variant?: Variant;
  alternate?: boolean;
}) {
  const [current, setCurrent] = useState<Variant>(variant);
  const c = VARIANTS[current];
  const rootRef = useRef<HTMLDivElement>(null);
  const bwRef = useRef<HTMLDivElement>(null);
  const timers = useRef<number[]>([]);
  const playingRef = useRef(true);
  const [playing, setPlaying] = useState(true);
  // "ssr" until scripts run; then "anim" (loop with Pause) or "still" (reduced motion).
  const [mode, setMode] = useState<"ssr" | "anim" | "still">("ssr");
  const [phase, setPhase] = useState(0); // 0 hidden, 1 wireframe, 2 design, 3 live
  const [fading, setFading] = useState(false);
  const [cursor, setCursor] = useState<{ x: string; y: string } | null>(null);
  const [click, setClick] = useState(false);
  const [toast, setToast] = useState(false);

  const clear = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };

  const reset = () => {
    setPhase(0);
    setFading(false);
    setCursor(null);
    setClick(false);
    setToast(false);
  };

  /** Schedules the build cycle; its last timer starts the next one. State changes only happen in callbacks. */
  const run = useCallback(() => {
    clear();
    const at = (ms: number, fn: () => void) =>
      timers.current.push(window.setTimeout(fn, ms));
    const cycle = () => {
      at(LEAD, () => {
        setFading(false);
        setPhase(1);
      });
      at(LEAD + STAGE, () => setPhase(2));
      at(LEAD + 2 * STAGE, () => setPhase(3));
      at(LEAD + 2 * STAGE + 900, () => {
        const bw = bwRef.current;
        const btn = bw?.querySelector<HTMLElement>(".m-btn");
        if (!bw || !btn) return;
        const r = btn.getBoundingClientRect();
        const R = bw.getBoundingClientRect();
        setCursor({
          x: `${((r.left - R.left + r.width * 0.45) / R.width) * 100}%`,
          y: `${((r.top - R.top + r.height * 0.4) / R.height) * 100}%`,
        });
      });
      at(LEAD + 2 * STAGE + 2300, () => setClick(true));
      at(LEAD + 2 * STAGE + 2700, () => setToast(true));
      at(LEAD + FADE_AT, () => setFading(true));
      // Hidden by the fade: clear to empty and switch site/store, then build again.
      at(LEAD + CYCLE, () => {
        setPhase(0);
        setCursor(null);
        setClick(false);
        setToast(false);
        if (alternate) setCurrent((v) => (v === "site" ? "store" : "site"));
        timers.current = []; // every timer of this cycle has fired
        cycle();
      });
    };
    cycle();
  }, [alternate]);

  // Runs only while visible on screen and the tab is in front; restarts from the top when it comes back.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const t = window.setTimeout(() => {
        setMode("still");
        setPhase(3);
        setToast(true);
      }, 0);
      return () => window.clearTimeout(t);
    }
    const ready = window.setTimeout(() => setMode("anim"), 0);
    let inView = false;
    const sync = () => {
      if (inView && playingRef.current && !document.hidden) {
        if (!timers.current.length) {
          reset();
          run();
        }
      } else {
        clear();
      }
    };
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      sync();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearTimeout(ready);
      io.disconnect();
      document.removeEventListener("visibilitychange", sync);
      clear();
    };
  }, [run]);

  const toggle = () => {
    playingRef.current = !playing;
    setPlaying(!playing);
    if (playing) {
      clear();
      // Hold a complete frame: never the fade or the empty gap between builds.
      setFading(false);
      if (phase === 0) setPhase(1);
    } else {
      reset();
      run();
    }
  };

  const stageCls = [
    "stage",
    fading && "fade",
    phase >= 1 && "go",
    phase >= 2 && "st",
    phase >= 3 && "lv",
    c.store && "store",
  ]
    .filter(Boolean)
    .join(" ");
  const cursorStyle = cursor
    ? ({ "--cx": cursor.x, "--cy": cursor.y } as React.CSSProperties)
    : undefined;
  const Product = c.store ? PiGiftFill : MdBakeryDining;
  const i = (n: number) => ({ "--i": n }) as React.CSSProperties;

  return (
    <div ref={rootRef}>
      <div className={stageCls} data-variant={current} aria-hidden="true">
        <div className="bw" ref={bwRef}>
          <div className="bw-top">
            <i />
            <i />
            <i />
            <span className="bw-url" data-t={c.url} />
          </div>
          <div className="site">
            <div className="m-row">
              <div className="m m-logo" style={i(1)} data-t={c.logo} />
              <div className="m-links">
                <i className="m" style={i(2)} />
                <i className="m" style={i(3)} />
                <i className="m" style={i(4)} />
              </div>
            </div>
            <div className="m-hero">
              <div>
                <div className="m m-h" style={i(6)} data-t={c.headline} />
                <div className="m m-p" style={i(7)} />
                <div className="m m-p s" style={i(8)} />
                <div className="m-btns">
                  <div className="m m-btn" style={i(9)} data-t={c.primary} />
                  <div
                    className="m m-btn o"
                    style={i(10)}
                    data-t={c.secondary}
                  />
                </div>
              </div>
              <div className="m m-img" style={i(11)}>
                <Product />
              </div>
            </div>
            <div className="m-cards">
              {c.cards.map((name, n) => (
                <div key={name} className="m m-card" style={i(12 + n)}>
                  <span data-t={name} />
                  <i data-t="Add to cart" />
                </div>
              ))}
            </div>
          </div>
          <div
            className={`cursor${phase >= 3 ? " on" : ""}${click ? " click" : ""}`}
            style={cursorStyle}
          >
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path
                d="M4 2l16 9-7 2-3 7z"
                fill="#0E1014"
                stroke="#fff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className="cursor-ring" />
          </div>
        </div>
        <div className="pw">
          <div className="pf">
            <i className="pf-key" />
            <i className="pf-key" />
            <i className="pf-key" />
            <i className="pf-key" />
            <div className="pf-glass">
              <div className="site">
                <span className="pf-time" data-t="9:41" />
                <span className="pf-island" />
                <span className="pf-glyphs">
                  <IoCellular />
                  <IoWifi />
                  <IoBatteryFull />
                </span>
                <div className="pf-bar">
                  <div className="m m-logo" style={i(3)} data-t={c.logo} />
                  <div className="m pf-bag" style={i(4)}>
                    <ShoppingBag strokeWidth={2.2} />
                  </div>
                </div>
                <div className="m m-h" style={i(6)} data-t={c.phoneHeadline} />
                <div className="m m-img" style={i(9)}>
                  <Product />
                </div>
                <div className="pf-item">
                  <div className="m" style={i(10)} data-t={c.phoneItem} />
                  <div className="m" style={i(10)} data-t={c.phonePrice} />
                </div>
                <div className="m m-btn" style={i(11)} data-t={c.phoneButton} />
                <span className="pf-home" />
                {/* Arrives as an iPhone notification: from the top, below the camera. */}
                <div className={`toast${toast ? " in" : ""}`}>
                  <i>
                    <Product />
                  </i>
                  <div>
                    <span data-t={c.toastTitle} />
                    <small data-t={c.toastText} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="stepper">
        <ol aria-label="Build stages">
          {STEPS.map((s, n) => (
            <li key={s} className={phase - 1 === n ? "on" : phase - 1 > n ? "done" : undefined}>
              {n + 1} {s}
            </li>
          ))}
        </ol>
        {mode !== "still" && (
          // Rendered from the server too (no layout shift), usable once scripts run.
          <button
            type="button"
            className="replay"
            onClick={toggle}
            disabled={mode !== "anim"}
            aria-label={playing ? "Pause hero animation" : "Play hero animation"}
          >
            {playing ? (
              <Pause aria-hidden="true" />
            ) : (
              <Play aria-hidden="true" />
            )}
            {playing ? "Pause" : "Play"}
          </button>
        )}
        <span className="note">
          Illustration: how a client site comes together
        </span>
      </div>
    </div>
  );
}
