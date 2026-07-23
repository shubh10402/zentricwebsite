"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HiOutlineMenu, HiX } from "react-icons/hi";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/aboutus", label: "About" },
  { href: "/services", label: "Services" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="sticky top-0 z-50 relative backdrop-blur-md bg-white/80 border-b border-blue-100">
      <div className="flex justify-between items-center px-5 pt-2.5 md:pt-2 pb-0.5">
        <Link
          href="/"
          className="shrink-0 flex items-center ml-3 md:ml-6"
          onClick={closeMenu}
        >
          <Image
            src="/Logo.svg"
            alt="Zentric Technologies"
            width={220}
            height={178}
            className="h-14 w-auto md:h-[4.5rem] object-contain"
            priority
          />
        </Link>

        <div className="flex items-center gap-4">
          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg font-medium hover:text-blue-600 transition"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Contact button - always visible */}
          <Link href="/contact">
            <button
              type="button"
              className="bg-blue-600 hover:bg-blue-700 text-white text-lg px-5 py-1.5  rounded-lg font-medium transition"
            >
              Contact
            </button>
          </Link>

          {/* Hamburger - mobile only */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-2xl text-gray-700 hover:text-blue-600 transition"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <HiX /> : <HiOutlineMenu />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-blue-100 shadow-md md:hidden">
          <div className="flex flex-col px-5 py-4 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="hover:text-blue-600 transition text-xl font-medium"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
