"use client";

import { useState } from "react";
import { MotionConfig } from "motion/react";
import { AuroraBackground } from "@/components/react-bits/AuroraBackground";
import { ScrollProgress } from "@/components/react-bits/ScrollProgress";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { WorkShowcase } from "@/components/WorkShowcase";
import { TabletPreviewSection } from "@/components/TabletPreviewSection";
import { ThemeDnaAndProcess } from "@/components/ThemeDnaAndProcess";
import { ReviewsSection } from "@/components/ReviewsSection";
import { FooterSection } from "@/components/FooterSection";
import type { KankotriProject } from "@/data/kankotri-data";

export default function Home() {
  const [selectedProjectId, setSelectedProjectId] =
    useState<KankotriProject["id"]>("priya-anup");

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#f5ecdc] text-[#2b1e14]">
        <ScrollProgress />
        <AuroraBackground />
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
      </div>
    </MotionConfig>
  );
}
