"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND, NAV_LINKS, WHATSAPP_URL } from "@/lib/site";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        scrolled || menuOpen
          ? "glass-bar shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Left: X Emblem + XYRON Wordmark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 rounded-full py-1 pr-2 transition-opacity duration-300 hover:opacity-90"
        >
          <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-md bg-[#111214]/90 ring-1 ring-white/12 transition duration-300 group-hover:ring-[#F5C64F]/50 group-hover:shadow-[0_0_16px_-2px_rgba(245,198,79,0.4)]">
            <img
              src="/Images/logo.webp"
              alt={`${BRAND.name} emblem`}
              width={28}
              height={28}
              className="h-full w-full object-cover"
            />
          </span>
          <span className="font-display text-sm font-semibold tracking-[0.22em] text-white transition-colors duration-300 group-hover:text-[#FFE3A0]">
            {BRAND.name}
          </span>
        </Link>

        {/* Centre: Minimal Navigation Links */}
        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="group relative py-1 text-[13px] font-medium tracking-[0.02em] text-white/70 transition-colors duration-300 hover:text-white"
            >
              {link.label}
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -bottom-0.5 h-px origin-center scale-x-0 bg-gradient-to-r from-transparent via-[#FFE3A0] to-transparent transition-transform duration-300 ease-out group-hover:scale-x-100"
              />
            </Link>
          ))}
        </div>

        {/* Right: WhatsApp CTA */}
        <div className="hidden md:block">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gradient-border rounded-full px-4 py-1.5 text-[12.5px] font-medium tracking-[0.01em]"
          >
            Chat on WhatsApp
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-drawer"
          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-[#242527]/50 text-white/85 backdrop-blur-md transition hover:border-[#F5C64F]/45 hover:text-[#FFE3A0] md:hidden"
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span className="relative flex h-3.5 w-4 flex-col justify-between">
            <span
              className={`block h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ${
                menuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-[1.5px] w-full rounded-full bg-current transition-opacity duration-200 ${
                menuOpen ? "opacity-0" : "opacity-100"
              }`}
            />
            <span
              className={`block h-[1.5px] w-full rounded-full bg-current transition-transform duration-300 ${
                menuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </nav>

      {/* Mobile Glass Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/8 bg-[#1B1C1E]/95 backdrop-blur-2xl md:hidden"
          >
            <div className="mx-auto flex max-w-[1400px] flex-col gap-1 px-6 py-5">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="rounded-xl px-3 py-3 font-display text-lg font-medium tracking-tight text-white/85 transition hover:bg-white/[0.04] hover:text-[#FFE3A0]"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-4">
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMenuOpen(false)}
                  className="btn-gold w-full rounded-full px-6 py-3 text-sm"
                >
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
