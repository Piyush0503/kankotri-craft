"use client";

import { motion } from "motion/react";
import { Palette, Type, Layers, Sparkles } from "lucide-react";
import { HERITAGE_THEMES, CRAFT_STEPS } from "@/data/kankotri-data";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";

export function ThemeDnaAndProcess() {
  return (
    <>
      <section id="theme-dna" className="relative z-10 py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="mb-10 text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--site-accent)]">
              Design System Architecture
            </span>
            <h2 className="font-editorial mt-2.5 text-3xl font-semibold text-[var(--site-text)] sm:text-5xl">
              Themes, Colors &amp; Fonts
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-[var(--site-muted)] sm:text-base">
              Every Kankotri template is crafted with culturally resonant royal
              palettes, crisp readability, and multi-script typography.
            </p>
          </motion.div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HERITAGE_THEMES.map((theme, i) => (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: i * 0.05 }}
              >
                <SpotlightCard className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Palette className="h-4 w-4 text-[var(--site-accent)]" />
                      <h3 className="font-editorial text-xl font-semibold text-[var(--site-text)]">
                        {theme.name}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[var(--site-border)] bg-[var(--site-surface-alt)] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[var(--site-accent)]">
                      {theme.badge}
                    </span>
                  </div>

                  <div className="mt-4 flex gap-2">
                    {[
                      { label: "Canvas", hex: theme.bg },
                      { label: "Surface", hex: theme.card },
                      { label: "Accent", hex: theme.accent },
                      { label: "Text", hex: theme.cream },
                    ].map((sw) => (
                      <div key={sw.label} className="flex-1">
                        <div
                          className="h-10 w-full rounded-xl border border-black/10"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <div className="mt-1.5 text-[10px] text-[var(--site-muted)]">
                          {sw.label}
                        </div>
                        <code className="text-[10px] font-medium text-[var(--site-accent)]">
                          {sw.hex}
                        </code>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--site-accent)]">
                <Type className="h-4 w-4" />
                <span>Editorial Display</span>
              </div>
              <p className="font-editorial mt-3 text-3xl font-semibold text-[var(--site-text)]">
                Cormorant Garamond
              </p>
              <p className="mt-2 text-xs text-[var(--site-muted)]">
                High-contrast luxury serif for couple names, headings, and
                ceremony titles.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--site-accent)]">
                <Sparkles className="h-4 w-4" />
                <span>Gujarati Heritage</span>
              </div>
              <p className="font-gujarati mt-3 text-2xl font-bold text-[var(--site-text)]">
                શુભ વિવાહ • Noto Serif
              </p>
              <p className="mt-2 text-xs text-[var(--site-muted)]">
                Crisp Gujarati script pairing across traditional Kankotri
                ceremonies.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--site-accent)]">
                <Layers className="h-4 w-4" />
                <span>Calligraphic Script</span>
              </div>
              <p className="font-script mt-3 text-3xl text-[var(--site-accent)]">
                Great Vibes &amp; Jakarta
              </p>
              <p className="mt-2 text-xs text-[var(--site-muted)]">
                Flowing wedding script paired with Plus Jakarta Sans for clean
                timelines and details.
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      <section id="process" className="relative z-10 py-14 sm:py-18">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55 }}
            className="mb-10 text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--site-accent)]">
              From Concept to Celebration
            </span>
            <h2 className="font-editorial mt-2.5 text-3xl font-semibold text-[var(--site-text)] sm:text-5xl">
              How We Craft Your Digital Kankotri
            </h2>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFT_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
              >
                <SpotlightCard className="h-full p-6">
                  <span className="font-editorial text-4xl font-bold text-[var(--site-accent)]/40">
                    {item.step}
                  </span>
                  <h3 className="font-editorial mt-3 text-2xl font-semibold text-[var(--site-text)]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--site-muted)]">
                    {item.desc}
                  </p>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
