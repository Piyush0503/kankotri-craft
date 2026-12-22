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
import {
  CheckCircle2,
  Globe2,
  MapPin,
  Music,
  Sparkles,
  Tablet,
} from "lucide-react";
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
  ["48h", "Custom Launch"],
];

const HERO_FEATURES = [
  { icon: Sparkles, label: "Gujarati & English" },
  { icon: Music, label: "Shehnai & Curtain" },
  { icon: MapPin, label: "Venue Maps & RSVP" },
  { icon: CheckCircle2, label: "WhatsApp Ready" },
];

const HERO_PALETTES = [
  {
    id: "ivory",
    name: "Ivory Sandstone",
    bg: "#fdf9f1",
    bgDeep: "#efe3cf",
    text: "#2b1e14",
    accent: "#8c5f18",
    rose: "#8a2c3d",
    dot: "#e6d7be",
  },
  {
    id: "wine",
    name: "Royal Wine",
    bg: "#2a0e1b",
    bgDeep: "#14060d",
    text: "#fbf3ea",
    accent: "#e6c58f",
    rose: "#f2a7b5",
    dot: "#2a0e1b",
  },
  {
    id: "emerald",
    name: "Royal Emerald",
    bg: "#12342c",
    bgDeep: "#091b17",
    text: "#f6f1e4",
    accent: "#e6c27a",
    rose: "#f2a7b5",
    dot: "#12342c",
  },
];

function Diya({ delay }: { delay: number }) {
  return (
    <span aria-hidden="true" className="flex flex-col items-center">
      <motion.span
        className="h-4 w-2.5 origin-bottom rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#d95f18] to-[#ffd45c] shadow-[0_0_14px_4px_rgba(217,130,30,0.4)]"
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
      <span className="h-2.5 w-7 rounded-b-full bg-gradient-to-b from-[#b97d32] to-[#7a4b14]" />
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
          className="relative aspect-[3/4.1] w-full overflow-hidden rounded-t-[175px] rounded-b-3xl border border-[#8c5f18]/35 p-6 text-center shadow-[0_28px_75px_rgba(78,52,24,0.18)]"
        >
          {/* Double Bronze/Gold Filigree Arch Border */}
          <div
            className="pointer-events-none absolute inset-3 rounded-t-[164px] rounded-b-2xl border"
            style={{ borderColor: `${active.accent}66` }}
          />
          <div
            className="pointer-events-none absolute inset-4.5 rounded-t-[156px] rounded-b-xl border"
            style={{ borderColor: `${active.accent}2e` }}
          />

          {/* Subtle Rotating Mandala */}
          <svg
            aria-hidden="true"
            viewBox="0 0 200 200"
            className="animate-slow-spin pointer-events-none absolute top-1/2 left-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 opacity-[0.09]"
            style={{ color: active.accent }}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.8"
          >
            <circle cx="100" cy="100" r="88" strokeDasharray="3 4" />
            <circle cx="100" cy="100" r="64" />
            <circle cx="100" cy="100" r="40" strokeDasharray="2 3" />
          </svg>

          {/* Inner Kankotri Content */}
          <div className="relative z-10 flex h-full flex-col items-center justify-between pt-6 pb-2">
            {/* Top Crown Emblem + Blessing */}
            <div className="flex flex-col items-center">
              <div
                className="mb-2 flex h-10 w-10 items-center justify-center rounded-full border"
                style={{
                  borderColor: `${active.accent}66`,
                  backgroundColor: `${active.accent}18`,
                  color: active.accent,
                }}
              >
                <Sparkles className="h-4 w-4" />
              </div>
              <span
                className="font-gujarati text-xs font-medium tracking-wider"
                style={{ color: active.accent }}
              >
                ॥ શ્રી ગણેશાય નમઃ ॥
              </span>
            </div>

            {/* Center Gujarati Blessing & Invitation */}
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="my-auto px-2"
            >
              <p
                className="font-gujarati text-6xl font-bold leading-snug"
                style={{ color: active.accent }}
              >
                પધારો
              </p>
              <p
                className="font-gujarati mt-2 text-lg font-medium tracking-wide"
                style={{ color: active.rose }}
              >
                શુભ વિવાહ
              </p>
              <p
                className="font-editorial mt-2 text-base italic opacity-85"
                style={{ color: active.text }}
              >
                You are warmly invited
              </p>
            </motion.div>

            {/* Bottom Diyas + Interactive Theme Switcher */}
            <div className="w-full">
              <div className="mb-3 flex items-center justify-between px-6">
                <Diya delay={0} />
                <span
                  className="font-script text-xl"
                  style={{ color: active.accent }}
                >
                  Shubh Vivah
                </span>
                <Diya delay={0.5} />
              </div>

              <div
                className="flex items-center justify-center gap-2 border-t pt-3"
                style={{ borderColor: `${active.accent}25` }}
              >
                {HERO_PALETTES.map((p, idx) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPaletteIdx(idx)}
                    aria-label={`Preview ${p.name} theme`}
                    title={p.name}
                    className={`h-5 w-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
                      paletteIdx === idx
                        ? "scale-110 border-[#8c5f18] shadow-md"
                        : "border-[#8c5f18]/30"
                    }`}
                    style={{ backgroundColor: p.dot }}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      <p className="mt-4 text-center text-xs font-medium tracking-wider text-[#734912]/80 uppercase">
        Interactive Kankotri • Switch Themes Live
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden pt-26 pb-12 sm:pt-32 sm:pb-16">
        {/* Soft warm glow behind the hero card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_74%_45%,rgba(140,95,24,0.12),transparent_55%)]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            variants={list}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >

            <motion.h1
              variants={item}
              className="font-editorial mt-4 text-4xl font-semibold leading-[1.08] tracking-tight text-[#2b1e14] sm:text-6xl"
            >
              Royal Digital Kankotri for Timeless Celebrations
            </motion.h1>

            <motion.p
              variants={item}
              className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#5c4632] sm:text-lg lg:mx-0"
            >
              Interactive wedding websites with Gujarati artistry, royal
              typography, and fluid animation—crafted for your family’s
              celebration across phones, tablets, and desktops worldwide.
            </motion.p>

            {/* Included Capabilities Pills */}
            <motion.div
              variants={item}
              className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {HERO_FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <span
                    key={feat.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8c5f18]/20 bg-[#fdf9f1]/85 px-3 py-1 text-xs font-medium text-[#2b1e14]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#8c5f18]" />
                    <span>{feat.label}</span>
                  </span>
                );
              })}
            </motion.div>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap justify-center gap-4 lg:justify-start"
            >
              <MagneticButton
                href="#works"
                className="gap-2.5 rounded-full bg-gradient-to-r from-[#8c5f18] to-[#6e470c] px-7 py-3.5 text-sm font-semibold text-[#fffdf8] shadow-[0_10px_28px_rgba(140,95,24,0.25)] transition-all hover:shadow-[0_14px_36px_rgba(140,95,24,0.38)]"
              >
                <Globe2 className="h-4 w-4" />
                <span>Explore Live Works</span>
              </MagneticButton>
              <MagneticButton
                href="#tablet-preview"
                className="gap-2.5 rounded-full border border-[#8c5f18]/35 bg-[#fdf9f1] px-7 py-3.5 text-sm font-medium text-[#2b1e14] transition-colors hover:border-[#8c5f18]"
              >
                <Tablet className="h-4 w-4 text-[#8c5f18]" />
                <span>See Tablet &amp; Mobile Preview</span>
              </MagneticButton>
            </motion.div>

            <motion.dl
              variants={item}
              className="mt-8 grid grid-cols-2 gap-6 border-t border-[#8c5f18]/20 pt-5 sm:grid-cols-4"
            >
              {STATS.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-xs text-[#5c4632]">{label}</dt>
                  <dd className="font-editorial text-3xl font-semibold text-[#8c5f18]">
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
