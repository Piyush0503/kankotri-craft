"use client";

import { motion } from "motion/react";

export function AuroraBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Top-left royal wine aura */}
      <motion.div
        animate={{
          x: [0, 35, -20, 0],
          y: [0, -25, 20, 0],
          scale: [1, 1.08, 0.96, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full bg-[#7a1f3d]/30 blur-[140px]"
      />
      {/* Top-right emerald heritage aura */}
      <motion.div
        animate={{
          x: [0, -40, 25, 0],
          y: [0, 30, -20, 0],
          scale: [1, 0.95, 1.08, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 -right-40 h-[520px] w-[520px] rounded-full bg-[#0f2a24]/50 blur-[140px]"
      />
      {/* Bottom warm gold aura */}
      <motion.div
        animate={{
          x: [0, 20, -30, 0],
          y: [0, -20, 15, 0],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-160px] left-1/3 h-[460px] w-[460px] rounded-full bg-[#b98a4e]/12 blur-[150px]"
      />
      {/* Subtle heritage dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "radial-gradient(#e6c58f 1px, transparent 1px)",
          backgroundSize: "34px 34px",
        }}
      />
    </div>
  );
}
