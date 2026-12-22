"use client";

import { useState, type PointerEvent } from "react";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "motion/react";
import { Calendar, Globe2, Sparkles, Tablet } from "lucide-react";
import { MagneticButton } from "@/components/react-bits/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
};

const STATS = [
  ["2+", "Live Works"],
  ["8+", "Colour Themes"],
  ["100%", "Tablet & Mobile Ready"],
];

const HERO_PALETTES = [
  {
    id: "wine",
    name: "Royal Wine",
    bg: "#2a0e1b",
    bgDeep: "#14060d",
    accent: "#e6c58f",
    rose: "#f2a7b5",
    couple: "Priya & Anupkumar",
    gujarati: "ચિ. પ્રિયા અને ચિ. અનુપકુમાર",
    date: "29 Jan 2027",
  },
  {
    id: "emerald",
    name: "Royal Emerald",
    bg: "#12342c",
    bgDeep: "#091b17",
    accent: "#e6c27a",
    rose: "#f2a7b5",
    couple: "Sagar Royal Heritage",
    gujarati: "શુભ લગ્ન આમંત્રણ",
    date: "Winter Muhurat",
  },
  {
    id: "peacock",
    name: "Peacock Sapphire",
    bg: "#132642",
    bgDeep: "#091221",
    accent: "#ecc982",
    rose: "#f0adc0",
    couple: "Aarav & Meera",
    gujarati: "શુભ વિવાહ કંકોત્રી",
    date: "14 Feb 2027",
  },
];

function Diya({ delay }: { delay: number }) {
  return (
    <span aria-hidden="true" className="flex flex-col items-center">
      <motion.span
        className="h-4 w-2.5 origin-bottom rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#e8641a] to-[#ffd45c] shadow-[0_0_16px_5px_rgba(255,175,60,0.45)]"
        animate={{
          scaleY: [1, 1.18, 0.92, 1.1, 1],
          scaleX: [1, 0.92, 1.06, 0.96, 1],
          rotate: [0, -3, 3, -2, 0],
        }}
        transition={{
          duration: 1.4,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <span className="h-2.5 w-7 rounded-b-full bg-gradient-to-b from-[#d99b43] to-[#8c521b]" />
    </span>
  );
}

function RoyalKankotriHeroCard() {
  const [paletteIdx, setPaletteIdx] = useState(0);
  const reduce = useReducedMotion();
  const active = HERO_PALETTES[paletteIdx];

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(x, { stiffness: 90, damping: 20 });
  const rotateX = useSpring(y, { stiffness: 90, damping: 20 });

  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 10);
    y.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
  }

  return (
    <div
      className="mx-auto w-full max-w-[360px] px-2"
      style={{ perspective: 1300 }}
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      >
        <motion.div
          onPointerMove={tilt}
          onPointerLeave={() => {
            x.set(0);
            y.set(0);
          }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          animate={{
            background: `radial-gradient(circle at 50% 28%, ${active.bg} 0%, ${active.bgDeep} 100%)`,
          }}
          transition={{ duration: 0.55 }}
          className="relative aspect-[3/4.1] w-full overflow-hidden rounded-t-[175px] rounded-b-3xl border border-[#e6c58f]/40 p-6 text-center shadow-[0_32px_90px_rgba(0,0,0,0.75),0_0_55px_rgba(230,197,143,0.14)]"
        >
          {/* Double Gold Filigree Arch Border */}
          <div className="pointer-events-none absolute inset-3 rounded-t-[164px] rounded-b-2xl border border-[#e6c58f]/45" />
          <div className="pointer-events-none absolute inset-4.5 rounded-t-[156px] rounded-b-xl border border-[#e6c58f]/18" />

          {/* Subtle Rotating Mandala behind Card Content */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="animate-slow-spin pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 text-[#e6c58f] opacity-[0.07]"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          >
            <circle cx="100" cy="100" r="88" strokeDasharray="3 4" />
            <circle cx="100" cy="100" r="64" />
            <circle cx="100" cy="100" r="40" strokeDasharray="2 3" />
          </svg>

          {/* Drifting Gold Sparkles */}
          {!reduce && (
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              {[
                { left: "22%", top: "28%", d: 0 },
                { left: "76%", top: "24%", d: 0.9 },
                { left: "26%", top: "68%", d: 1.5 },
                { left: "72%", top: "64%", d: 0.4 },
              ].map((s, idx) => (
                <motion.span
                  key={idx}
                  animate={{ y: [0, -10, 0], opacity: [0.25, 0.85, 0.25] }}
                  transition={{
                    duration: 3.4 + idx * 0.4,
                    delay: s.d,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  style={{ left: s.left, top: s.top }}
                  className="absolute h-1.5 w-1.5 rounded-full bg-[#e6c58f]"
                />
              ))}
            </div>
          )}

          {/* Inner Kankotri Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-between pt-6 pb-2">
            {/* Top Crown Emblem + Blessing */}
            <div className="flex flex-col items-center">
              <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border border-[#e6c58f]/45 bg-[#e6c58f]/10 text-[#e6c58f]">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="font-gujarati text-xs font-medium tracking-wider text-[#e6c58f]">
                ॥ શ્રી ગણેશાય નમઃ ॥
              </span>
            </div>

            {/* Center Couple & Calligraphy */}
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="my-auto px-2"
            >
              <p className="font-gujarati shiny-text text-5xl font-bold leading-snug">
                પધારો
              </p>
              <h2 className="font-editorial mt-2 text-2xl font-semibold text-[#fbf3ea] sm:text-3xl">
                {active.couple}
              </h2>
              <p
                className="font-gujarati mt-1 text-xs font-medium"
                style={{ color: active.rose }}
              >
                {active.gujarati}
              </p>

              <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[#e6c58f]/30 bg-black/25 px-3.5 py-1 text-[11px] font-medium text-[#e6c58f]">
                <Calendar className="h-3 w-3" />
                <span>{active.date}</span>
              </div>
            </motion.div>

            {/* Bottom Diyas + Interactive Theme Switcher */}
            <div className="w-full">
              <div className="mb-3 flex items-center justify-between px-6">
                <Diya delay={0} />
                <span className="font-script text-xl text-[#e6c58f]/90">
                  Shubh Vivah
                </span>
                <Diya delay={0.5} />
              </div>

              <div className="flex items-center justify-center gap-2 border-t border-[#e6c58f]/15 pt-3">
                {HERO_PALETTES.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPaletteIdx(idx)}
                    aria-label={`Preview ${p.name} theme`}
                    title={p.name}
                    className={`h-5 w-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
                      paletteIdx === idx
                        ? "scale-110 border-[#e6c58f] shadow-[0_0_10px_rgba(230,197,143,0.6)]"
                        : "border-white/30"
                    }`}
                    style={{ backgroundColor: p.bg }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <p className="mt-4 text-center text-xs font-medium tracking-wider text-[#e6c58f]/75 uppercase">
        Interactive Kankotri • Switch Themes Live
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
        {/* Soft warm glow behind the hero card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_74%_45%,rgba(230,197,143,0.14),transparent_55%)]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            variants={list}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            <motion.p
              variants={item}
              className="font-gujarati text-sm tracking-wide text-[#e6c58f] sm:text-base"
            >
              ॥ શ્રી ગણેશાય નમઃ ॥
            </motion.p>

            <motion.p
              variants={item}
              className="font-script mt-1 text-3xl text-[#f2a7b5]"
            >
              Kankotri Crafts
            </motion.p>

            <motion.h1
              variants={item}
              className="font-editorial mt-3 text-4xl font-semibold leading-[1.1] tracking-tight text-[#fbf3ea] sm:text-6xl"
            >
              Royal Digital Kankotri for Timeless Celebrations
            </motion.h1>

            <motion.p
              variants={item}
              className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-[#dfd0c0]/85 sm:text-lg lg:mx-0"
            >
              Interactive wedding websites with Gujarati artistry, royal
              typography, and fluid animation—crafted for your family’s
              celebration.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-9 flex flex-wrap justify-center gap-4 lg:justify-start"
            >
              <MagneticButton
                href="#works"
                className="gap-2.5 rounded-full bg-gradient-to-r from-[#e6c58f] to-[#c99b52] px-7 py-3.5 text-sm font-semibold text-[#1a0912] shadow-[0_10px_30px_rgba(230,197,143,0.28)] transition-all hover:shadow-[0_14px_40px_rgba(230,197,143,0.45)]"
              >
                <Globe2 className="h-4 w-4" />
                <span>Explore Live Works</span>
              </MagneticButton>
              <MagneticButton
                href="#tablet-preview"
                className="gap-2.5 rounded-full border border-[#e6c58f]/35 bg-[#28101c]/65 px-7 py-3.5 text-sm font-medium text-[#fbf3ea] transition-colors hover:border-[#e6c58f]"
              >
                <Tablet className="h-4 w-4 text-[#e6c58f]" />
                <span>See Tablet &amp; Mobile Preview</span>
              </MagneticButton>
            </motion.div>

            <motion.dl
              variants={item}
              className="mt-12 flex justify-center gap-8 border-t border-[#e6c58f]/20 pt-6 lg:justify-start"
            >
              {STATS.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-sm text-[#dfd0c0]/70">{label}</dt>
                  <dd className="font-editorial text-3xl text-[#e6c58f]">
                    {value}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <RoyalKankotriHeroCard />
        </div>
      </section>
    </MotionConfig>
  );
}
