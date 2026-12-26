"use client";

import { useId, useState } from "react";
import type { Faq as FaqItem } from "@/data/services";

type FaqProps = {
  faqs: FaqItem[];
  title?: string;
  lede?: React.ReactNode;
  headingId?: string;
  /** Remove the top padding when the previous section already provides the space. */
  flushTop?: boolean;
};

/**
 * Accessible accordion. Answers stay in the HTML when closed, so Google can
 * read them (the FAQPage schema is rendered by the page, from the same data).
 */
export default function Faq({
  faqs,
  title = "Frequently asked questions",
  lede = "Anything else, ask us on WhatsApp.",
  headingId = "h-faq",
  flushTop,
}: FaqProps) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();

  return (
    <section className={`band${flushTop ? " pt-0!" : ""}`} aria-labelledby={headingId}>
      <div className="wrap faqwrap">
        <div>
          <h2 id={headingId}>{title}</h2>
          <p className="lede mt-[18px]">{lede}</p>
        </div>
        <ul>
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const btnId = `${baseId}-q${i}`;
            const panelId = `${baseId}-a${i}`;
            return (
              <li key={f.q} className={`faq-i${isOpen ? " open" : ""}`}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpen(isOpen ? null : i)}
                  >
                    {f.q}
                    <i aria-hidden="true" />
                  </button>
                </h3>
                <div id={panelId} role="region" aria-labelledby={btnId} className="faq-a">
                  <div>
                    <p>{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
