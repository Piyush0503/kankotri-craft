"use client";

import { motion } from "motion/react";
import { ArrowDownRight, Tablet, Sparkles, Globe2 } from "lucide-react";
import { BlurText } from "@/components/react-bits/BlurText";
import { MagneticButton } from "@/components/react-bits/MagneticButton";
import { CountUp } from "@/components/react-bits/CountUp";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* Rotating heritage mandala watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 opacity-[0.07]"
      >
        <svg
          viewBox="0 0 400 400"
          className="animate-slow-spin h-[640px] w-[640px] text-[#e6c58f]"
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
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
        {/* Shiny React Bits badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#e6c58f]/30 bg-[#28101c]/75 px-4 py-1.5 backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#e6c58f]" />
          <span className="shiny-text text-xs font-semibold uppercase tracking-[0.2em]">
            Global Digital Kankotri Studio
          </span>
        </motion.div>

        {/* Gujarati & Script Heritage Accent */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-gujarati mb-3 text-base text-[#e6c58f]/90 sm:text-lg"
        >
          શ્રી ગણેશાય નમઃ &nbsp;•&nbsp;{" "}
          <span className="font-script text-2xl text-[#f2a7b5] sm:text-3xl">
            Bespoke Wedding Stories
          </span>
        </motion.p>

        {/* Main Editorial Headline with BlurText */}
        <h1 className="font-editorial mx-auto max-w-4xl text-4xl font-semibold leading-[1.08] tracking-tight text-[#fbf3ea] sm:text-6xl lg:text-7xl">
          <BlurText text="Royal Digital Kankotri Experiences Crafted for Global Celebrations" />
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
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
          transition={{ duration: 0.7, delay: 0.48 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton
            href="#works"
            className="gap-2.5 rounded-full bg-gradient-to-r from-[#e6c58f] via-[#f0d6a7] to-[#c99b52] px-7 py-3.5 text-sm font-semibold text-[#1a0912] shadow-[0_12px_36px_rgba(230,197,143,0.3)] transition-all hover:shadow-[0_16px_44px_rgba(230,197,143,0.45)]"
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

        {/* Animated Diamond Rule */}
        <div className="diamond-rule mx-auto mt-14 max-w-md text-[#e6c58f]">
          <span className="h-2.5 w-2.5 rotate-45 bg-[#e6c58f]" />
        </div>

        {/* Studio Metrics Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-10 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4"
        >
          {[
            { value: 2, suffix: "+", label: "Flagship Live Works" },
            { value: 8, suffix: "+", label: "Heritage Color Themes" },
            { value: 100, suffix: "%", label: "Tablet & Mobile Ready" },
            { value: 60, suffix: "fps", label: "Silky Animations" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-[#e6c58f]/15 bg-[#1d0b14]/75 px-4 py-5 backdrop-blur-sm"
            >
              <div className="font-editorial text-3xl font-bold text-[#e6c58f] sm:text-4xl">
                <CountUp to={stat.value} suffix={stat.suffix} />
              </div>
              <div className="mt-1 text-xs font-medium uppercase tracking-wider text-[#dfd0c0]/75">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
