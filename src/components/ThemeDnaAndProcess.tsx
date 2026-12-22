"use client";

import { motion } from "motion/react";
import { Palette, Type, Layers, Sparkles } from "lucide-react";
import { HERITAGE_THEMES, CRAFT_STEPS } from "@/data/kankotri-data";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";

export function ThemeDnaAndProcess() {
  return (
    <>
      {/* Theme DNA & Typography Analysis */}
      <section id="theme-dna" className="relative z-10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e6c58f]">
              Design System Architecture
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#fbf3ea] sm:text-5xl">
              Analyzed Themes, Colors &amp; Fonts
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-sm text-[#dfd0c0]/80 sm:text-base">
              Every Kankotri template is engineered with culturally resonant
              royal palettes, high-contrast ivory readability, and multi-script
              typography.
            </p>
          </motion.div>

          {/* Heritage Palette Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {HERITAGE_THEMES.map((theme, i) => (
              <motion.div
                key={theme.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
              >
                <SpotlightCard className="p-5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Palette className="h-4 w-4 text-[#e6c58f]" />
                      <h3 className="font-editorial text-xl font-semibold text-[#fbf3ea]">
                        {theme.name}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[#e6c58f]/25 bg-[#12070d]/70 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-wider text-[#e6c58f]">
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
                          className="h-10 w-full rounded-xl border border-white/15"
                          style={{ backgroundColor: sw.hex }}
                        />
                        <div className="mt-1.5 text-[10px] text-[#dfd0c0]/75">
                          {sw.label}
                        </div>
                        <code className="text-[10px] text-[#e6c58f]">
                          {sw.hex}
                        </code>
                      </div>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>

          {/* Font Pairing Strip */}
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e6c58f]">
                <Type className="h-4 w-4" />
                <span>Editorial Display</span>
              </div>
              <p className="font-editorial mt-3 text-3xl font-semibold text-[#fbf3ea]">
                Cormorant Garamond
              </p>
              <p className="mt-2 text-xs text-[#dfd0c0]/80">
                High-contrast luxury serif for couple names, headings, and
                ceremony titles.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e6c58f]">
                <Sparkles className="h-4 w-4" />
                <span>Gujarati Heritage</span>
              </div>
              <p className="font-gujarati mt-3 text-2xl font-bold text-[#fbf3ea]">
                શુભ વિવાહ • Noto Serif
              </p>
              <p className="mt-2 text-xs text-[#dfd0c0]/80">
                Crisp Gujarati script pairing from both Priya &amp; Anup and
                Sagar Invitation repositories.
              </p>
            </SpotlightCard>

            <SpotlightCard className="p-6">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#e6c58f]">
                <Layers className="h-4 w-4" />
                <span>Calligraphic Script</span>
              </div>
              <p className="font-script mt-3 text-3xl text-[#e6c58f]">
                Great Vibes &amp; Jakarta
              </p>
              <p className="mt-2 text-xs text-[#dfd0c0]/80">
                Flowing wedding script paired with Plus Jakarta Sans for clean
                UI details and timelines.
              </p>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* 4-Step Craft Process */}
      <section id="process" className="relative z-10 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-12 text-center"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#e6c58f]">
              From Concept to Celebration
            </span>
            <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#fbf3ea] sm:text-5xl">
              How We Craft Your Digital Kankotri
            </h2>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CRAFT_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
              >
                <SpotlightCard className="h-full p-6">
                  <span className="font-editorial text-4xl font-bold text-[#e6c58f]/35">
                    {item.step}
                  </span>
                  <h3 className="font-editorial mt-3 text-2xl font-semibold text-[#fbf3ea]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#dfd0c0]/80">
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
