"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Tablet,
  Smartphone,
  ExternalLink,
  Sparkles,
  Calendar,
  MapPin,
  Music,
  VolumeX,
  Globe,
} from "lucide-react";
import {
  KANKOTRI_PROJECTS,
  HERITAGE_THEMES,
  type KankotriProject,
} from "@/data/kankotri-data";

interface TabletPreviewSectionProps {
  selectedProjectId: KankotriProject["id"];
  onSelectProjectId: (id: KankotriProject["id"]) => void;
}

export function TabletPreviewSection({
  selectedProjectId,
  onSelectProjectId,
}: TabletPreviewSectionProps) {
  const [device, setDevice] = useState<"tablet" | "mobile">("tablet");
  const [viewMode, setViewMode] = useState<"interactive" | "live">(
    "interactive"
  );
  const [themeId, setThemeId] = useState<string>(
    selectedProjectId === "priya-anup" ? "wine" : "emerald"
  );
  const [musicOn, setMusicOn] = useState(false);

  const project =
    KANKOTRI_PROJECTS.find((p) => p.id === selectedProjectId) ??
    KANKOTRI_PROJECTS[0];

  const activeTheme =
    HERITAGE_THEMES.find((t) => t.id === themeId) ?? HERITAGE_THEMES[0];

  const handleProjectSwitch = (id: KankotriProject["id"]) => {
    onSelectProjectId(id);
    setThemeId(id === "priya-anup" ? "wine" : "emerald");
  };

  return (
    <section id="tablet-preview" className="relative z-10 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.25em] text-[#8c5f18]">
            Interactive Device Experience
          </span>
          <h2 className="font-editorial mt-3 text-3xl font-semibold text-[#2b1e14] sm:text-5xl">
            How Guests Experience It on Tablet &amp; Mobile
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm text-[#5c4632] sm:text-base">
            Switch between your live Kankotri templates, test Tablet vs. Mobile
            viewports, or toggle live heritage color palettes right inside the
            device frame.
          </p>
        </motion.div>

        {/* Control Toolbar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-[#8c5f18]/22 bg-[#fdf9f1]/90 p-3 shadow-sm backdrop-blur-md sm:px-5">
          {/* Project Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {KANKOTRI_PROJECTS.map((item) => {
              const active = item.id === selectedProjectId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleProjectSwitch(item.id)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#8c5f18] text-[#fffdf8] shadow-sm"
                      : "border border-[#8c5f18]/25 bg-[#f5ecdc] text-[#5c4632] hover:border-[#8c5f18]/55"
                  }`}
                >
                  {item.title}
                </button>
              );
            })}
          </div>

          {/* Mode & Device Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex rounded-full border border-[#8c5f18]/25 bg-[#f5ecdc] p-1">
              <button
                type="button"
                onClick={() => setViewMode("interactive")}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  viewMode === "interactive"
                    ? "bg-[#8c5f18]/18 text-[#734912]"
                    : "text-[#5c4632] hover:text-[#2b1e14]"
                }`}
              >
                Theme Studio
              </button>
              <button
                type="button"
                onClick={() => setViewMode("live")}
                className={`cursor-pointer rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  viewMode === "live"
                    ? "bg-[#8c5f18]/18 text-[#734912]"
                    : "text-[#5c4632] hover:text-[#2b1e14]"
                }`}
              >
                Live Iframe
              </button>
            </div>

            <div className="flex rounded-full border border-[#8c5f18]/25 bg-[#f5ecdc] p-1">
              <button
                type="button"
                onClick={() => setDevice("tablet")}
                aria-label="Tablet preview"
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  device === "tablet"
                    ? "bg-[#8c5f18] text-[#fffdf8]"
                    : "text-[#5c4632] hover:text-[#2b1e14]"
                }`}
              >
                <Tablet className="h-3.5 w-3.5" />
                <span>Tablet</span>
              </button>
              <button
                type="button"
                onClick={() => setDevice("mobile")}
                aria-label="Mobile preview"
                className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors ${
                  device === "mobile"
                    ? "bg-[#8c5f18] text-[#fffdf8]"
                    : "text-[#5c4632] hover:text-[#2b1e14]"
                }`}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span>Mobile</span>
              </button>
            </div>
          </div>
        </div>

        {/* Device Frame Container */}
        <div className="flex flex-col items-center">
          <motion.div
            layout
            transition={{ type: "spring", stiffness: 220, damping: 26 }}
            className={`relative rounded-[2.4rem] border-[10px] border-[#3c2d20] bg-[#1f160f] p-2 shadow-[0_28px_80px_rgba(78,52,24,0.28)] ring-1 ring-[#8c5f18]/35 ${
              device === "tablet"
                ? "w-full max-w-4xl"
                : "w-full max-w-[380px]"
            }`}
          >
            {/* Top Bezel Camera Dot */}
            <div className="mb-2 flex items-center justify-between px-4 py-1 text-[11px] text-[#e6d7be]/75">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-[#e6c58f]/70" />
                <span className="truncate font-mono text-[10px]">
                  {project.liveUrl.replace("https://", "")}
                </span>
              </div>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#e6c58f] hover:underline"
              >
                <span>Open Full</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>

            {/* Screen Area */}
            <div className="relative h-[520px] w-full overflow-hidden rounded-[1.7rem] border border-white/10">
              <AnimatePresence mode="wait">
                {viewMode === "live" ? (
                  <motion.div
                    key={`live-${project.id}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="h-full w-full bg-white"
                  >
                    <iframe
                      src={project.liveUrl}
                      title={project.title}
                      className="h-full w-full border-0"
                      loading="lazy"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`interactive-${project.id}-${activeTheme.id}`}
                    initial={{ opacity: 0.4, scale: 0.99 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.4 }}
                    transition={{ duration: 0.35 }}
                    className="flex h-full flex-col justify-between overflow-y-auto p-6 sm:p-10"
                    style={{
                      backgroundColor: activeTheme.bg,
                      color: activeTheme.cream,
                    }}
                  >
                    {/* Simulated Top Bar inside Kankotri */}
                    <div className="flex items-center justify-between">
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium"
                        style={{
                          borderColor: `${activeTheme.accent}55`,
                          color: activeTheme.accent,
                        }}
                      >
                        <Globe className="h-3 w-3" />
                        <span>{activeTheme.name}</span>
                      </span>

                      <button
                        type="button"
                        onClick={() => setMusicOn((m) => !m)}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-medium transition-opacity hover:opacity-85"
                        style={{
                          borderColor: `${activeTheme.accent}55`,
                          backgroundColor: activeTheme.card,
                          color: activeTheme.accent,
                        }}
                      >
                        {musicOn ? (
                          <Music className="h-3 w-3 animate-pulse" />
                        ) : (
                          <VolumeX className="h-3 w-3" />
                        )}
                        <span>{musicOn ? "Shehnai Playing" : "Sound Off"}</span>
                      </button>
                    </div>

                    {/* Center Invitation Card */}
                    <div className="my-auto py-6 text-center">
                      <p
                        className="font-gujarati text-sm sm:text-base"
                        style={{ color: activeTheme.accent }}
                      >
                        {project.couple.blessing}
                      </p>

                      <h3 className="font-editorial mt-3 text-4xl font-bold tracking-wide sm:text-5xl">
                        {project.couple.bride}{" "}
                        <span
                          className="font-script text-4xl font-normal sm:text-5xl"
                          style={{ color: activeTheme.accent }}
                        >
                          &amp;
                        </span>{" "}
                        {project.couple.groom}
                      </h3>

                      <p
                        className="font-gujarati mt-2 text-base opacity-90"
                        style={{ color: activeTheme.accent }}
                      >
                        {project.gujaratiTitle}
                      </p>

                      <div className="mx-auto mt-6 grid max-w-xl gap-3 sm:grid-cols-2">
                        <div
                          className="rounded-2xl border p-4 text-left"
                          style={{
                            backgroundColor: activeTheme.card,
                            borderColor: `${activeTheme.accent}35`,
                          }}
                        >
                          <div
                            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                            style={{ color: activeTheme.accent }}
                          >
                            <Calendar className="h-3.5 w-3.5" />
                            <span>Shubh Muhurat</span>
                          </div>
                          <p className="mt-1.5 text-sm font-medium">
                            {project.couple.date}
                          </p>
                        </div>

                        <div
                          className="rounded-2xl border p-4 text-left"
                          style={{
                            backgroundColor: activeTheme.card,
                            borderColor: `${activeTheme.accent}35`,
                          }}
                        >
                          <div
                            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                            style={{ color: activeTheme.accent }}
                          >
                            <MapPin className="h-3.5 w-3.5" />
                            <span>Venue</span>
                          </div>
                          <p className="mt-1.5 text-sm font-medium">
                            {project.couple.venue}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Live Heritage Theme Switcher inside Tablet */}
                    <div
                      className="border-t pt-4"
                      style={{ borderColor: `${activeTheme.accent}25` }}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-[11px] opacity-80">
                          <Sparkles
                            className="h-3 w-3"
                            style={{ color: activeTheme.accent }}
                          />
                          <span>Switch Live Heritage Theme:</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {HERITAGE_THEMES.map((t) => (
                            <button
                              key={t.id}
                              type="button"
                              onClick={() => setThemeId(t.id)}
                              title={t.name}
                              className={`h-6 w-6 cursor-pointer rounded-full border-2 transition-transform hover:scale-110 ${
                                activeTheme.id === t.id
                                  ? "scale-110 border-white shadow-md"
                                  : "border-white/30"
                              }`}
                              style={{ backgroundColor: t.bg }}
                            />
                          ))}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Home Bar */}
            <div className="mt-2.5 flex justify-center">
              <div className="h-1 w-24 rounded-full bg-[#e6c58f]/40" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
