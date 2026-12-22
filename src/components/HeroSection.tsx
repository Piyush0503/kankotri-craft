"use client";

import { useEffect, useState, type PointerEvent } from "react";
import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Variants,
} from "motion/react";
import { Globe2, Tablet } from "lucide-react";
import { MagneticButton } from "@/components/react-bits/MagneticButton";

const EASE = [0.22, 1, 0.36, 1] as const;
const DOOR_EASE = [0.6, 0, 0.2, 1] as const;

const list: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.85, ease: EASE } },
};

const STATS = [
  ["2+", "Live Works"],
  ["8+", "Colour Themes"],
  ["100%", "Tablet & Mobile Ready"],
];

function RoyalDoorCard() {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateY = useSpring(x, { stiffness: 75, damping: 18 });
  const rotateX = useSpring(y, { stiffness: 75, damping: 18 });

  useEffect(() => {
    const t = setTimeout(() => setOpen(true), 750);
    return () => clearTimeout(t);
  }, []);

  function tilt(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(((e.clientX - r.left) / r.width - 0.5) * 7);
    y.set(-((e.clientY - r.top) / r.height - 0.5) * 5);
  }

  return (
    <div
      className="mx-auto w-full max-w-[360px] px-2"
      style={{ perspective: 1400 }}
    >
      <motion.div
        onPointerMove={tilt}
        onPointerLeave={() => {
          x.set(0);
          y.set(0);
        }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className="relative"
      >
        {/* Royal Plum & Gold Arched Doorway Frame */}
        <motion.div
          animate={{ scale: open ? 1.02 : 1 }}
          transition={{ duration: 2.2, ease: DOOR_EASE }}
          className="relative mx-auto aspect-[326/375] w-full overflow-hidden rounded-t-[160px] rounded-b-2xl border border-[#e6c58f]/40 bg-[#12070d] p-1.5 shadow-[0_32px_90px_rgba(0,0,0,0.8),0_0_60px_rgba(122,31,61,0.3)]"
        >
          {/* Interactive Doorway */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close the door" : "Open the door"}
            aria-pressed={open}
            style={{ perspective: "1100px" }}
            className="relative h-full w-full cursor-pointer overflow-hidden rounded-t-[152px] rounded-b-xl border border-[#e6c58f]/25 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-[#e6c58f]"
          >
            {/* Inside Royal Plum & Gold Sanctuary (Synced with Site Theme) */}
            <span
              style={{
                background:
                  "radial-gradient(ellipse at 50% 48%, #4d1b33 0%, #260c19 58%, #12070d 100%)",
              }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-10 text-center"
            >
              {/* Inner Gold Arch Hairline */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 rounded-t-[140px] rounded-b-lg border border-[#e6c58f]/30"
              />

              <motion.span
                initial={false}
                animate={{
                  opacity: open ? 1 : 0,
                  y: open ? 0 : 10,
                  scale: open ? 1 : 0.94,
                }}
                transition={{
                  duration: 0.85,
                  delay: open ? 0.75 : 0,
                  ease: EASE,
                }}
                className="font-gujarati relative z-10 text-xs font-medium tracking-wide text-[#e6c58f] sm:text-sm"
              >
                ॥ શ્રી ગણેશાય નમઃ ॥
              </motion.span>

              <motion.b
                initial={false}
                animate={{
                  opacity: open ? 1 : 0,
                  y: open ? 0 : 14,
                  scale: open ? 1 : 0.94,
                }}
                transition={{
                  duration: 1.0,
                  delay: open ? 0.95 : 0,
                  ease: EASE,
                }}
                className="font-gujarati shiny-text relative z-10 text-4xl font-bold leading-tight sm:text-5xl"
              >
                પધારો
              </motion.b>

              <motion.span
                initial={false}
                animate={{
                  opacity: open ? 1 : 0,
                  y: open ? 0 : 12,
                  scale: open ? 1 : 0.95,
                }}
                transition={{
                  duration: 1.0,
                  delay: open ? 1.1 : 0,
                  ease: EASE,
                }}
                className="font-editorial relative z-10 text-sm italic text-[#fbf3ea]/90 sm:text-base"
              >
                You are warmly invited
              </motion.span>
            </span>

            {/* Left Carved Door Leaf (Color-graded to Royal Plum Rosewood) */}
            <motion.span
              initial={false}
              animate={{
                rotateY: open ? 96 : 0,
                filter: open
                  ? "sepia(0.28) hue-rotate(-38deg) saturate(0.85) brightness(0.48) contrast(1.08)"
                  : "sepia(0.28) hue-rotate(-38deg) saturate(0.85) brightness(0.76) contrast(1.08)",
              }}
              transition={{ duration: 2.0, ease: DOOR_EASE }}
              style={{
                left: "0.000%",
                width: "49.847%",
                backgroundImage: "url(/images/royal-door.jpg)",
                backgroundSize: "329.846% 152.533%",
                backgroundPosition: "28.112% 75.127%",
                transformOrigin: "left center",
              }}
              className="absolute top-0 h-full bg-no-repeat shadow-[inset_-8px_0_20px_rgba(18,7,13,0.65)]"
            />

            {/* Right Carved Door Leaf (Color-graded to Royal Plum Rosewood) */}
            <motion.span
              initial={false}
              animate={{
                rotateY: open ? -96 : 0,
                filter: open
                  ? "sepia(0.28) hue-rotate(-38deg) saturate(0.85) brightness(0.48) contrast(1.08)"
                  : "sepia(0.28) hue-rotate(-38deg) saturate(0.85) brightness(0.76) contrast(1.08)",
              }}
              transition={{ duration: 2.0, ease: DOOR_EASE }}
              style={{
                left: "49.847%",
                width: "50.153%",
                backgroundImage: "url(/images/royal-door.jpg)",
                backgroundSize: "327.829% 152.533%",
                backgroundPosition: "71.812% 75.127%",
                transformOrigin: "right center",
              }}
              className="absolute top-0 h-full bg-no-repeat shadow-[inset_8px_0_20px_rgba(18,7,13,0.65)]"
            />
          </button>
        </motion.div>
      </motion.div>

      <p className="mt-4 text-center text-xs font-medium tracking-wider text-[#e6c58f]/75 uppercase">
        Tap the door to {open ? "close" : "open"} it
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
        {/* Soft warm glow behind the door */}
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

          <RoyalDoorCard />
        </div>
      </section>
    </MotionConfig>
  );
}
