"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  ArrowDownRight,
  ChevronDown,
  Globe2,
  Sparkles,
  Tablet,
} from "lucide-react";
import { BlurText } from "@/components/react-bits/BlurText";
import { MagneticButton } from "@/components/react-bits/MagneticButton";
import { CountUp } from "@/components/react-bits/CountUp";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { KANKOTRI_PROJECTS } from "@/data/kankotri-data";

const FLOATING_SPARKS = [
  { left: "12%", top: "22%", delay: 0, duration: 5.5, size: 5 },
  { left: "84%", top: "18%", delay: 0.8, duration: 6.2, size: 4 },
  { left: "20%", top: "68%", delay: 1.4, duration: 5.8, size: 4 },
  { left: "78%", top: "62%", delay: 0.4, duration: 6.5, size: 5 },
  { left: "50%", top: "14%", delay: 1.1, duration: 5.2, size: 3 },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const mandalaY = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const mandalaScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const mandalaOpacity = useTransform(scrollYProgress, [0, 0.8], [0.08, 0.02]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden pt-32 pb-16 sm:pt-40 sm:pb-24"
    >
      {/* Scroll-linked Parallax Heritage Mandala */}
      <motion.div
        aria-hidden="true"
        style={{ y: mandalaY, scale: mandalaScale, opacity: mandalaOpacity }}
        className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2"
      >
        <svg
          viewBox="0 0 400 400"
          className="animate-slow-spin h-[680px] w-[680px] text-[#e6c58f]"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.8"
        >
          <circle cx="200" cy="200" r="180" strokeDasharray="4 6" />
          <circle cx="200" cy="200" r="145" />
          <circle cx="200" cy="200" r="105" strokeDasharray="2 5" />
          <circle cx="200" cy="200" r="65" />
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i * 360) / 16;
            return (
              <g key={i} transform={`rotate(${angle} 200 200)`}>
                <path d="M200 20 Q218 65 200 105 Q182 65 200 20 Z" />
                <line x1="200" y1="135" x2="200" y2="180" />
              </g>
            );
          })}
        </svg>
      </motion.div>

      {/* Subtle Floating Gold Stardust */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {FLOATING_SPARKS.map((spark, i) => (
          <motion.span
            key={i}
            animate={{
              y: [0, -18, 0],
              opacity: [0.25, 0.85, 0.25],
              scale: [0.9, 1.25, 0.9],
            }}
            transition={{
              duration: spark.duration,
              delay: spark.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            style={{
              left: spark.left,
              top: spark.top,
              width: spark.size,
              height: spark.size,
            }}
            className="absolute rounded-full bg-[#e6c58f] shadow-[0_0_12px_rgba(230,197,143,0.8)]"
          />
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
        {/* Centered Gujarati Blessing & Brand Name */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 flex flex-col items-center justify-center text-center"
        >
          <span className="font-gujarati text-lg font-medium tracking-wide text-[#e6c58f] sm:text-xl">
            ॥ શ્રી ગણેશાય નમઃ ॥
          </span>
          <span className="shiny-text font-editorial mt-2 text-lg font-semibold uppercase tracking-[0.28em] sm:text-xl">
            Kankotri Crafts
          </span>
          <span className="font-script mt-1 text-2xl text-[#f2a7b5] sm:text-3xl">
            Bespoke Wedding Stories
          </span>
        </motion.div>

        {/* Main Editorial Headline with BlurText */}
        <h1 className="font-editorial mx-auto max-w-4xl text-4xl font-semibold leading-[1.1] tracking-tight text-[#fbf3ea] sm:text-6xl lg:text-7xl">
          <BlurText
            text="Royal Digital Kankotri for Timeless Celebrations"
            className="justify-center"
            stagger={0.045}
          />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#dfd0c0]/85 sm:text-lg"
        >
          From scalloped Gujarati storybook invitations to multi-theme royal
          emerald haveli experiences—we design and craft interactive wedding
          websites with fluid animations, royal typography, and authentic
          cultural artistry.
        </motion.p>

        {/* Dual CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#works"
            className="gap-2.5 rounded-full bg-gradient-to-r from-[#e6c58f] via-[#f0d6a7] to-[#c99b52] px-7 py-3.5 text-sm font-semibold text-[#1a0912] shadow-[0_12px_36px_rgba(230,197,143,0.3)] transition-all hover:shadow-[0_16px_44px_rgba(230,197,143,0.5)]"
          >
            <Globe2 className="h-4 w-4" />
            <span>Explore Live Works</span>
            <ArrowDownRight className="h-4 w-4" />
          </MagneticButton>

          <MagneticButton
            href="#tablet-preview"
            className="gap-2.5 rounded-full border border-[#e6c58f]/35 bg-[#28101c]/70 px-7 py-3.5 text-sm font-medium text-[#fbf3ea] backdrop-blur-md transition-colors hover:border-[#e6c58f]/70 hover:bg-[#381628]"
          >
            <Tablet className="h-4 w-4 text-[#e6c58f]" />
            <span>See Tablet &amp; Mobile Preview</span>
          </MagneticButton>
        </motion.div>

        {/* Interactive Levitating Mini-Kankotri Cards */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mt-12 grid max-w-3xl gap-4 sm:grid-cols-2"
        >
          {KANKOTRI_PROJECTS.map((item, idx) => (
            <motion.a
              key={item.id}
              href="#works"
              animate={{ y: idx === 0 ? [0, -5, 0] : [0, 5, 0] }}
              transition={{
                duration: 5.5,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              whileHover={{ scale: 1.025, y: -4 }}
              className="group relative flex items-center justify-between overflow-hidden rounded-2xl border border-[#e6c58f]/25 p-4 text-left backdrop-blur-md transition-colors hover:border-[#e6c58f]/60"
              style={{
                background: `linear-gradient(135deg, ${item.previewColors.bg}ee, ${item.previewColors.card}dd)`,
              }}
            >
              <div>
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-widest text-[#e6c58f]">
                  <Sparkles className="h-3 w-3" />
                  <span>{item.themeName}</span>
                </span>
                <div className="font-editorial mt-1 text-xl font-semibold text-[#fbf3ea]">
                  {item.title}
                </div>
                <div className="font-gujarati text-xs text-[#e6c58f]/85">
                  {item.gujaratiTitle}
                </div>
              </div>
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#e6c58f]/35 bg-black/25 text-[#e6c58f] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                <ArrowDownRight className="h-4 w-4" />
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Animated Diamond Rule */}
        <div className="diamond-rule mx-auto mt-12 max-w-md text-[#e6c58f]">
          <span className="h-2.5 w-2.5 rotate-45 bg-[#e6c58f]" />
        </div>

        {/* Studio Metrics Bar with SpotlightCard */}
        <div className="mx-auto mt-9 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            { value: 2, suffix: "+", label: "Flagship Live Works" },
            { value: 8, suffix: "+", label: "Heritage Color Themes" },
            { value: 100, suffix: "%", label: "Tablet & Mobile Ready" },
            { value: 60, suffix: "fps", label: "Silky Animations" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <SpotlightCard className="rounded-2xl px-4 py-5">
                <div className="font-editorial text-3xl font-bold text-[#e6c58f] sm:text-4xl">
                  <CountUp to={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1 text-xs font-medium uppercase tracking-wider text-[#dfd0c0]/75">
                  {stat.label}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>

        {/* Smooth Scroll Cue */}
        <motion.a
          href="#works"
          aria-label="Scroll to live works"
          animate={{ y: [0, 7, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="mt-12 inline-flex flex-col items-center gap-1 text-[11px] font-medium uppercase tracking-[0.22em] text-[#e6c58f]/70 transition-colors hover:text-[#e6c58f]"
        >
          <span>Scroll to Explore</span>
          <ChevronDown className="h-4 w-4" />
        </motion.a>
      </div>
    </section>
  );
}
