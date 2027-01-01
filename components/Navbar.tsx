"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { BRAND, NAV_LINKS, PROJECTS, WHATSAPP_URL } from "@/lib/site";

const ISLAND_SPRING = {
  type: "spring",
  stiffness: 400,
  damping: 32,
  mass: 0.85,
} as const;

const SECTION_IDS = [
  "about",
  "services",
  "solutions",
  "industries",
  "projects",
  "network",
  "why-xyron",
  "process",
  "technologies",
  "testimonials",
  "faq",
  "contact",
] as const;
const DESKTOP_NAV_LINKS = NAV_LINKS.filter(({ label }) =>
  ["About", "Services", "Projects", "Contact"].includes(label)
);

export default function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const activeProject = PROJECTS.find((p) => pathname.startsWith(p.href));

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  // Drive hairline progress bars via DOM refs to avoid per-pixel React re-renders
  const desktopProgressRef = useRef<HTMLSpanElement>(null);
  const mobileProgressRef = useRef<HTMLSpanElement>(null);
  const scrolledRef = useRef(false);
  const activeSectionRef = useRef<string | null>(null);

  useEffect(() => {
    let rafId = 0;
    let maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const applyProgress = (progress: number, isScrolled: boolean) => {
      const transform = `scaleX(${progress.toFixed(3)})`;
      const opacity = isScrolled ? "0.88" : "0";
      if (desktopProgressRef.current) {
        desktopProgressRef.current.style.transform = transform;
        desktopProgressRef.current.style.opacity = opacity;
      }
      if (mobileProgressRef.current) {
        mobileProgressRef.current.style.transform = transform;
        mobileProgressRef.current.style.opacity = opacity;
      }
    };

    const updateScrollState = () => {
      rafId = 0;
      const y = window.scrollY;
      const nextScrolled = y > 32;
      if (nextScrolled !== scrolledRef.current) {
        scrolledRef.current = nextScrolled;
        setScrolled(nextScrolled);
      }

      const progress = Math.min(1, Math.max(0, y / maxScroll));
      applyProgress(progress, nextScrolled);

      let nextSection: string | null = null;
      if (!isHome) {
        nextSection = activeProject ? "projects" : null;
      } else {
        const probeY = window.innerHeight * 0.36;
        for (const id of SECTION_IDS) {
          const el = document.getElementById(id);
          if (!el) continue;
          const rect = el.getBoundingClientRect();
          if (rect.top <= probeY && rect.bottom > probeY * 0.35) {
            nextSection = id;
          }
        }
        if (!nextSection && y > 100) {
          const last = document.getElementById("contact");
          if (last && last.getBoundingClientRect().top <= window.innerHeight * 0.72) {
            nextSection = "contact";
          }
        }
      }

      if (nextSection !== activeSectionRef.current) {
        activeSectionRef.current = nextSection;
        setActiveSection(nextSection);
      }
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    const onResize = () => {
      maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      scheduleUpdate();
    };

    updateScrollState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", onResize);
    };
  }, [isHome, activeProject]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);

  const activeNavLabel = activeProject
    ? activeProject.title
    : NAV_LINKS.find((link) => link.href === `/#${activeSection}`)?.label ?? null;

  return (
    <>
      {/* Subtle scrim behind expanded mobile island */}
      <AnimatePresence>
        {menuOpen && (
          <motion.button
            type="button"
            aria-label="Close navigation menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 z-40 bg-black/50 backdrop-blur-[3px] md:hidden"
          />
        )}
      </AnimatePresence>

      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6 sm:pt-4">
        {/* DESKTOP / LAPTOP DYNAMIC ISLAND PILL */}
        <motion.nav
          aria-label="Primary"
          layout
          transition={ISLAND_SPRING}
          className={`pointer-events-auto relative hidden overflow-hidden rounded-full transition-colors duration-300 md:flex md:items-center ${
            scrolled ? "island-pill-scrolled h-[50px] gap-3 px-2.5 lg:gap-5 lg:px-3" : "island-pill h-[56px] gap-4 px-3 lg:gap-7 lg:px-3.5"
          }`}
        >
          {/* Top specular sheen */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
          />

          {/* Left: Emblem + Wordmark */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pl-1 pr-2.5 transition-colors duration-300 hover:bg-white/[0.04]"
          >
            <span className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-full bg-[#111214] ring-1 ring-white/15 transition duration-300 group-hover:ring-[#F5C64F]/55 group-hover:shadow-[0_0_14px_-2px_rgba(245,198,79,0.45)]">
              <img
                src="/Images/logo.webp"
                alt={`${BRAND.name} emblem`}
                width={28}
                height={28}
                className="h-full w-full object-cover"
              />
            </span>
            <span className="font-display text-[13px] font-semibold tracking-[0.22em] text-white transition-colors duration-300 group-hover:text-[#FFE3A0]">
              {BRAND.name}
            </span>
          </Link>

          {/* Subtle divider */}
          <span
            aria-hidden="true"
            className="h-4 w-px bg-white/10"
          />

          {/* Center: Recessed Pill Link Track with Gliding Active Indicator */}
          <div className="relative flex items-center gap-0.5 rounded-full bg-white/[0.03] p-1 ring-1 ring-inset ring-white/[0.05]">
            {DESKTOP_NAV_LINKS.map((link) => {
              const sectionKey = link.href.replace("/#", "");
              const isActive = activeSection === sectionKey;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative rounded-full px-3.5 py-1.5 text-[12.5px] font-medium tracking-[0.01em] transition-colors duration-200 lg:px-4 ${
                    isActive
                      ? "text-[#FFE3A0]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="dynamic-island-active"
                      transition={ISLAND_SPRING}
                      className="absolute inset-0 rounded-full bg-gradient-to-b from-[#F5C64F]/22 to-[#C8922E]/10 ring-1 ring-[#F5C64F]/35 shadow-[inset_0_1px_0_rgba(255,227,160,0.28)]"
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </Link>
              );
            })}
          </div>

          {/* Right: Live Status Dot + WhatsApp Action Pill */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold shrink-0 rounded-full px-4 py-1.5 text-[12.5px] leading-none lg:px-[18px] lg:py-2"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span
                aria-hidden="true"
                className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#1B1C1E]/45 opacity-75"
              />
              <span
                aria-hidden="true"
                className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#1B1C1E]/85"
              />
            </span>
            <span className="lg:hidden">WhatsApp</span>
            <span className="hidden lg:inline">Chat on WhatsApp</span>
          </a>

          {/* Bottom hairline scroll progress inside the island */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 h-[1.5px] overflow-hidden rounded-full bg-transparent"
          >
            <span
              ref={desktopProgressRef}
              className="block h-full origin-left bg-gradient-to-r from-[#C8922E] via-[#F5C64F] to-[#FFE3A0] will-change-transform"
              style={{ transform: "scaleX(0)", opacity: 0 }}
            />
          </span>
        </motion.nav>

        {/* PHONE DYNAMIC ISLAND PILL (Morphs into expanded card) */}
        <motion.div
          layout
          transition={ISLAND_SPRING}
          className={`pointer-events-auto relative max-w-[calc(100vw-24px)] overflow-hidden md:hidden ${
            menuOpen
              ? "island-pill-scrolled w-[min(368px,calc(100vw-24px))] rounded-[28px]"
              : scrolled
              ? "island-pill-scrolled w-auto rounded-full"
              : "island-pill w-auto rounded-full"
          }`}
        >
          {/* Specular top glint */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/28 to-transparent"
          />

          <AnimatePresence mode="wait" initial={false}>
            {!menuOpen ? (
              <motion.div
                key="island-collapsed"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.16 }}
                className="flex h-[48px] items-center gap-2 px-2"
              >
                {/* Left: Home emblem link */}
                <Link
                  href="/"
                  aria-label={`${BRAND.name} home`}
                  className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#111214] ring-1 ring-white/15 active:scale-95"
                >
                  <img
                    src="/Images/logo.webp"
                    alt={`${BRAND.name} emblem`}
                    width={32}
                    height={32}
                    className="h-full w-full object-cover"
                  />
                </Link>

                {/* Center + Right: Toggle expanded Dynamic Island */}
                <button
                  type="button"
                  onClick={() => setMenuOpen(true)}
                  aria-label="Open navigation menu"
                  aria-expanded={false}
                  aria-controls="mobile-island-menu"
                  className="flex min-w-[144px] items-center justify-between gap-3 rounded-full py-1 pl-1 pr-0.5 text-left active:opacity-80"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
                        activeNavLabel || scrolled
                          ? "bg-[#F5C64F] shadow-[0_0_8px_rgba(245,198,79,0.85)]"
                          : "bg-white/35"
                      }`}
                    />
                    <AnimatePresence mode="wait" initial={false}>
                      <motion.span
                        key={activeNavLabel ?? "brand"}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -6 }}
                        transition={{ duration: 0.18 }}
                        className={`truncate font-display text-[12.5px] font-semibold ${
                          activeNavLabel
                            ? "tracking-[0.04em] text-[#FFE3A0]"
                            : "tracking-[0.2em] text-white"
                        }`}
                      >
                        {activeNavLabel ?? BRAND.name}
                      </motion.span>
                    </AnimatePresence>
                  </div>

                  {/* Right morph button indicator */}
                  <span
                    aria-hidden="true"
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/[0.06] ring-1 ring-white/10"
                  >
                    <span className="flex w-3.5 flex-col gap-[4px]">
                      <span className="block h-[1.5px] w-full rounded-full bg-white/85" />
                      <span className="block h-[1.5px] w-2/3 self-end rounded-full bg-[#F5C64F]" />
                    </span>
                  </span>
                </button>
              </motion.div>
            ) : (
              <motion.nav
                key="island-expanded"
                id="mobile-island-menu"
                aria-label="Mobile navigation"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="p-3.5"
              >
                {/* Expanded Header */}
                <div className="flex items-center justify-between pb-3">
                  <Link
                    href="/"
                    onClick={() => setMenuOpen(false)}
                    className="flex items-center gap-2.5 rounded-full py-0.5 pr-2"
                  >
                    <span className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full bg-[#111214] ring-1 ring-[#F5C64F]/40">
                      <img
                        src="/Images/logo.webp"
                        alt={`${BRAND.name} emblem`}
                        width={32}
                        height={32}
                        className="h-full w-full object-cover"
                      />
                    </span>
                    <div className="flex flex-col leading-none">
                      <span className="font-display text-xs font-semibold tracking-[0.22em] text-white">
                        {BRAND.name}
                      </span>
                      <span className="mt-1 flex items-center gap-1.5 text-[11px] text-[#FFE3A0]/80">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#F5C64F]" />
                        {activeNavLabel ? activeNavLabel : "Home"}
                      </span>
                    </div>
                  </Link>

                  <button
                    type="button"
                    onClick={() => setMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/[0.07] text-white/85 ring-1 ring-white/12 transition active:scale-95"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M3 3L11 11M11 3L3 11"
                        stroke="currentColor"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                    </svg>
                  </button>
                </div>

                {/* Thumb-friendly section navigation */}
                <div className="grid max-h-[48vh] grid-cols-2 gap-2 overflow-y-auto">
                  {NAV_LINKS.map((link, idx) => {
                    const sectionKey = link.href.replace("/#", "");
                    const isActive = activeSection === sectionKey;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        onClick={() => setMenuOpen(false)}
                        aria-current={isActive ? "location" : undefined}
                        className={`flex min-h-[60px] flex-col justify-between rounded-2xl border px-3.5 py-2.5 transition active:scale-[0.98] ${
                          isActive
                            ? "border-[#F5C64F]/45 bg-[#F5C64F]/[0.12] text-[#FFE3A0]"
                            : "border-white/[0.07] bg-white/[0.03] text-white/85 hover:bg-white/[0.06]"
                        }`}
                      >
                        <span className="font-display text-[10px] font-semibold tracking-[0.2em] text-[#F5C64F]/80">
                          0{idx + 1}
                        </span>
                        <span className="font-display text-[15px] font-semibold tracking-[-0.01em]">
                          {link.label}
                        </span>
                      </Link>
                    );
                  })}
                </div>

                {/* Primary & Secondary Actions */}
                <div className="mt-3 flex flex-col gap-2">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMenuOpen(false)}
                    className="btn-gold min-h-[46px] w-full rounded-full px-5 py-2.5 text-[13.5px]"
                  >
                    Chat on WhatsApp
                  </a>
                  <a
                    href={`mailto:${BRAND.email}`}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[40px] w-full items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.03] px-4 py-2 text-xs text-white/70 transition active:bg-white/[0.07]"
                  >
                    {BRAND.email}
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>

          {/* Compact mobile scroll hairline inside collapsed island */}
          <span
            aria-hidden="true"
            className={`pointer-events-none absolute inset-x-4 bottom-0 h-[1.5px] overflow-hidden rounded-full transition-opacity duration-200 ${
              menuOpen ? "opacity-0" : "opacity-100"
            }`}
          >
            <span
              ref={mobileProgressRef}
              className="block h-full origin-left bg-gradient-to-r from-[#C8922E] via-[#F5C64F] to-[#FFE3A0] will-change-transform"
              style={{ transform: "scaleX(0)", opacity: 0 }}
            />
          </span>
        </motion.div>
      </header>
    </>
  );
}
