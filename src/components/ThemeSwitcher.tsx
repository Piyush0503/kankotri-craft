"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Palette, Check } from "lucide-react";

export const SITE_THEMES = [
  {
    id: "pearl",
    name: "Pearl White",
    swatch: "#ffffff",
    accent: "#8c5f18",
  },
  {
    id: "ivory",
    name: "Ivory Sandstone",
    swatch: "#f5ecdc",
    accent: "#8c5f18",
  },
  {
    id: "wine",
    name: "Royal Wine",
    swatch: "#2a0e1b",
    accent: "#e6c58f",
  },
  {
    id: "emerald",
    name: "Royal Emerald",
    swatch: "#0f2a24",
    accent: "#e6c27a",
  },
] as const;

export type SiteThemeId = (typeof SITE_THEMES)[number]["id"];

export function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<SiteThemeId>("pearl");

  useEffect(() => {
    document.documentElement.setAttribute("data-site-theme", active);
  }, [active]);

  const current = SITE_THEMES.find((t) => t.id === active) ?? SITE_THEMES[0];

  return (
    <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-2">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="w-52 rounded-2xl border border-[var(--site-border-strong)] bg-[var(--site-surface)] p-2"
          >
            <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--site-muted)]">
              Site Theme
            </div>
            <div className="flex flex-col gap-1">
              {SITE_THEMES.map((theme) => {
                const isSelected = theme.id === active;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => {
                      setActive(theme.id);
                      setOpen(false);
                    }}
                    className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium transition-colors ${
                      isSelected
                        ? "bg-[var(--site-surface-alt)] text-[var(--site-text)]"
                        : "text-[var(--site-muted)] hover:bg-[var(--site-surface-alt)]/60 hover:text-[var(--site-text)]"
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span
                        className="h-4 w-4 rounded-full border border-black/20"
                        style={{ backgroundColor: theme.swatch }}
                      />
                      <span>{theme.name}</span>
                    </span>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 text-[var(--site-accent)]" />
                    )}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="Switch website theme"
        className="flex cursor-pointer items-center gap-2 rounded-full border border-[var(--site-border-strong)] bg-[var(--site-surface)] px-4 py-2.5 text-xs font-semibold text-[var(--site-text)] transition-colors hover:bg-[var(--site-surface-alt)]"
      >
        <span
          className="h-3.5 w-3.5 rounded-full border border-black/20"
          style={{ backgroundColor: current.swatch }}
        />
        <Palette className="h-3.5 w-3.5 text-[var(--site-accent)]" />
        <span>{current.name}</span>
      </button>
    </div>
  );
}
