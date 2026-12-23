"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sparkles, ArrowUpRight } from "lucide-react";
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
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -28, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 pt-4 sm:px-6"
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-6 ${
          scrolled
            ? "glass-panel shadow-[0_12px_36px_rgba(78,52,24,0.12)]"
            : "border border-[#8c5f18]/18 bg-[#fdf9f1]/75 backdrop-blur-md"
        }`}
      >
        {/* Brand */}
        <a href="#" className="group flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-full border border-[#8c5f18]/35 bg-gradient-to-br from-[#fdf9f1] to-[#e6d7be] shadow-inner">
            <svg
              viewBox="0 0 32 32"
              className="h-5 w-5 text-[#8c5f18] transition-transform duration-500 group-hover:rotate-45"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M16 3 L20 12 L29 16 L20 20 L16 29 L12 20 L3 16 L12 12 Z" />
              <circle cx="16" cy="16" r="3" fill="currentColor" />
            </svg>
          </div>
          <div className="leading-tight">
            <span className="font-editorial block text-lg font-semibold tracking-wide text-[#2b1e14]">
              Kankotri <span className="text-[#8c5f18]">Crafts</span>
            </span>
            {/* <span className="font-gujarati block text-[10px] tracking-wider text-[#734912]/85">
              શ્રી ગણેશાય નમઃ • શુભ વિવાહ
            </span> */}
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeHash === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setActiveHash(item.href)}
                className="relative rounded-full px-4 py-1.5 text-sm font-medium text-[#5c4632] transition-colors hover:text-[#2b1e14]"
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: "spring", stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full border border-[#8c5f18]/30 bg-[#8c5f18]/10"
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
              className="gap-2 rounded-full bg-gradient-to-r from-[#8c5f18] to-[#6e470c] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#fffdf8] shadow-[0_8px_24px_rgba(140,95,24,0.22)] transition-shadow hover:shadow-[0_12px_30px_rgba(140,95,24,0.34)]"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Book Design</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </MagneticButton>
          </div>

          <button
            type="button"
            aria-label="Toggle Menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#8c5f18]/30 bg-[#fdf9f1] text-[#8c5f18] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25 }}
            className="glass-panel mx-auto mt-3 max-w-6xl rounded-3xl p-4 shadow-xl md:hidden"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveHash(item.href);
                    setMobileOpen(false);
                  }}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-[#2b1e14] transition-colors hover:bg-[#8c5f18]/10"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#8c5f18] to-[#6e470c] px-4 py-3 text-sm font-semibold text-[#fffdf8]"
              >
                <Sparkles className="h-4 w-4" />
                <span>Start Your Digital Kankotri</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
