"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";

type Theme = "light" | "dark";

const META: Record<Theme, string> = { light: "#F7F7F4", dark: "#0C0E12" };
const DARK_MQ = "(prefers-color-scheme: dark)";

function subscribe(onChange: () => void) {
  const mq = window.matchMedia(DARK_MQ);
  // Another tab changed the theme: follow it.
  const onStorage = (e: StorageEvent) => {
    if (e.key !== "theme") return;
    if (e.newValue === "light" || e.newValue === "dark") document.documentElement.dataset.theme = e.newValue;
    else delete document.documentElement.dataset.theme;
    onChange();
  };
  mq.addEventListener("change", onChange);
  window.addEventListener("themechange", onChange);
  window.addEventListener("storage", onStorage);
  return () => {
    mq.removeEventListener("change", onChange);
    window.removeEventListener("themechange", onChange);
    window.removeEventListener("storage", onStorage);
  };
}
const readChoice = () => document.documentElement.dataset.theme ?? "";
const readSystemDark = () => window.matchMedia(DARK_MQ).matches;

function setMeta(theme: Theme) {
  document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]').forEach((m) => (m.content = META[theme]));
}

/**
 * Applies a theme. The new colours spread as a circle from `origin` (a View
 * Transition); with reduced motion they cross-fade, and without View
 * Transitions they switch at once.
 */
function applyTheme(next: Theme, origin: { x: number; y: number }) {
  const root = document.documentElement;
  const set = () => {
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private mode: the choice lasts for this page only.
    }
    setMeta(next);
    window.dispatchEvent(new Event("themechange"));
  };
  if (!document.startViewTransition) return set();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce) {
    const r = Math.hypot(Math.max(origin.x, innerWidth - origin.x), Math.max(origin.y, innerHeight - origin.y));
    root.style.setProperty("--vt-x", `${origin.x}px`);
    root.style.setProperty("--vt-y", `${origin.y}px`);
    root.style.setProperty("--vt-r", `${Math.ceil(r)}px`);
    root.classList.add("theme-vt");
  }
  const vt = document.startViewTransition(set);
  vt.finished.finally(() => root.classList.remove("theme-vt"));
}

/**
 * Light/dark switch on the right edge of the screen. At rest only a small tab
 * with the current sun or moon shows; hovering it (mouse), tapping it, or
 * reaching it with the keyboard slides out a Light | Dark choice. Until a
 * visitor chooses, the device setting decides; the choice is remembered, and
 * the inline script in the layout applies it before the first paint.
 */
export default function ThemeTab() {
  const choice = useSyncExternalStore(subscribe, readChoice, () => "");
  const systemDark = useSyncExternalStore(subscribe, readSystemDark, () => false);
  const theme: Theme = choice === "light" || choice === "dark" ? choice : systemDark ? "dark" : "light";

  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const handleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const optRefs = useRef<Record<Theme, HTMLButtonElement | null>>({ light: null, dark: null });
  const timer = useRef<number | undefined>(undefined);
  const pointer = useRef<string>("mouse");
  /** Set while Escape hands focus back to the handle, so that focus doesn't reopen it. */
  const refocusing = useRef(false);

  const later = (fn: () => void, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(fn, ms);
  };

  // The tab rests with only its handle on screen: slide it right by the panel's width.
  useEffect(() => {
    const root = rootRef.current;
    const panel = panelRef.current;
    if (!root || !panel) return;
    const measure = () => root.style.setProperty("--tt-panel", `${panel.offsetWidth}px`);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(panel);
    return () => ro.disconnect();
  }, []);

  useEffect(() => setMeta(theme), [theme]);

  // While open: a tap or click anywhere else closes it.
  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const choose = (next: Theme, from: HTMLElement) => {
    const r = from.getBoundingClientRect();
    if (next !== theme || choice !== next) applyTheme(next, { x: r.left + r.width / 2, y: r.top + r.height / 2 });
    // On touch, tuck the tab away once the choice has landed.
    if (pointer.current !== "mouse" && pointer.current !== "key") later(() => setOpen(false), 1500);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Escape" && open) {
      setOpen(false);
      refocusing.current = true;
      handleRef.current?.focus();
      refocusing.current = false;
      return;
    }
    // Radio group: arrows move the choice.
    if ((e.target as HTMLElement).getAttribute("role") === "radio" && /^Arrow(Left|Right|Up|Down)$/.test(e.key)) {
      e.preventDefault();
      const next: Theme = theme === "light" ? "dark" : "light";
      pointer.current = "key";
      const el = optRefs.current[next];
      if (el) {
        el.focus();
        choose(next, el);
      }
    }
  };

  return (
    <div
      ref={rootRef}
      className="theme-tab"
      data-open={open}
      onPointerEnter={(e) => {
        pointer.current = e.pointerType;
        if (e.pointerType === "mouse") later(() => setOpen(true), 120);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType !== "mouse") return;
        if (rootRef.current?.contains(document.activeElement) && document.activeElement?.matches(":focus-visible")) {
          window.clearTimeout(timer.current);
          return;
        }
        later(() => setOpen(false), 280);
      }}
      onPointerDown={(e) => {
        pointer.current = e.pointerType;
      }}
      onBlur={(e) => {
        if (!rootRef.current?.contains(e.relatedTarget as Node)) later(() => setOpen(false), 0);
      }}
      onKeyDown={onKeyDown}
    >
      <button
        ref={handleRef}
        type="button"
        className="tt-handle"
        aria-label="Colour theme"
        aria-expanded={open}
        aria-controls="theme-panel"
        onFocus={(e) => {
          // Keyboard focus opens it; a tap is handled by the click below.
          if (!refocusing.current && e.currentTarget.matches(":focus-visible")) {
            pointer.current = "key";
            window.clearTimeout(timer.current);
            setOpen(true);
          }
        }}
        onClick={() => {
          window.clearTimeout(timer.current);
          // A mouse already opened it on hover; touch and keys toggle.
          if (pointer.current === "mouse") setOpen(true);
          else setOpen((o) => !o);
        }}
      >
        <span className="tt-icon" data-theme-icon={theme} aria-hidden="true">
          <Sun />
          <Moon />
        </span>
      </button>
      <div ref={panelRef} id="theme-panel" className="tt-panel" role="radiogroup" aria-label="Colour theme">
        {(["light", "dark"] as const).map((t) => (
          <button
            key={t}
            ref={(el) => {
              optRefs.current[t] = el;
            }}
            type="button"
            role="radio"
            aria-checked={theme === t}
            tabIndex={theme === t ? 0 : -1}
            className="tt-opt"
            onClick={(e) => choose(t, e.currentTarget)}
          >
            {t === "light" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            {t === "light" ? "Light" : "Dark"}
          </button>
        ))}
      </div>
    </div>
  );
}
