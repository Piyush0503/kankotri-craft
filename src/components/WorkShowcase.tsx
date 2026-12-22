"use client";

import { motion } from "motion/react";
import {
  ExternalLink,
  Tablet,
  Palette,
  Type,
  CheckCircle2,
} from "lucide-react";
import {
  KANKOTRI_PROJECTS,
  type KankotriProject,
} from "@/data/kankotri-data";
import { SpotlightCard } from "@/components/react-bits/SpotlightCard";
import { TiltedCard } from "@/components/react-bits/TiltedCard";

interface WorkShowcaseProps {
  onSelectProjectForTablet: (projectId: KankotriProject["id"]) => void;
}

export function WorkShowcase({ onSelectProjectForTablet }: WorkShowcaseProps) {
  const handleInspectTablet = (projectId: KankotriProject["id"]) => {
    onSelectProjectForTablet(projectId);
    const el = document.getElementById("tablet-preview");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="works" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-14 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8c5f18]">
            Curated Portfolio &amp; Deep Analysis
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#2b1e14] sm:text-5xl">
            Live Digital Kankotri Showcase
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#5c4632] sm:text-base">
            Explore our deployed wedding invitations—complete with analyzed
            color combinations, Gujarati &amp; calligraphic font pairings, and
            interactive animations.
          </p>
        </motion.div>

        {/* Two Flagship Concept Cards */}
        <div className="grid gap-8 lg:grid-cols-2">
          {KANKOTRI_PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, delay: index * 0.12 }}
            >
              <TiltedCard maxTilt={4} className="h-full">
                <SpotlightCard className="flex h-full flex-col p-6 sm:p-8">
                  {/* Top Miniature Kankotri Visual Banner (retains authentic template palette) */}
                  <div
                    className="relative mb-6 overflow-hidden rounded-2xl border border-[#8c5f18]/25 p-6 text-center shadow-md"
                    style={{
                      background: `radial-gradient(circle at 50% 20%, ${project.previewColors.card}, ${project.previewColors.bg})`,
                    }}
                  >
                    <div className="mb-2 flex items-center justify-between text-[11px] uppercase tracking-widest text-[#e6c58f]/85">
                      <span>{project.category}</span>
                      <span>{project.themeName}</span>
                    </div>

                    <p
                      className="font-gujarati mt-3 text-sm sm:text-base"
                      style={{ color: project.previewColors.accent }}
                    >
                      {project.couple.blessing}
                    </p>
                    <h3
                      className="font-editorial mt-1 text-3xl font-bold sm:text-4xl"
                      style={{ color: project.previewColors.cream }}
                    >
                      {project.title}
                    </h3>
                    <p
                      className="font-gujarati mt-1 text-sm opacity-90"
                      style={{ color: project.previewColors.accent }}
                    >
                      {project.gujaratiTitle}
                    </p>

                    <div className="mt-5 flex justify-center gap-2 text-xs text-[#fbf3ea]/80">
                      <span className="rounded-full border border-[#e6c58f]/30 bg-black/25 px-3 py-1">
                        {project.couple.date}
                      </span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-[#5c4632]">
                    {project.summary}
                  </p>

                  {/* Analyzed Color Palette */}
                  <div className="mt-6">
                    <div className="mb-2.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8c5f18]">
                      <Palette className="h-3.5 w-3.5" />
                      <span>Analyzed Color Combination</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.palette.map((swatch) => (
                        <div
                          key={swatch.hex}
                          className="flex items-center gap-2 rounded-full border border-[#8c5f18]/20 bg-[#f5ecdc]/80 px-2.5 py-1 text-xs"
                        >
                          <span
                            className="h-3.5 w-3.5 rounded-full border border-black/15"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <span className="font-medium text-[#2b1e14]">
                            {swatch.name}
                          </span>
                          <code className="text-[10px] text-[#734912]">
                            {swatch.hex}
                          </code>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Analyzed Fonts */}
                  <div className="mt-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8c5f18]">
                      <Type className="h-3.5 w-3.5" />
                      <span>Typography Stack</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {project.fonts.map((font) => (
                        <span
                          key={font}
                          className="rounded-lg border border-[#8c5f18]/20 bg-[#efe3cf]/85 px-3 py-1 text-xs font-medium text-[#2b1e14]"
                        >
                          {font}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Signature Features */}
                  <ul className="mt-5 space-y-2 border-t border-[#8c5f18]/15 pt-5">
                    {project.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-[#5c4632] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#8c5f18]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Action Buttons */}
                  <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8c5f18] to-[#6e470c] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#fffdf8] transition-transform hover:scale-[1.02]"
                    >
                      <span>Live Website</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => handleInspectTablet(project.id)}
                      className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-full border border-[#8c5f18]/35 bg-[#f5ecdc] px-4 py-2.5 text-xs font-semibold text-[#734912] transition-colors hover:bg-[#e6d7be]"
                    >
                      <Tablet className="h-3.5 w-3.5" />
                      <span>Tablet View</span>
                    </button>
                  </div>
                </SpotlightCard>
              </TiltedCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
