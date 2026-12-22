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
    const t = setTimeout(() => setOpen(true), 800);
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
      className="mx-auto w-full max-w-[420px] px-2"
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
        {/* Seamless edge-blended Royal Door Scene */}
        <motion.div
          animate={{ scale: open ? 1.03 : 1 }}
          transition={{ duration: 2.6, ease: DOOR_EASE }}
          style={{
            WebkitMaskImage:
              "radial-gradient(ellipse 88% 90% at 50% 50%, #000 68%, transparent 100%)",
            maskImage:
              "radial-gradient(ellipse 88% 90% at 50% 50%, #000 68%, transparent 100%)",
          }}
          className="relative aspect-[536/572] w-full overflow-hidden rounded-3xl"
        >
          {/* Outer Haveli Arch Photo (transparently blended into #12070d) */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/royal-door.jpg"
            alt="Royal Haveli Doorway"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover select-none"
          />

          {/* Subtle royal plum tint on outer edges to match theme */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,transparent_52%,rgba(18,7,13,0.55)_100%)]"
          />

          {/* Interactive Doorway Cutout */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close the door" : "Open the door"}
            aria-pressed={open}
            style={{
              left: "19.590%",
              top: "25.874%",
              width: "60.821%",
              height: "65.559%",
              perspective: "900px",
            }}
            className="absolute cursor-pointer border-0 bg-transparent focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-[#e6c58f]"
          >
            {/* Inside Warm Ivory & Gold Invitation */}
            <span
              style={{
                background:
                  "radial-gradient(ellipse at 50% 52%, #fbf3ea 0%, #e6c58f 52%, #431a2e 100%)",
              }}
              className="absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 text-center text-[#5a1730]"
            >
              <motion.span
                initial={false}
                animate={{
                  opacity: open ? 1 : 0,
                  y: open ? 0 : 12,
                  scale: open ? 1 : 0.94,
                }}
                transition={{
                  duration: 0.9,
                  delay: open ? 0.9 : 0,
                  ease: EASE,
                }}
                className="font-gujarati text-xs font-semibold tracking-wide text-[#7a1f3d] sm:text-sm"
              >
                ॥ શ્રી ગણેશાય નમઃ ॥
              </motion.span>

              <motion.b
                initial={false}
                animate={{
                  opacity: open ? 1 : 0,
                  y: open ? 0 : 16,
                  scale: open ? 1 : 0.94,
                }}
                transition={{
                  duration: 1.1,
                  delay: open ? 1.1 : 0,
                  ease: EASE,
                }}
                className="font-gujarati text-4xl font-bold leading-tight text-[#5a1730] sm:text-5xl"
              >
                પધારો
              </motion.b>

              <motion.span
                initial={false}
                animate={{
                  opacity: open ? 1 : 0,
                  y: open ? 0 : 14,
                  scale: open ? 1 : 0.95,
                }}
                transition={{
                  duration: 1.1,
                  delay: open ? 1.25 : 0,
                  ease: EASE,
                }}
                className="font-editorial text-sm font-medium italic text-[#431a2e] sm:text-base"
              >
                You are warmly invited
              </motion.span>
            </span>

            {/* Left Real-Photo Door Leaf */}
            <motion.span
              initial={false}
              animate={{
                rotateY: open ? 78 : 0,
                filter: open ? "brightness(0.55)" : "brightness(1)",
              }}
              transition={{ duration: 2.2, ease: DOOR_EASE }}
              style={{
                left: "0.000%",
                width: "49.847%",
                backgroundImage: "url(/images/royal-door.jpg)",
                backgroundSize: "329.846% 152.533%",
                backgroundPosition: "28.112% 75.127%",
                transformOrigin: "left center",
              }}
              className="absolute top-0 h-full bg-no-repeat"
            />

            {/* Right Real-Photo Door Leaf */}
            <motion.span
              initial={false}
              animate={{
                rotateY: open ? -78 : 0,
                filter: open ? "brightness(0.55)" : "brightness(1)",
              }}
              transition={{ duration: 2.2, ease: DOOR_EASE }}
              style={{
                left: "49.847%",
                width: "50.153%",
                backgroundImage: "url(/images/royal-door.jpg)",
                backgroundSize: "327.829% 152.533%",
                backgroundPosition: "71.812% 75.127%",
                transformOrigin: "right center",
              }}
              className="absolute top-0 h-full bg-no-repeat"
            />
          </button>
        </motion.div>
      </motion.div>

      <p className="mt-3 text-center text-xs font-medium tracking-wider text-[#e6c58f]/75 uppercase">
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
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_74%_45%,rgba(230,197,143,0.16),transparent_55%)]"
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
