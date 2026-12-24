"use client";

import { type ComponentType, useEffect, useRef, useState } from "react";

// The live demo (and the Stageshow kit under it) loads only when the mock is
// first on screen: the Manage tab opened, or the maintenance page's hero.
const loadDemo = () => import("./CmsDemo");

/**
 * Manage mock. Server-rendered as a still of the content system (no-JS and
 * search engines see it); with scripts, the animated demo replaces it once
 * the mock is visible. Hidden tab panels have no box, so nothing loads early.
 * If the demo's code can't be fetched (a dropped connection), the still stays.
 */
export default function CmsMock({ solo }: { solo?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [Demo, setDemo] = useState<ComponentType | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Fetch the demo's code as the section nears the screen, so the tab opens without a wait.
    let gone = false;
    const section = el.closest("section") ?? el;
    const near = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        near.disconnect();
        loadDemo().catch(() => {}); // a failed prefetch is retried when it's needed
      },
      { rootMargin: "600px 0px" },
    );
    near.observe(section);
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      loadDemo().then(
        (m) => !gone && setDemo(() => m.default),
        () => !gone && setFailed(true),
      );
    });
    seen.observe(el);
    return () => {
      gone = true;
      near.disconnect();
      seen.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`mock cms-mock${Demo ? " cms-live" : ""}${failed ? " cms-failed" : ""}${solo ? " solo cms-solo" : ""}`}
    >
      {Demo ? (
        <Demo />
      ) : (
        <div className="cms cms-poster">
          <div className="cms-nav" aria-hidden="true">
            {["Pages", "Products", "Orders", "Media", "Settings"].map((n, i) => (
              <span key={n} className={i === 0 ? "on" : undefined}>
                {n}
              </span>
            ))}
          </div>
          <div>
            <div className="cms-h">
              <strong>Pages</strong>
            </div>
            <table>
              <caption className="sr-only">Sample pages in a content system</caption>
              <tbody>
                <tr>
                  <td>Diwali gift boxes</td>
                  <td>
                    <span className="pill pub">Live</span>
                  </td>
                </tr>
                <tr>
                  <td>Home</td>
                  <td>
                    <span className="pill pub">Live</span>
                  </td>
                </tr>
                <tr>
                  <td>Menu and prices</td>
                  <td>
                    <span className="pill pub">Live</span>
                  </td>
                </tr>
                <tr>
                  <td>Blog: caring for sourdough</td>
                  <td>
                    <span className="pill sc">Scheduled</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
