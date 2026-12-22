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

/* Marigold strands that hang along the arch and sway like pendulums */
function Toran() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30"
      style={{ transform: "translateZ(60px)" }}
    >
      {Array.from({ length: 11 }).map((_, i) => {
        const t = 0.06 + i * 0.088;
        const top = (0.5 - Math.sqrt(0.25 - (t - 0.5) ** 2)) * (3 / 4.3) * 100;
        const swing = 2.5 + (i % 3) * 1.2;
        return (
          <div
            key={i}
            className="absolute -translate-x-1/2"
            style={{ left: `${t * 100}%`, top: `${top.toFixed(2)}%` }}
          >
            <motion.div
              className="flex origin-top flex-col items-center"
              animate={{ rotate: [-swing, swing] }}
              transition={{
                duration: 2.1 + (i % 4) * 0.25,
                delay: i * 0.12,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }}
            >
              {Array.from({ length: i % 2 ? 2 : 3 }).map((_, j) => (
                <span
                  key={j}
                  className="-mt-0.5 h-3.5 w-3.5 rounded-full shadow-md"
                  style={{
                    background:
                      j % 2
                        ? "radial-gradient(circle at 35% 30%,#ffe08a,#e3a321)"
                        : "radial-gradient(circle at 35% 30%,#ffb84d,#d96a12)",
                  }}
                />
              ))}
              <span className="h-3.5 w-2 rounded-b-full bg-[#3f6b3d]" />
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}

/* Rose petals drifting down inside the card */
function Petals() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-10 overflow-hidden rounded-t-[180px] rounded-b-2xl"
    >
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute inset-y-0 w-3"
          style={{ left: `${(i * 37 + 8) % 92}%` }}
          initial={{ y: "-10%", opacity: 0 }}
          animate={{ y: "105%", opacity: [0, 0.85, 0.85, 0] }}
          transition={{
            duration: 7.5 + (i % 5),
            delay: i * 0.65,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <motion.span
            className="block h-2.5 w-3 rounded-[100%_0_100%_0] bg-[#d9546e]"
            animate={{ x: [-10, 10], rotate: [0, 160], rotateX: [0, 70] }}
            transition={{
              duration: 2.2 + (i % 3) * 0.4,
              repeat: Infinity,
              repeatType: "mirror",
              ease: "easeInOut",
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

/* Oil lamp with a flickering flame */
function Diya({ delay }: { delay: number }) {
  return (
    <span aria-hidden="true" className="flex flex-col items-center">
      <motion.span
        className="h-5 w-3 origin-bottom rounded-[50%_50%_50%_50%/65%_65%_35%_35%] bg-gradient-to-t from-[#e8641a] to-[#ffd45c] shadow-[0_0_18px_6px_rgba(255,170,50,0.45)]"
        animate={{
          scaleY: [1, 1.18, 0.92, 1.1, 1],
          scaleX: [1, 0.9, 1.06, 0.95, 1],
          rotate: [0, -4, 3, -2, 0],
        }}
        transition={{
          duration: 1.3,
          delay,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />
      <span className="h-3 w-9 rounded-b-full bg-gradient-to-b from-[#b5622f] to-[#7a3a1c]" />
    </span>
  );
}

function InvitationCard() {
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
    x.set(((e.clientX - r.left) / r.width - 0.5) * 9);
    y.set(-((e.clientY - r.top) / r.height - 0.5) * 7);
  }

  return (
    <div
      className="mx-auto w-full max-w-[360px] px-4"
      style={{ perspective: 1500 }}
    >
      <motion.div
        animate={{ y: [0, -6] }}
        transition={{
          duration: 3.8,
          repeat: Infinity,
          repeatType: "mirror",
          ease: "easeInOut",
        }}
      >
        <motion.div
          onPointerMove={tilt}
          onPointerLeave={() => {
            x.set(0);
            y.set(0);
          }}
          style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
          className="relative aspect-[3/4.3]"
        >
          {/* Outer Jharokha Arch Frame */}
          <div className="pointer-events-none absolute -inset-1.5 z-0 rounded-t-[188px] rounded-b-[22px] border border-[#e6c58f]/35 bg-gradient-to-b from-[#3d1828] to-[#1a0912] shadow-[0_32px_75px_rgba(0,0,0,0.65)]" />

          <Toran />

          {/* Inside of the invitation */}
          <div className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden rounded-t-[180px] rounded-b-2xl bg-[#fbf3ea] px-6 text-center text-[#5a1730] shadow-inner">
            <div className="absolute inset-3 rounded-t-[170px] rounded-b-xl border border-[#c99b52]/65" />
            <div className="absolute inset-4.5 rounded-t-[162px] rounded-b-lg border border-[#c99b52]/25" />

            {/* Ambient shadow cast by doors when closed */}
            <motion.div
              aria-hidden="true"
              animate={{ opacity: open ? 0 : 0.65 }}
              transition={{ duration: 1.1, ease: EASE }}
              className="pointer-events-none absolute inset-0 bg-[#12070d]"
            />

            <motion.div
              variants={list}
              initial="hidden"
              animate={open ? "show" : "hidden"}
              className="relative z-10 flex flex-col items-center gap-2.5 pb-10"
            >
              <motion.span variants={item} className="font-gujarati text-sm font-medium text-[#7a1f3d]">
                ॥ શ્રી ગણેશાય નમઃ ॥
              </motion.span>
              <motion.span
                variants={{
                  hidden: { clipPath: "inset(-20% 110% -20% -10%)", opacity: 0.3 },
                  show: {
                    clipPath: "inset(-20% -10% -20% -10%)",
                    opacity: 1,
                    transition: { duration: 1.6, ease: EASE },
                  },
                }}
                className="font-gujarati px-3 py-1 text-6xl font-semibold leading-snug text-[#5a1730]"
              >
                પધારો
              </motion.span>
              <motion.span variants={item} className="font-gujarati text-lg font-medium text-[#7a1f3d]">
                શુભ વિવાહ
              </motion.span>
              <motion.span
                variants={item}
                className="font-editorial text-sm italic text-[#5a1730]/75"
              >
                You are warmly invited
              </motion.span>
            </motion.div>
          </div>

          {open && !reduce && <Petals />}

          {/* Brass Diyas at bottom of inner card */}
          <div className="pointer-events-none absolute inset-x-12 bottom-7 z-10 flex justify-between">
            <Diya delay={0} />
            <Diya delay={0.45} />
          </div>

          {/* Two 3D Haveli Doors with realistic front & inner back faces */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close the invitation" : "Open the invitation"}
            className="absolute inset-0 z-20 cursor-pointer rounded-t-[180px] rounded-b-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e6c58f]"
            style={{ transformStyle: "preserve-3d" }}
          >
            {(["left", "right"] as const).map((side) => {
              const left = side === "left";
              return (
                <motion.span
                  key={side}
                  initial={false}
                  animate={{
                    rotateY: open ? (left ? -122 : 122) : 0,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 42,
                    damping: 14,
                    mass: 1.15,
                  }}
                  style={{
                    transformOrigin: side,
                    transformStyle: "preserve-3d",
                  }}
                  className={`absolute inset-y-0 w-1/2 ${
                    left ? "left-0" : "right-0"
                  }`}
                >
                  {/* Front Carved Emerald Haveli Door Face */}
                  <span
                    style={{ backfaceVisibility: "hidden" }}
                    className={`absolute inset-0 border border-[#e6c58f]/60 shadow-[inset_0_0_24px_rgba(0,0,0,0.55),0_12px_28px_rgba(0,0,0,0.45)] ${
                      left
                        ? "rounded-tl-[180px] rounded-bl-2xl bg-gradient-to-br from-[#1d5446] via-[#133b31] to-[#0a231d]"
                        : "rounded-tr-[180px] rounded-br-2xl bg-gradient-to-bl from-[#1d5446] via-[#133b31] to-[#0a231d]"
                    }`}
                  >
                    {/* Inner Gold Filigree Arch Trim */}
                    <span
                      className={`absolute inset-3 border border-[#e6c58f]/45 ${
                        left
                          ? "rounded-tl-[168px] rounded-bl-xl"
                          : "rounded-tr-[168px] rounded-br-xl"
                      }`}
                    />
                    {/* Carved Lower Panel */}
                    <span
                      className={`absolute bottom-6 h-24 border border-[#e6c58f]/25 bg-black/15 ${
                        left ? "right-4 left-5 rounded-bl-lg" : "right-5 left-4 rounded-br-lg"
                      }`}
                    />
                    {/* Center Seam Highlight */}
                    <span
                      className={`absolute inset-y-0 w-[2px] bg-gradient-to-b from-transparent via-[#e6c58f]/50 to-transparent ${
                        left ? "right-0" : "left-0"
                      }`}
                    />
                    {/* Brass Ring Knocker */}
                    <span
                      className={`absolute top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#e6c58f]/60 bg-[#2b1a10]/60 shadow-[0_4px_12px_rgba(0,0,0,0.6)] ${
                        left ? "right-3" : "left-3"
                      }`}
                    >
                      <span className="h-6 w-6 rounded-full border-[3px] border-[#e6c58f] shadow-inner" />
                    </span>
                  </span>

                  {/* Back Face of Door (Visible when swung open past 90deg) */}
                  <span
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                    className={`absolute inset-0 border border-[#e6c58f]/40 bg-gradient-to-b from-[#3d1727] to-[#210b14] shadow-inner ${
                      left
                        ? "rounded-tr-[180px] rounded-br-2xl"
                        : "rounded-tl-[180px] rounded-bl-2xl"
                    }`}
                  >
                    <span
                      className={`absolute inset-3 border border-[#e6c58f]/25 ${
                        left
                          ? "rounded-tr-[168px] rounded-br-xl"
                          : "rounded-tl-[168px] rounded-bl-xl"
                      }`}
                    />
                  </span>
                </motion.span>
              );
            })}
          </button>
        </motion.div>
      </motion.div>

      <p className="mt-5 text-center text-xs font-medium tracking-wider text-[#e6c58f]/80 uppercase">
        Tap the Haveli Doors to {open ? "Close" : "Open"}
      </p>
    </div>
  );
}

export function HeroSection() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
        {/* Soft warm glow behind the card */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_75%_40%,rgba(230,197,143,0.16),transparent_55%)]"
        />

        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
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

          <InvitationCard />
        </div>
      </section>
    </MotionConfig>
  );
}
