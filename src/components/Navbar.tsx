"use client";

import { useEffect, useState } from "react";

const NAV_LINKS = ["About", "Skills", "Work", "Experience", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 backdrop-blur-md ${
          scrolled
            ? "border-b border-[var(--border)] bg-paper/95"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 font-playfair text-xl font-bold text-ink">
            <span className="font-mono text-sm font-bold text-leaf leading-none">&lt;/&gt;</span>
            Mbabazi<span className="text-leaf">.</span>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="font-syne text-sm text-muted hover:text-ink transition-colors"
              >
                {link}
              </a>
            ))}
          </div>

          {/* Desktop CTA + mobile toggle */}
          <div className="flex items-center gap-4">
            <a
              href="mailto:mbabazi069@gmail.com"
              className="hidden md:inline-flex items-center px-5 py-2 bg-leaf text-white font-syne text-sm rounded hover:bg-[var(--accent)] transition-colors"
            >
              Hire me
            </a>

            <button
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden flex flex-col justify-center gap-[5px] w-8 h-8"
              aria-label="Toggle navigation menu"
            >
              <span
                className={`block w-5 h-0.5 bg-ink origin-center transition-all duration-200 ${
                  menuOpen ? "rotate-45 translate-y-[7px]" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-ink transition-all duration-200 ${
                  menuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`block w-5 h-0.5 bg-ink origin-center transition-all duration-200 ${
                  menuOpen ? "-rotate-45 -translate-y-[7px]" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-paper border-b border-[var(--border)] py-6 px-6 flex flex-col gap-5 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-syne text-sm text-ink"
              onClick={() => setMenuOpen(false)}
            >
              {link}
            </a>
          ))}
          <a
            href="mailto:mbabazi069@gmail.com"
            className="inline-flex items-center justify-center px-5 py-3 bg-leaf text-white font-syne text-sm rounded"
            onClick={() => setMenuOpen(false)}
          >
            Hire me
          </a>
        </div>
      )}
    </>
  );
}
