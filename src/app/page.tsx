"use client";

import dynamic from "next/dynamic";
import { useApp } from "@/context/AppContext";
import IntroScreen from "@/components/intro/IntroScreen";
import Navbar from "@/components/nav/Navbar";
import HeroSection from "@/components/hero/HeroSection";
import AboutSection from "@/components/about/AboutSection";
import ExperienceSection from "@/components/experience/ExperienceSection";
import ProjectsSection from "@/components/projects/ProjectsSection";
import SkillsSection from "@/components/skills/SkillsSection";
import CertificationsSection from "@/components/certifications/CertificationsSection";
import AIChatSection from "@/components/ai/AIChatSection";
import ContactSection from "@/components/contact/ContactSection";
import Footer from "@/components/footer/Footer";
import ScrollProgress from "@/components/ui/ScrollProgress";
import CRTEffect from "@/components/effects/CRTEffect";

const ParticleBackground = dynamic(
  () => import("@/components/effects/ParticleBackground"),
  { ssr: false }
);

const MatrixRain = dynamic(
  () => import("@/components/effects/MatrixRain"),
  { ssr: false }
);

const CursorTrail = dynamic(
  () => import("@/components/effects/CursorTrail"),
  { ssr: false }
);

export default function Home() {
  const { introComplete } = useApp();

  return (
    <>
      {/* Intro Screen */}
      {!introComplete && <IntroScreen />}

      {/* Background Effects */}
      <ParticleBackground />
      <MatrixRain />
      <CursorTrail />
      <CRTEffect />
      <ScrollProgress />

      {/* Main Content */}
      <div
        className={`relative z-10 transition-opacity duration-500 ${
          introComplete ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <Navbar />
        <main>
          <HeroSection />
          <div className="section-divider my-0" />
          <AboutSection />
          <div className="section-divider my-0" />
          <ExperienceSection />
          <div className="section-divider my-0" />
          <ProjectsSection />
          <div className="section-divider my-0" />
          <SkillsSection />
          <div className="section-divider my-0" />
          <CertificationsSection />
          <div className="section-divider my-0" />
          <AIChatSection />
          <div className="section-divider my-0" />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
