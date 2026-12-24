"use client";

import { useEffect, useRef, useState } from "react";
import { ServiceRows } from "@/components/ServiceRow";
import CmsMock from "@/components/mocks/CmsMock";
import CodeToAppMock from "@/components/mocks/CodeToAppMock";
import SeoChartMock from "@/components/mocks/SeoChartMock";
import SectionHead from "@/components/ui/SectionHead";
import { SERVICE_GROUPS, servicesInGroup } from "@/data/service-list";

const MOCKS = {
  build: <CodeToAppMock />,
  manage: <CmsMock />,
  grow: <SeoChartMock />,
};

/**
 * Build / Manage / Grow tabs (ARIA tabs pattern, roving tabindex, arrow keys).
 * Inactive panels stay in the HTML with the hidden attribute.
 */
export default function ServiceTabs() {
  const [selected, setSelected] = useState(0);
  const [enter, setEnter] = useState(-1);
  const [ready, setReady] = useState(-1);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const seen = useRef(false);

  // The first panel's animation starts when the section scrolls into view.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !seen.current) {
          seen.current = true;
          setReady((r) => (r === -1 ? 0 : r));
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const select = (index: number, focus = false) => {
    if (index === selected) return;
    setSelected(index);
    setReady(-1);
    setEnter(-1);
    // Replay the enter keyframes, then start the mock's own animation two frames later.
    requestAnimationFrame(() => {
      setEnter(index);
      requestAnimationFrame(() => requestAnimationFrame(() => setReady(index)));
    });
    seen.current = true;
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    const n = SERVICE_GROUPS.length;
    let next = -1;
    if (e.key === "ArrowRight") next = (index + 1) % n;
    else if (e.key === "ArrowLeft") next = (index - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    select(next, true);
  };

  return (
    <section className="band" id="services-tabs" aria-labelledby="h-svc" ref={sectionRef}>
      <div className="wrap">
        <SectionHead
          id="h-svc"
          title="Everything your business needs online, from one team"
          lede="Hire us for one service or hand over the whole project. Pick a group to see what it covers."
        />
        <div className="tablist" role="tablist" aria-label="Service groups">
          {SERVICE_GROUPS.map((g, i) => (
            <button
              key={g.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`t-${g.key}`}
              className="tab"
              aria-selected={selected === i}
              aria-controls={`p-${g.key}`}
              tabIndex={selected === i ? 0 : -1}
              onClick={() => select(i)}
              onKeyDown={(e) => onKeyDown(e, i)}
            >
              {g.name}
            </button>
          ))}
        </div>
        {SERVICE_GROUPS.map((g, i) => (
          <div
            key={g.key}
            role="tabpanel"
            id={`p-${g.key}`}
            aria-labelledby={`t-${g.key}`}
            hidden={selected !== i}
            className={`panel${enter === i ? " enter" : ""}${ready === i ? " ready" : ""}`}
          >
            <ServiceRows services={servicesInGroup(g.key)} />
            {MOCKS[g.key]}
          </div>
        ))}
      </div>
    </section>
  );
}
