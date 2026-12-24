"use client";

import { useScrollTo } from "@/components/layout/MotionProvider";

/** Secondary button that smooth-scrolls to a section on the same page. */
export default function ScrollToButton({ target, children }: { target: string; children: React.ReactNode }) {
  const scrollTo = useScrollTo();
  return (
    <button type="button" className="btn btn-s" onClick={() => scrollTo(document.getElementById(target))}>
      {children}
    </button>
  );
}
