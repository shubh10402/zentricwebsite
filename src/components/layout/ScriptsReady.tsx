"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    /** Set once the app has started; the head script's failsafe checks it. */
    __ztReady?: boolean;
  }
}

/**
 * Tells the head script's failsafe that the app's scripts did run. If they
 * hadn't by its deadline it took away html.js (so entrance animations stop
 * hiding content); a late start puts it back, since the pinned deck's layout
 * and the entrance animations depend on it.
 */
export default function ScriptsReady() {
  useEffect(() => {
    window.__ztReady = true;
    document.documentElement.classList.add("js");
  }, []);
  return null;
}
