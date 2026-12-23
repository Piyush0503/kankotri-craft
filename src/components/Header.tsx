"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { MagneticButton } from "@/components/react-bits/MagneticButton";

const NAV_ITEMS = [
  { label: "Live Works", href: "#works" },
  { label: "Tablet View", href: "#tablet-preview" },
  { label: "Theme DNA", href: "#theme-dna" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [activeHash, setActiveHash] = useState("#works");
  const [hoveredHash, setHoveredHash] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);

      const scrollPos = window.scrollY + 180;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const id = NAV_ITEMS[i].href.slice(1);
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(NAV_ITEMS[i].href);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 pt-3.5 sm:px-6"
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 260, damping: 28 }}
        className={`relative mx-auto flex items-center justify-between rounded-full border px-4 transition-colors duration-300 sm:px-5 ${
          scrolled
            ? "max-w-5xl border-[var(--site-border-strong)] bg-[var(--site-header-bg)] py-2 backdrop-blur-md"
            : "max-w-6xl border-[var(--site-border)] bg-[var(--site-header-bg)] py-2.5 backdrop-blur-md"
        }`}
      >
        {/* Brand */}
        <a href="#" className="group flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--site-border-strong)] bg-[var(--site-surface-alt)]">
            <svg
              viewBox="0 0 32 32"
              className="h-4.5 w-4.5 text-[var(--site-accent)] transition-transform duration-500 group-hover:rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path d="M16 3 L20 12 L29 16 L20 20 L16 29 L12 20 L3 16 L12 12 Z" />
              <circle cx="16" cy="16" r="2.8" fill="currentColor" />
            </svg>
          </div>
          <span className="font-editorial text-lg font-semibold tracking-wide text-[var(--site-text)] sm:text-xl">
            Kankotri <span className="text-[var(--site-accent)]">Crafts</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav
          onMouseLeave={() => setHoveredHash(null)}
          className="hidden items-center gap-0.5 rounded-full border border-[var(--site-border)] bg-[var(--site-surface-alt)] p-1 md:flex"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeHash === item.href;
            const isHovered = hoveredHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={() => setHoveredHash(item.href)}
                onClick={() => setActiveHash(item.href)}
                className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-200 ${
                  isActive
                    ? "text-[var(--site-text)]"
                    : "text-[var(--site-muted)] hover:text-[var(--site-text)]"
                }`}
              >
                {isHovered && !isActive && (
                  <motion.span
                    layoutId="hoverNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[var(--site-surface)]/70"
                  />
                )}
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[var(--site-border-strong)] bg-[var(--site-surface)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <div className="hidden sm:block">
            <MagneticButton
              href="#contact"
              className="group gap-1.5 rounded-full bg-[var(--site-accent)] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[var(--site-accent-fg)] transition-opacity hover:opacity-90"
            >
              <span>Book Design</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticButton>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--site-border-strong)] bg-[var(--site-surface)] text-[var(--site-accent)] md:hidden"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="glass-panel mx-auto mt-2.5 max-w-6xl rounded-2xl p-3 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeHash === item.href;
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => {
                      setActiveHash(item.href);
                      setMobileOpen(false);
                    }}
                    className={`rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[var(--site-surface-alt)] text-[var(--site-text)]"
                        : "text-[var(--site-muted)] hover:bg-[var(--site-surface-alt)]/60"
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-xl bg-[var(--site-accent)] px-4 py-2.5 text-sm font-semibold text-[var(--site-accent-fg)]"
              >
                <span>Start Your Digital Kankotri</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
