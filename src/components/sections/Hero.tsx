"use client";

import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;

    // Desktop: mouse glow only
    if (canHover) return;

    // Mobile: auto-glow all dots after a short delay
    const timer = window.setTimeout(() => {
      el.classList.add("hero--mobile-glow");
    }, 1000);

    return () => window.clearTimeout(timer);
  }, []);

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const el = heroRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - rect.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - rect.top}px`);
  }

  function handleMouseEnter() {
    heroRef.current?.style.setProperty("--glow-opacity", "1");
  }

  function handleMouseLeave() {
    heroRef.current?.style.setProperty("--glow-opacity", "0");
  }

  return (
    <section
      ref={heroRef}
      className="hero"
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="hero__dot-grid" aria-hidden="true" />
      <div className="hero__dot-glow" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__title">
          Crafting <span className="hero__title-accent">Digital</span>{" "}
          Experiences That Drive{" "}
          <span className="hero__title-accent">Growth</span>
        </h1>

        <p className="hero__subtitle">
          We transform bold ideas into fast, scalable, and beautifully crafted
          digital solutions. From modern websites and mobile applications to
          strategic digital marketing, every solution is designed to help your
          business stand out, attract more customers, and grow with confidence.
        </p>

        <div className="hero__actions">
          {/* <button className="hero__btn hero__btn--primary">Get Started</button> */}
          {/* <button className="hero__btn hero__btn--secondary">View Services</button> */}
        </div>
      </div>
    </section>
  );
}
