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
import { Check, Globe2, MapPin, Music, Tablet } from "lucide-react";
import { MagneticButton } from "@/components/react-bits/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
};

const STATS = [
  ["2+", "Live Works"],
  ["8+", "Colour Themes"],
  ["100%", "Tablet & Mobile Ready"],
  ["48h", "Custom Launch"],
];

const HERO_FEATURES = [
  { icon: Check, label: "Gujarati & English" },
  { icon: Music, label: "Shehnai & Curtain" },
  { icon: MapPin, label: "Venue Maps & RSVP" },
  { icon: Check, label: "WhatsApp Ready" },
];

const HERO_PALETTES = [
  {
    id: "pearl",
    name: "Pearl White",
    bg: "#ffffff",
    bgDeep: "#faf8f5",
    text: "#1f1712",
    accent: "#8c5f18",
    rose: "#8a2c3d",
    dot: "#ffffff",
  },
  {
    id: "ivory",
    name: "Ivory Sandstone",
    bg: "#fdf9f1",
    bgDeep: "#efe3cf",
    text: "#2b1e14",
    accent: "#8c5f18",
    rose: "#8a2c3d",
    dot: "#f5ecdc",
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
        className="h-4 w-2.5 origin-bottom rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#d95f18] to-[#ffd45c]"
        animate={{
          scaleY: [1, 1.16, 0.94, 1.08, 1],
          scaleX: [1, 0.94, 1.05, 0.97, 1],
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
    x.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    y.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  }

  return (
    <div
      className="mx-auto w-full max-w-[350px] px-2"
      style={{ perspective: 1300 }}
    >
      <motion.div
        onPointerMove={tilt}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        animate={{
          background: `linear-gradient(180deg, ${active.bg} 0%, ${active.bgDeep} 100%)`,
        }}
        transition={{ duration: 0.45 }}
        className="relative aspect-[3/4] w-full overflow-hidden rounded-t-[170px] rounded-b-2xl border border-[var(--site-border-strong)] p-6 text-center"
      >
        {/* Double Filigree Arch Border */}
        <div
          className="pointer-events-none absolute inset-3 rounded-t-[158px] rounded-b-xl border"
          style={{ borderColor: `${active.accent}55` }}
        />
        <div
          className="pointer-events-none absolute inset-4.5 rounded-t-[150px] rounded-b-lg border"
          style={{ borderColor: `${active.accent}26` }}
        />

        {/* Subtle Rotating Mandala */}
        <svg
          aria-hidden="true"
          viewBox="0 0 200 200"
          className="animate-slow-spin pointer-events-none absolute top-1/2 left-1/2 h-60 w-60 -translate-x-1/2 -translate-y-1/2 opacity-[0.07]"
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
          <span
            className="font-gujarati text-xs font-medium tracking-wider"
            style={{ color: active.accent }}
          >
            ॥ શ્રી ગણેશાય નમઃ ॥
          </span>

          <motion.div
            key={active.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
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
                      ? "scale-110 border-[var(--site-accent)]"
                      : "border-black/20"
                  }`}
                  style={{ backgroundColor: p.dot }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      <p className="mt-3 text-center text-[11px] font-medium tracking-wider text-[var(--site-muted)] uppercase">
        Interactive Kankotri • Switch Card Themes
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden pt-26 pb-12 sm:pt-30 sm:pb-14">
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            variants={list}
            initial="hidden"
            animate="show"
            className="text-center lg:text-left"
          >
            <motion.h1
              variants={item}
              className="font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[var(--site-text)] sm:text-6xl"
            >
              Royal Digital Kankotri for Timeless Celebrations
            </motion.h1>

            <motion.p
              variants={item}
              className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--site-muted)] sm:text-lg lg:mx-0"
            >
              Interactive wedding websites with Gujarati artistry, royal
              typography, and fluid animation—crafted for your family’s
              celebration across phones, tablets, and desktops worldwide.
            </motion.p>

            <motion.div
              variants={item}
              className="mt-5 flex flex-wrap justify-center gap-2 lg:justify-start"
            >
              {HERO_FEATURES.map((feat) => {
                const Icon = feat.icon;
                return (
                  <span
                    key={feat.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--site-border)] bg-[var(--site-surface)] px-3 py-1 text-xs font-medium text-[var(--site-text)]"
                  >
                    <Icon className="h-3.5 w-3.5 text-[var(--site-accent)]" />
                    <span>{feat.label}</span>
                  </span>
                );
              })}
            </motion.div>

            <motion.div
              variants={item}
              className="mt-7 flex flex-wrap justify-center gap-3.5 lg:justify-start"
            >
              <MagneticButton
                href="#works"
                className="gap-2 rounded-full bg-[var(--site-accent)] px-7 py-3 text-sm font-semibold text-[var(--site-accent-fg)] transition-opacity hover:opacity-90"
              >
                <Globe2 className="h-4 w-4" />
                <span>Explore Live Works</span>
              </MagneticButton>
              <MagneticButton
                href="#tablet-preview"
                className="gap-2 rounded-full border border-[var(--site-border-strong)] bg-[var(--site-surface)] px-7 py-3 text-sm font-medium text-[var(--site-text)] transition-colors hover:bg-[var(--site-surface-alt)]"
              >
                <Tablet className="h-4 w-4 text-[var(--site-accent)]" />
                <span>See Tablet &amp; Mobile Preview</span>
              </MagneticButton>
            </motion.div>

            <motion.dl
              variants={item}
              className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--site-border)] pt-5 sm:grid-cols-4"
            >
              {STATS.map(([value, label]) => (
                <div key={label} className="flex flex-col-reverse">
                  <dt className="text-xs text-[var(--site-muted)]">{label}</dt>
                  <dd className="font-editorial text-3xl font-semibold text-[var(--site-accent)]">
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
