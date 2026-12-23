"use client";

import { useState } from "react";
import { MotionConfig } from "motion/react";
import { ScrollProgress } from "@/components/react-bits/ScrollProgress";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { WorkShowcase } from "@/components/WorkShowcase";
import { TabletPreviewSection } from "@/components/TabletPreviewSection";
import { ThemeDnaAndProcess } from "@/components/ThemeDnaAndProcess";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FooterSection } from "@/components/FooterSection";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";
import type { KankotriProject } from "@/data/kankotri-data";

export default function Home() {
  const [selectedProjectId, setSelectedProjectId] =
    useState<KankotriProject["id"]>("priya-anup");

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--site-bg)] text-[var(--site-text)]">
        <ScrollProgress />
        <Header />
        <main>
          <HeroSection />
          <WorkShowcase onSelectProjectForTablet={setSelectedProjectId} />
          <TabletPreviewSection
            selectedProjectId={selectedProjectId}
            onSelectProjectId={setSelectedProjectId}
          />
          <ThemeDnaAndProcess />
          <ReviewsSection />
        </main>
        <FooterSection />
        <ThemeSwitcher />
      </div>
    </MotionConfig>
  );
}
