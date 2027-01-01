"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";
import Brand from "@/components/layout/Brand";
import { useLenis } from "@/components/layout/MotionProvider";
import { SERVICE_GROUPS, SERVICE_LIST, servicesInGroup } from "@/data/service-list";

const LINKS = [
  { href: "/aboutus", label: "About" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const lenis = useLenis();
  const headerRef = useRef<HTMLElement>(null);
  const megaBtnRef = useRef<HTMLButtonElement>(null);
  const megaRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);
  /** True once a click (or Enter/Space) opened or kept the mega menu: then only a click, Escape or outside click closes it. */
  const megaPinned = useRef(false);
  const closeTimer = useRef<number | undefined>(undefined);

  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobOpen, setMobOpen] = useState(false);
  const [mobTop, setMobTop] = useState(78);
  const [mobServices, setMobServices] = useState(false);

  const onServices = pathname.startsWith("/services");
  const current = (href: string) => (pathname === href ? "page" : undefined);

  // Scroll state: transparent at the top, frosted after 10px.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on route change (state adjusted during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMegaOpen(false);
    setMobOpen(false);
  }

  const openMobile = useCallback(
    (open: boolean) => {
      if (open && headerRef.current) {
        // Measured on open: a banner or the scroll position can move the header.
        setMobTop(Math.max(0, headerRef.current.getBoundingClientRect().bottom));
        setMobServices(false); // every visit to the menu starts short
      }
      setMobOpen(open);
    },
    [],
  );

  // Lock page scroll while the mobile panel is open.
  useEffect(() => {
    if (!mobOpen) return;
    // On <html> only. Locking <body> as well (Lenis already locks <html>) makes body its own
    // scroll box: the sticky header then scrolls off screen and the page loses its place.
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    lenis?.stop();
    return () => {
      root.style.overflow = prev;
      lenis?.start();
    };
  }, [mobOpen, lenis]);

  // Escape closes and returns focus; a click outside closes the mega menu.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (megaOpen) {
        setMegaOpen(false);
        megaBtnRef.current?.focus();
      }
      if (mobOpen) {
        setMobOpen(false);
        burgerRef.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node;
      if (megaOpen && !megaRef.current?.contains(t) && !megaBtnRef.current?.contains(t)) setMegaOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, [megaOpen, mobOpen]);

  const hoverOpen = () => {
    window.clearTimeout(closeTimer.current);
    if (window.matchMedia("(hover: hover)").matches && !megaOpen) {
      megaPinned.current = false;
      setMegaOpen(true);
    }
  };
  const hoverClose = () => {
    window.clearTimeout(closeTimer.current);
    if (!megaPinned.current) closeTimer.current = window.setTimeout(() => setMegaOpen(false), 160);
  };
  const toggleMega = () => {
    window.clearTimeout(closeTimer.current);
    // A click on a menu that hovering opened pins it instead of closing it; a second click closes.
    if (megaOpen && megaPinned.current) {
      setMegaOpen(false);
    } else {
      megaPinned.current = true;
      setMegaOpen(true);
    }
  };

  return (
    <>
      <header
        ref={headerRef}
        className={`nav${scrolled ? " scrolled" : ""}${mobOpen ? " menu-open" : ""}`}
      >
        <div className="wrap nav-in">
          <Brand onClick={() => setMobOpen(false)} />

          <nav aria-label="Main">
            <ul className="menu">
              <li>
                <Link href="/" aria-current={current("/")}>
                  Home
                </Link>
              </li>
              <li onMouseEnter={hoverOpen} onMouseLeave={hoverClose}>
                <button
                  ref={megaBtnRef}
                  type="button"
                  aria-expanded={megaOpen}
                  aria-controls="mega"
                  className={onServices ? "cur" : undefined}
                  onClick={toggleMega}
                >
                  Services <ChevronDown aria-hidden="true" />
                </button>
              </li>
              {LINKS.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    aria-current={current(l.href)}
                    className={pathname.startsWith(`${l.href}/`) ? "cur" : undefined}
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div
              ref={megaRef}
              id="mega"
              className={`mega${megaOpen ? " open" : ""}`}
              onMouseEnter={hoverOpen}
              onMouseLeave={hoverClose}
              onClick={(e) => {
                if ((e.target as HTMLElement).closest("a")) setMegaOpen(false);
              }}
            >
              {SERVICE_GROUPS.map((g) => (
                <div key={g.key}>
                  <span className="mega-label">{g.name}</span>
                  {servicesInGroup(g.key).map((s) => (
                    <Link
                      key={s.slug}
                      href={`/services/${s.slug}`}
                      className="mi"
                      aria-current={current(`/services/${s.slug}`)}
                    >
                      <b>{s.name}</b>
                      <span>{s.short}</span>
                    </Link>
                  ))}
                </div>
              ))}
              <div className="mega-feat">
                <div>
                  <strong>Not sure where to start?</strong>
                  <p>Plan your project in a minute and send us the brief on WhatsApp.</p>
                </div>
                <Link href="/contact" className="btn btn-light">
                  Plan your project
                </Link>
              </div>
            </div>
          </nav>

          <div className="nav-side">
            <Link href="/contact" className="btn btn-p nav-cta">
              <span>
                Plan <span className="nav-cta-your">your </span>project
              </span>
              <ArrowRight aria-hidden="true" />
            </Link>
            <button
              ref={burgerRef}
              type="button"
              className="burger"
              aria-expanded={mobOpen}
              aria-controls="mob"
              aria-label={mobOpen ? "Close menu" : "Open menu"}
              onClick={() => openMobile(!mobOpen)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div
        id="mob"
        className={`mob${mobOpen ? " open" : ""}`}
        style={{ top: mobTop }}
        // Lenis is stopped while the menu is open and would block scrolling in here too.
        data-lenis-prevent
        inert={!mobOpen}
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) setMobOpen(false);
        }}
      >
        <nav aria-label="Mobile">
          <Link href="/" className="ml" aria-current={current("/")}>
            Home
          </Link>
          <button
            type="button"
            className={`ml${onServices ? " cur" : ""}`}
            aria-expanded={mobServices}
            aria-controls="mob-services"
            onClick={() => setMobServices(!mobServices)}
          >
            Services <ChevronDown aria-hidden="true" />
          </button>
          <div id="mob-services" className={`sub${mobServices ? " open" : ""}`} inert={!mobServices}>
            <div>
              <Link href="/services" aria-current={current("/services")}>
                All services
              </Link>
              {SERVICE_LIST.map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`} aria-current={current(`/services/${s.slug}`)}>
                  {s.name}
                </Link>
              ))}
            </div>
          </div>
          <Link href="/aboutus" className="ml" aria-current={current("/aboutus")}>
            About
          </Link>
          <Link href="/blog" className="ml" aria-current={current("/blog")}>
            Blog
          </Link>
          <Link href="/contact" className="ml" aria-current={current("/contact")}>
            Contact
          </Link>
          <Link href="/contact" className="btn btn-p">
            Plan your project
          </Link>
        </nav>
      </div>
    </>
  );
}
