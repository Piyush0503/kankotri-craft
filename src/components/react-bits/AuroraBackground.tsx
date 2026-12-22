"use client";

import { motion } from "motion/react";

export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left warm sandstone silk glow */}
      <motion.div
        animate={{
          x: [0, 35, -20, 0],
          y: [0, -25, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-[#e6d7be]/70 blur-[140px]"
      />
      {/* Top-right soft bronze warmth */}
      <motion.div
        animate={{
          x: [0, -40, 25, 0],
          y: [0, 30, -20, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 -right-40 h-[520px] w-[520px] rounded-full bg-[#d8b782]/25 blur-[140px]"
      />
      {/* Bottom ivory silk aura */}
      <motion.div
        animate={{
          x: [0, 20, -30, 0],
          y: [0, -20, 15, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-160px] left-1/3 h-[460px] w-[460px] rounded-full bg-[#fffdf8]/75 blur-[140px]"
      />
      {/* Subtle heritage dot grid */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: "radial-gradient(#8c5f18 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
    </div>
  );
}
