"use client";

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

/** `label` names the demo for its Pause/Play button ("Pause code demo"), so each button on a page is distinct. */
type Props = {
  className: string;
  cycleMs: number;
  label: string;
  /** A mouse resting on the demo holds it, for demos with text to read. */
  holdOnHover?: boolean;
  children: React.ReactNode;
};

/**
 * Plays the CSS animations inside (via the "play" class) while at least 40% of
 * the element is on screen, and replays them every `cycleMs`: a short fade
 * ("out"), then a fresh start. With `holdOnHover`, a mouse resting on it holds the animations. The
 * Pause/Play button stops and restarts the loop for everyone (WCAG 2.2.2).
 * Hidden (e.g. in an inactive tab) or off screen, it stops. With reduced
 * motion it only adds "play" and shows no button; the CSS shows the finished frame.
 */
export default function LoopOnView({ className, cycleMs, label, holdOnHover, children }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const ctl = useRef<{ pause: () => void; play: () => void } | null>(null);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("play");
      const t = window.setTimeout(() => setStill(true), 0);
      return () => window.clearTimeout(t);
    }
    let hovered = false;
    let inView = false;
    let stopped = false; // paused with the button
    let cycle: number | undefined;
    let fade: number | undefined;

    const clearTimers = () => {
      window.clearTimeout(cycle);
      window.clearTimeout(fade);
    };
    // Off screen or in a hidden tab: stop the loop. A paused demo keeps its held frame.
    const stop = () => {
      clearTimers();
      if (!stopped) el.classList.remove("play", "out", "hold");
    };
    const queueRestart = () => {
      window.clearTimeout(cycle);
      cycle = window.setTimeout(() => {
        if (hovered) return queueRestart();
        el.classList.add("out");
        fade = window.setTimeout(start, 400);
      }, cycleMs);
    };
    function start() {
      el!.classList.remove("play", "out");
      void el!.offsetWidth; // restart the CSS animations
      el!.classList.add("play");
      queueRestart();
    }

    ctl.current = {
      pause: () => {
        stopped = true;
        clearTimers();
        el.classList.remove("out");
        el.classList.add("paused"); // holds the current frame
      },
      play: () => {
        stopped = false;
        el.classList.remove("paused");
        if (inView) start();
      },
    };

    const io = new IntersectionObserver(
      ([e]) => {
        inView = e.isIntersecting;
        if (!inView || document.hidden) stop();
        else if (!stopped) start();
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    // A hidden tab stops it (timers would pile up there); coming back starts it fresh.
    const onVisibility = () => {
      if (document.hidden) stop();
      else if (inView && !stopped) start();
    };
    document.addEventListener("visibilitychange", onVisibility);
    // Only a real mouse holds it: a tap fires enter without a matching leave.
    const enter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovered = true;
      el.classList.add("hold");
    };
    const leave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      hovered = false;
      el.classList.remove("hold");
    };
    if (holdOnHover) {
      el.addEventListener("pointerenter", enter);
      el.addEventListener("pointerleave", leave);
    }
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      stop();
      ctl.current = null;
    };
  }, [cycleMs, holdOnHover]);

  const toggle = () => {
    if (paused) ctl.current?.play();
    else ctl.current?.pause();
    setPaused(!paused);
  };

  return (
    <div ref={ref} className={`loop ${className}`}>
      {children}
      {!still && (
        <button
          type="button"
          className="loop-ctl"
          onClick={toggle}
          aria-label={`${paused ? "Play" : "Pause"} ${label}`}
        >
          {paused ? <Play aria-hidden="true" /> : <Pause aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}
